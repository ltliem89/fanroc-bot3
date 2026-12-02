import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  ASSEMBLY_STAGES,
  CameraPresetId,
  checkFlagReleaseInterlock,
  clampSafeArmLength,
  KinematicsState,
  MODEL_C_MODULES,
  SPEC_C,
} from "../data/thingbotSpecs";
import {
  buildModelCRobot,
  MM,
  sampleBallPathWorld,
} from "../three/geometryBuilders";
import { createRobotMaterials } from "../three/materials";
import { createProceduralTextures } from "../three/textures";

export interface SimulationStatus {
  phaseLabel: string;
  phaseDetail: string;
  progressPct: number;
  /** Đồng hồ trận 180 s (§C.5, P1-10): đếm thời gian mô phỏng đang chạy, vòng lặp 0..180 s. */
  matchClockS: number;
  fifoQueue: Array<"orange" | "green">;
  liveL: number;
  liveTilt: number;
}

interface CadViewportProps {
  explodeFactor: number;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  kinematics: KinematicsState;
  simPlaying: boolean;
  showArena: boolean;
  showR01Box: boolean;
  showDimensions: boolean;
  showGuideLines: boolean;
  xRayMode: boolean;
  selectedModuleId: string | null;
  isolatedModuleId: string | null;
  activeAssemblyStage: number | null;
  onSelectModule: (id: string | null) => void;
  onSimStatusChange: (status: SimulationStatus | null) => void;
}

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  iso: { pos: [4.2, 3.4, -4.4], target: [0.1, 1.25, -0.35] },
  front: { pos: [0.0, 1.55, -5.6], target: [0.0, 1.2, 0.0] },
  side: { pos: [5.4, 1.65, -0.55], target: [0.0, 1.25, -0.55] },
  top: { pos: [0.0, 6.8, -0.45], target: [0.0, 1.0, -0.45] },
  rear: { pos: [-0.3, 2.0, 5.2], target: [0.1, 1.25, 0.0] },
  under: { pos: [2.4, 0.42, -3.5], target: [0.0, 0.45, -0.5] },
};

// Scratch math objects at module scope (Zero GC inside render loop)
const _vec3 = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _targetControlsLook = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const CadViewport: React.FC<CadViewportProps> = ({
  explodeFactor,
  cameraPreset,
  cameraTrigger,
  kinematics,
  simPlaying,
  showArena,
  showR01Box,
  showDimensions,
  showGuideLines,
  xRayMode,
  selectedModuleId,
  isolatedModuleId,
  activeAssemblyStage,
  onSelectModule,
  onSimStatusChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Store latest props in refs so WebGL scene never tears down on UI updates
  const stateRef = useRef({
    explodeFactor,
    kinematics,
    simPlaying,
    showArena,
    showR01Box,
    showDimensions,
    showGuideLines,
    xRayMode,
    selectedModuleId,
    isolatedModuleId,
    activeAssemblyStage,
  });
  stateRef.current = {
    explodeFactor,
    kinematics,
    simPlaying,
    showArena,
    showR01Box,
    showDimensions,
    showGuideLines,
    xRayMode,
    selectedModuleId,
    isolatedModuleId,
    activeAssemblyStage,
  };

  const callbacksRef = useRef({ onSelectModule, onSimStatusChange });
  callbacksRef.current = { onSelectModule, onSimStatusChange };

  const cameraAnimRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.iso.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.iso.target),
  });

  // Trigger smooth camera preset transition
  useEffect(() => {
    const p = CAMERA_PRESETS[cameraPreset];
    if (!p) return;
    cameraAnimRef.current.pos.set(...p.pos);
    cameraAnimRef.current.target.set(...p.target);
    cameraAnimRef.current.active = true;
  }, [cameraPreset, cameraTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Scene & horizon-matched Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6ecf3);
    scene.fog = new THREE.Fog(0xe6ecf3, 15, 42);

    // Mandatory studio RoomEnvironment via PMREMGenerator on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.08,
      100
    );
    camera.position.set(...CAMERA_PRESETS.iso.pos);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.iso.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.6;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.update();

    // Cancel camera preset animation if user grabs viewport
    const onControlStart = () => {
      cameraAnimRef.current.active = false;
    };
    controls.addEventListener("start", onControlStart);

    // 3-Point Studio Lighting Rig (warm key + cool hemisphere fill + crisp rim)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x94a3b8, 0.85);
    hemiLight.position.set(0, 10, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.0);
    keyLight.position.set(5.5, 8.5, -4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    const d = 5.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.9);
    rimLight.position.set(-5.0, 4.5, 5.5);
    scene.add(rimLight);

    // Textures & Materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);
    const mats = createRobotMaterials(textures, isSoftwareGl);

    // Ground Blueprint Mat + Soft Radial Contact Shadow
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.floorGrid,
      roughness: 0.9,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.002;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowPlaneGeo = new THREE.PlaneGeometry(4.4, 4.4);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const contactShadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    contactShadowPlane.rotation.x = -Math.PI / 2;
    contactShadowPlane.position.set(0, 0.003, 0);
    scene.add(contactShadowPlane);

    // Build Bot 3 Model C 14-module assembly
    const built = buildModelCRobot(mats);
    scene.add(built.root);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting setup (Layer 1 only + click drag guard)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverTime = 0;

    const getHitModuleId = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(built.root.children, true);
      for (const hit of hits) {
        if (!hit.object.visible) continue;
        const mid = hit.object.userData?.moduleId as string | undefined;
        if (mid) return mid;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist > 6) return; // User was orbiting, not clicking
      const hitId = getHitModuleId(e.clientX, e.clientY);
      callbacksRef.current.onSelectModule(hitId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;
      const hitId = getHitModuleId(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hitId ? "pointer" : "grab";
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointermove", onPointerMove);

    // WebGL Context Loss/Restore safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Smoothly damped runtime kinematic values
    let curExplode = 0;
    let curArmL: number = SPEC_C.armStowedLength;
    let curArmTilt = 0;
    let curGripperOpen = 0;
    let curGateOpen = 0;
    let simTime = 0;
    let matchClockS = 0; // Đồng hồ trận 180 s (§C.5) — đếm riêng với vòng demo cơ cấu 24 s
    let lastSimReportTime = 0;
    let wasSimPlaying = false;

    // Cloned per-module material cache for clean highlight/dim/X-ray
    // Each mesh gets its own material clone only once so we can highlight/dim cleanly
    const meshMaterialOrig = new Map<
      THREE.Mesh,
      { baseOpacity: number; baseTransparent: boolean; baseEmissive: number }
    >();
    for (const grp of built.moduleGroups.values()) {
      grp.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          if (!Array.isArray(m.material)) {
            const cloned = m.material.clone();
            m.material = cloned;
            const std = cloned as THREE.MeshStandardMaterial;
            meshMaterialOrig.set(m, {
              baseOpacity: cloned.opacity,
              baseTransparent: cloned.transparent,
              baseEmissive: std.emissive ? std.emissive.getHex() : 0x000000,
            });
          }
        }
      });
    }

    const applyVisualStates = () => {
      const st = stateRef.current;
      const stageAllowedIds = new Set<string>();
      if (st.activeAssemblyStage !== null) {
        for (const step of ASSEMBLY_STAGES) {
          if (step.stage <= st.activeAssemblyStage) {
            for (const id of step.moduleIds) stageAllowedIds.add(id);
          }
        }
      }

      for (const [modId, grp] of built.moduleGroups.entries()) {
        const visibleByStage =
          st.activeAssemblyStage === null || stageAllowedIds.has(modId);
        grp.visible = visibleByStage;

        const isSelected = st.selectedModuleId === modId;
        const isDimmed =
          st.isolatedModuleId !== null && st.isolatedModuleId !== modId;

        grp.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const m = obj as THREE.Mesh;
            const orig = meshMaterialOrig.get(m);
            const mat = m.material as THREE.MeshStandardMaterial;
            if (!orig || !mat) return;

            if (isDimmed) {
              mat.transparent = true;
              mat.opacity = 0.08;
              mat.depthWrite = false;
            } else if (st.xRayMode && !isSelected) {
              mat.transparent = true;
              mat.opacity = Math.min(orig.baseOpacity, 0.28);
              mat.depthWrite = false;
            } else {
              mat.transparent = orig.baseTransparent;
              mat.opacity = orig.baseOpacity;
              mat.depthWrite = !orig.baseTransparent;
            }

            if (mat.emissive) {
              if (isSelected) {
                mat.emissive.setHex(0x1d4ed8);
                mat.emissiveIntensity = 0.35;
              } else {
                mat.emissive.setHex(orig.baseEmissive);
                mat.emissiveIntensity = orig.baseEmissive !== 0 ? 1.4 : 0;
              }
            }
          }
        });
      }
    };

    // Frame pacing loop (software-WebGL safe with afterDraw fenceSync!)
    let frameId = 0;
    let disposed = false;
    let prevTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === "function") {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;

      const st = stateRef.current;

      // 1. Visibility of helpers & overlays
      built.arenaGroup.visible = st.showArena || st.simPlaying;
      built.r01BoxGroup.visible = st.showR01Box;
      built.dimensionGroup.visible = st.showDimensions;
      built.guideLinesGroup.visible = st.showGuideLines && curExplode > 0.02;

      applyVisualStates();

      // 2. Smooth camera preset transition
      if (cameraAnimRef.current.active) {
        const lambda = 6.5;
        _targetCamPos.copy(cameraAnimRef.current.pos);
        _targetControlsLook.copy(cameraAnimRef.current.target);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, lambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetControlsLook.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetControlsLook.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetControlsLook.z, lambda, dt);
        if (
          camera.position.distanceTo(_targetCamPos) < 0.02 &&
          controls.target.distanceTo(_targetControlsLook) < 0.02
        ) {
          cameraAnimRef.current.active = false;
        }
      }
      controls.update();

      // 3. Determine kinematic targets (either full-cycle simulation or manual pose/sliders)
      let targetL = st.kinematics.armLengthMm;
      let targetTilt = st.kinematics.armTiltDeg;
      let targetGrip = st.kinematics.gripperOpen;
      let targetGate = st.kinematics.gateOpen;
      let flagInGripper = st.kinematics.hasFlagInGripper;
      let flagPlanted = false;
      let ballInGripper: "none" | "orange" | "green" = st.kinematics.hasBallInGripper;
      let rollerSpinSpeed = 0;
      let beltSpeed = 0;

      if (st.simPlaying) {
        wasSimPlaying = true;
        simTime = (simTime + dt) % 24.0; // Vòng demo cơ cấu 24 s (lặp) — KHÔNG phải timeline trận 180 s (§C.5); đồng hồ trận đếm riêng ở matchClockS
        matchClockS = (matchClockS + dt) % 180; // Đồng hồ trận 180 s (§C.5, P1-10)

        let phaseLabel = "";
        let phaseDetail = "";
        let showR1 = false;
        let showR2 = false;
        let showR3 = false;
        let showFireCount = 0;

        if (simTime < 4.5) {
          // PHASE 1: Cắm cờ đỉnh núi — tư thế CAD hiệu chỉnh §4.6 (L_gốc=431, S2=+10,3°, lỗ CAD -204,5 CHỜ V-29)
          phaseLabel = "Pha 1/5 · Cắm cờ đỉnh núi (L=431, +10,3°)";
          phaseDetail =
            "Liên động: S2 nâng +10,3° trước khi S1 duỗi 3 đoạn (chồng lấn ≥40 mm/khớp); S3 CHỈ mở khi L≥430 và S2 ∈ +11°±3° (liên động nhả cờ R-C6), thả cờ vào lỗ Ø45.";
          targetTilt = 10.3;
          targetL = simTime < 1.2 ? 185 : 431;
          // Liên động nhả cờ thực thi trong code (P0-15): kẹp KHÔNG mở khi chưa đủ L/góc
          targetGrip =
            simTime > 3.2 && checkFlagReleaseInterlock(curArmL, curArmTilt).allowed ? 0.9 : 0.0;
          flagInGripper = simTime <= 3.3;
          flagPlanted = simTime > 3.3;
          ballInGripper = "none";
        } else if (simTime < 9.5) {
          // PHASE 2: Hút gầm + Dốc 30° + Đọc màu TCS3200 FIFO + Băng Racetrack M4
          phaseLabel = "Pha 2/5 · Hút gầm M3 → Đọc màu FIFO → Racetrack M4";
          phaseDetail =
            "Con lăn Ø44 cuốn bóng qua khe gầm 46 mm → dốc 30° → TCS3200 đọc ngang 15±2 mm 2 lần/bóng → Làn 1 → cua U (R=25 đề xuất — CHỜ DUYỆT) → Làn 2 → Trạm chờ.";
          targetTilt = 0;
          targetL = 185;
          targetGrip = 0.5;
          targetGate = simTime > 8.6 ? 1 : 0;
          flagInGripper = false;
          flagPlanted = true;
          ballInGripper = "none";
          rollerSpinSpeed = 9.5;
          beltSpeed = 0.22;
        } else if (simTime < 13.5) {
          // PHASE 3: Gắp bóng xanh Trạm chờ (204, -31°) -> Đặt R1 CAD (295,1, -32,8°)
          phaseLabel = "Pha 3/5 · Gắp bóng Trạm chờ → Đặt Rãnh R1 (+5đ)";
          phaseDetail =
            "S4 ĐÓNG suốt lúc tay ở trong trạm (P1-09 — không bao giờ mở khi tay đang gắp); tay gắp tại L=204, −31° rồi duỗi ra R1 (L=295,1, −32,8°, tâm bóng Z=25 theo đáy rãnh CAD).";
          flagInGripper = false;
          flagPlanted = true;
          if (simTime < 11.2) {
            targetTilt = -31;
            targetL = 204;
            targetGrip = simTime < 10.4 ? 0.85 : 0.05;
            targetGate = 0; // S4 KHÔNG bao giờ mở khi tay đang ở trong trạm (§C.2(e), P1-09)
            ballInGripper = simTime >= 10.4 ? "green" : "none";
          } else {
            targetTilt = -32.8;
            targetL = 295.1;
            targetGrip = simTime > 12.7 ? 0.85 : 0.05;
            ballInGripper = simTime <= 12.7 ? "green" : "none";
            showR1 = simTime > 12.7;
          }
        } else if (simTime < 17.2) {
          // PHASE 4: Đặt bóng xanh R2 CAD (326,3, -15,1°) -> R3 CAD (349,4, -9,1°) mở khóa cờ 40đ!
          phaseLabel = "Pha 4/5 · Đặt Rãnh R2 (+10đ) & Rãnh R3 (+15đ → Cờ 40đ)";
          phaseDetail =
            "Tay vươn L=326,3 (−15,1°) đặt R2 và L=349,4 (−9,1°) đặt R3 (đáy rãnh CAD Z=80/110, độ võng ≤5 mm), mở khóa nhân đôi điểm cờ 20đ → 40đ.";
          flagInGripper = false;
          flagPlanted = true;
          showR1 = true;
          if (simTime < 15.3) {
            targetTilt = -15.1;
            targetL = 326.3;
            targetGrip = simTime > 14.7 ? 0.85 : 0.05;
            ballInGripper = simTime <= 14.7 ? "green" : "none";
            showR2 = simTime > 14.7;
          } else {
            targetTilt = -9.1;
            targetL = 349.4;
            targetGrip = simTime > 16.5 ? 0.85 : 0.05;
            ballInGripper = simTime <= 16.5 ? "green" : "none";
            showR2 = true;
            showR3 = simTime > 16.5;
          }
        } else {
          // PHASE 5: Thả bóng cam vào Khu Chữa Cháy (L=230, -28°) & thu về Cất
          phaseLabel = "Pha 5/5 · Thả bóng cam Khu Chữa Cháy (+5đ/bóng)";
          phaseDetail =
            "Tay thụt ngắn L=230, góc −28° mở kẹp ở Z thấp thả bóng cam vào ô sàn Chữa Cháy, sau đó thu gọn về L=185 mm.";
          flagInGripper = false;
          flagPlanted = true;
          showR1 = true;
          showR2 = true;
          showR3 = true;
          beltSpeed = 0.14;
          if (simTime < 21.5) {
            targetTilt = -28;
            targetL = 230;
            targetGrip = simTime > 19.6 ? 0.9 : 0.05;
            ballInGripper = simTime <= 19.6 ? "orange" : "none";
            showFireCount = simTime > 19.6 ? 3 : 2;
          } else {
            targetTilt = 0;
            targetL = 185;
            targetGrip = 0.1;
            ballInGripper = "none";
            showFireCount = 3;
          }
        }

        built.animated.scoredBalls.r1.visible = showR1;
        built.animated.scoredBalls.r2.visible = showR2;
        built.animated.scoredBalls.r3.visible = showR3;
        built.animated.scoredBalls.fire.forEach((fb, i) => {
          fb.visible = i < showFireCount;
        });

        if (now - lastSimReportTime > 140) {
          lastSimReportTime = now;
          callbacksRef.current.onSimStatusChange({
            phaseLabel,
            phaseDetail,
            progressPct: Math.round((simTime / 24.0) * 100),
            matchClockS: Math.floor(matchClockS),
            fifoQueue: built.animated.queueBalls.slice(0, 6).map((b) => b.color),
            liveL: Math.round(curArmL),
            liveTilt: Math.round(curArmTilt),
          });
        }
      } else {
        if (wasSimPlaying) {
          wasSimPlaying = false;
          callbacksRef.current.onSimStatusChange(null);
        }
        // Reset arena scored preview based on active manual pose
        built.animated.scoredBalls.r1.visible = st.kinematics.activePose === "r1";
        built.animated.scoredBalls.r2.visible = st.kinematics.activePose === "r2";
        built.animated.scoredBalls.r3.visible = st.kinematics.activePose === "r3";
        built.animated.scoredBalls.fire.forEach((fb) => {
          fb.visible = st.kinematics.activePose === "fire_zone";
        });
        flagPlanted = false;
      }

      // Liên động cứng L-theo-góc (§4.2, P0-09): KHÔNG pha mô phỏng nào (kể cả tay chỉnh tay)
      // được ra lệnh L vượt bảng L_max theo góc — kẹp cứng tại đây trước khi đưa vào damping.
      {
        const clamped = clampSafeArmLength(targetL, targetTilt);
        targetL = clamped.clampedL;
      }

      // 4. Smooth exponential damping for explode & kinematics
      const dampK = 7.5;
      curExplode = THREE.MathUtils.damp(curExplode, st.explodeFactor, dampK, dt);
      curArmL = THREE.MathUtils.damp(curArmL, targetL, dampK, dt);
      curArmTilt = THREE.MathUtils.damp(curArmTilt, targetTilt, dampK, dt);
      curGripperOpen = THREE.MathUtils.damp(curGripperOpen, targetGrip, 10, dt);
      curGateOpen = THREE.MathUtils.damp(curGateOpen, targetGate, 10, dt);

      // 5. Apply exploded offsets to all non-arm modules
      const armModuleIds = new Set([
        "c09_arm_stage1",
        "c10_arm_stage2",
        "c11_arm_stage3",
        "c12_gripper_s3",
        "c13_flag_assembly",
      ]);

      for (const [id, grp] of built.moduleGroups.entries()) {
        if (armModuleIds.has(id)) continue;
        const basePos = grp.userData.basePosition as THREE.Vector3;
        const expOff = grp.userData.explodeOffset as THREE.Vector3;
        grp.position.copy(basePos).addScaledVector(expOff, curExplode);
      }

      // 6. Apply 3-stage telescopic arm kinematics + exploded separation inside armPivotGroup
      // Rotation around +X by +tiltRad pitches forward (-Z) UP when tilt > 0 (+11° flag!) and DOWN when tilt < 0 (-31° R1!)
      built.animated.armPivotGroup.rotation.x = THREE.MathUtils.degToRad(curArmTilt);

      // Total stroke from stowed L=185 -> current L (max 460 -> total stroke = 275 mm)
      const strokeMm = Math.max(0, curArmL - SPEC_C.armStowedLength);
      const stage2SlideMm = strokeMm * 0.5; // 0..137.5 mm (overlap >= 42.5 mm!)
      const stage3SlideMm = strokeMm; // 0..275 mm (overlap with stage 2 >= 42.5 mm!)

      // Exploded separation along boom axis + slight Y lift so each stage separates cleanly
      built.animated.armStage1Group.position.set(
        0.5 * curExplode,
        0.85 * curExplode,
        0.15 * curExplode
      );
      built.animated.armStage2Group.position.set(
        0.5 * curExplode,
        1.15 * curExplode,
        -stage2SlideMm * MM - 0.55 * curExplode
      );
      built.animated.armStage3Group.position.set(
        0.5 * curExplode,
        1.45 * curExplode,
        -stage3SlideMm * MM - 1.25 * curExplode
      );
      built.animated.gripperGroup.position.set(
        0.5 * curExplode,
        -SPEC_C.gripperBallDropZ * MM + 1.45 * curExplode,
        -curArmL * MM - 1.9 * curExplode
      );
      built.animated.flagGroup.position.set(
        0.5 * curExplode,
        -SPEC_C.gripperBallDropZ * MM - 55 * MM + 2.15 * curExplode,
        -curArmL * MM - 32 * MM - 2.0 * curExplode
      );

      // Gripper S3 jaws open/close
      const jawAngle = curGripperOpen * 0.48;
      built.animated.jawLeft.rotation.y = -jawAngle;
      built.animated.jawRight.rotation.y = jawAngle;

      // Gate S4 pivot open/close
      built.animated.gatePivot.rotation.z = curGateOpen * 0.95;

      // Flag & Gripper Ball visibility
      built.animated.flagGroup.visible =
        flagInGripper && (st.activeAssemblyStage === null || st.activeAssemblyStage >= 7);
      built.animated.plantedFlag.visible = flagPlanted;

      built.animated.gripperBallMesh.visible = ballInGripper !== "none";
      if (ballInGripper === "orange") {
        built.animated.gripperBallMesh.material = mats.ballOrange;
      } else if (ballInGripper === "green") {
        built.animated.gripperBallMesh.material = mats.ballGreen;
      }

      // 7. Animate intake roller, belt UV, pulleys & FIFO balls flowing through racetrack!
      if (rollerSpinSpeed > 0) {
        built.animated.intakeRollerMesh.rotation.x += rollerSpinSpeed * dt;
        for (const w of built.animated.wheels) {
          w.rotation.x -= 2.2 * dt;
        }
      }
      if (beltSpeed > 0) {
        textures.conveyorBelt.offset.y = (textures.conveyorBelt.offset.y + beltSpeed * 2.5 * dt) % 1;
        for (const p of built.animated.drivePulleys) {
          p.rotation.x += 5.5 * dt;
        }
        // Advance queue balls along exact racetrack path
        for (const qb of built.animated.queueBalls) {
          qb.progress = (qb.progress + beltSpeed * 0.35 * dt) % 1.0;
          sampleBallPathWorld(qb.progress, _vec3);
          qb.mesh.position.copy(_vec3);
          qb.mesh.visible = curExplode < 0.2;
          // Flash TCS3200 LED when ball passes the as-built sensor window on lane 1.
          // Cảm biến as-built ở Y=142 (cửa sổ vách Y 128–156 → s ∈ [-2..26] → progress ∈ [0..0,084],
          // tâm s=12 → progress ≈ 0,039) — xem ghi chú kiểm chứng ở sampleBallPathWorld.
          // KHÔNG dùng cửa sổ cũ 0,21–0,29 (đó là Y≈200, cuối làn 1 — không phải vị trí cảm biến).
          if (qb.progress >= 0.0 && qb.progress < 0.085) {
            mats.sensorLed.emissive.setHex(qb.color === "orange" ? 0xf97316 : 0x10b981);
          }
        }
      } else {
        mats.sensorLed.emissive.setHex(0x38bdf8);
        for (const qb of built.animated.queueBalls) {
          sampleBallPathWorld(qb.progress, _vec3);
          qb.mesh.position.copy(_vec3);
          qb.mesh.visible =
            curExplode < 0.25 &&
            (st.activeAssemblyStage === null || st.activeAssemblyStage >= 3);
        }
      }

      // 8. Render frame
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener("start", onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);

      // Dispose cloned materials
      for (const m of meshMaterialOrig.keys()) {
        if (!Array.isArray(m.material)) {
          m.material.dispose();
        }
      }
      built.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      mats.dispose();
      textures.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div
        ref={containerRef}
        className="w-full h-full"
        aria-label="Khung nhìn 3D CAD Robot FANROC Mẫu C"
      />
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 text-white z-30">
          <div className="px-6 py-4 rounded-xl bg-slate-800 border border-slate-700 text-center max-w-sm">
            <p className="text-sm font-semibold">Ngữ cảnh WebGL tạm gián đoạn</p>
            <p className="text-xs text-slate-300 mt-1">
              Trình duyệt đang khôi phục bộ dựng 3D. Vui lòng chờ giây lát hoặc tải lại trang.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
