import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  ASSEMBLY_STAGES,
  CameraPresetId,
  clampSafeArmLength,
  KinematicsState,
  SPEC_C,
} from "../data/thingbotSpecs";
import {
  buildModelCRobot,
  MM,
  sampleBallPathWorld,
  toWorldX,
  toWorldY,
  toWorldZ,
} from "../three/geometryBuilders";
import { createRobotMaterials } from "../three/materials";
import { createProceduralTextures } from "../three/textures";

export interface SimulationStatus {
  phaseLabel: string;
  phaseDetail: string;
  progressPct: number;
  fifoQueue: Array<"orange" | "green">;
  liveL: number;
  liveTilt: number;
  s4InterlockLocked: boolean;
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

// 1 Three.js unit = 1 mm
const CAMERA_PRESETS: Record<
  CameraPresetId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  iso: { pos: [430, 345, -450], target: [10, 125, -35] },
  front: { pos: [0, 155, -580], target: [0, 120, 0] },
  side: { pos: [560, 165, -55], target: [0, 125, -55] },
  top: { pos: [0, 700, -45], target: [0, 100, -45] },
  rear: { pos: [-35, 210, 540], target: [10, 125, 0] },
  under: { pos: [245, 42, -360], target: [0, 46, -50] },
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

    // Scene & horizon-matched Fog (1 unit = 1 mm)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6ecf3);
    scene.fog = new THREE.Fog(0xe6ecf3, 1400, 4200);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      2,
      5500
    );
    camera.position.set(...CAMERA_PRESETS.iso.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.iso.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 150;
    controls.maxDistance = 1600;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.update();

    const onControlStart = () => {
      cameraAnimRef.current.active = false;
    };
    controls.addEventListener("start", onControlStart);

    // 3-Point Studio Lighting Rig (1 unit = 1 mm)
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x94a3b8, 0.85);
    hemiLight.position.set(0, 1000, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.0);
    keyLight.position.set(550, 850, -450);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 100;
    keyLight.shadow.camera.far = 2400;
    const d = 540;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.4;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.9);
    rimLight.position.set(-500, 450, 550);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createProceduralTextures(maxAniso);
    const mats = createRobotMaterials(textures, isSoftwareGl);

    const floorGeo = new THREE.PlaneGeometry(3600, 3600);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.floorGrid,
      roughness: 0.9,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.2;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowPlaneGeo = new THREE.PlaneGeometry(440, 440);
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
    contactShadowPlane.position.set(0, 0.3, 0);
    scene.add(contactShadowPlane);

    const built = buildModelCRobot(mats);
    scene.add(built.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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
      if (dist > 6) return;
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

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);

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

    // Track progress values for the first 4 queue balls on the racetrack
    const ballProgress = [0.70, 0.56, 0.42, 0.08];

    let curExplode = 0;
    let curArmL: number = SPEC_C.armStowedLength;
    let curArmTilt = 0;
    let curGripperOpen = 0;
    let curGateOpen = 0;
    let simTime = 0;
    let lastSimReportTime = 0;
    let wasSimPlaying = false;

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

      built.arenaGroup.visible = st.showArena || st.simPlaying;
      built.r01BoxGroup.visible = st.showR01Box;
      built.dimensionGroup.visible = st.showDimensions;
      built.guideLinesGroup.visible = st.showGuideLines && curExplode > 0.02;

      applyVisualStates();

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
          camera.position.distanceTo(_targetCamPos) < 1.5 &&
          controls.target.distanceTo(_targetControlsLook) < 1.5
        ) {
          cameraAnimRef.current.active = false;
        }
      }
      controls.update();

      // Determine kinematic targets (with hard L-by-angle interlock clampSafeArmLength)
      let targetTilt = st.kinematics.armTiltDeg;
      let targetL = clampSafeArmLength(
        st.kinematics.armLengthMm,
        targetTilt
      ).clampedL;
      let targetGrip = st.kinematics.gripperOpen;
      let targetGate = st.kinematics.gateOpen;
      let flagInGripper = st.kinematics.hasFlagInGripper;
      let flagPlanted = false;
      let flagDropOffsetY = 0;
      let ballInGripper: "none" | "orange" | "green" = st.kinematics.hasBallInGripper;
      let rollerSpinSpeed = 0;
      let beltSpeed = 0;
      let s4InterlockLocked = false;
      let showR1 = false;
      let showR2 = false;
      let showR3 = false;
      let showFire = false;

      if (st.simPlaying) {
        wasSimPlaying = true;
        simTime = (simTime + dt) % 24.0;

        let phaseLabel = "";
        let phaseDetail = "";

        if (simTime < 4.5) {
          phaseLabel = "Pha 1/5 · Cắm cờ đỉnh núi (L=433, S2=+10,3°)";
          phaseDetail =
            "Liên động cứng: S2 nâng +10,3° → S1 khóa cứng L≤440 mm → S3 mở thả đế Ø30 rơi thẳng vào lỗ Ø45.";
          targetTilt = 10.3;
          targetL = simTime < 1.1 ? 185 : 433;
          targetGrip = simTime > 3.0 ? 0.9 : 0.0;
          if (simTime <= 3.0) {
            flagInGripper = true;
            flagPlanted = false;
          } else if (simTime < 3.45) {
            flagInGripper = true;
            flagPlanted = false;
            const fallT = (simTime - 3.0) / 0.45;
            flagDropOffsetY = -42 * fallT * fallT;
          } else {
            flagInGripper = false;
            flagPlanted = true;
          }
          ballInGripper = "none";
        } else if (simTime < 9.5) {
          phaseLabel = "Pha 2/5 · Hút gầm M3 → TCS3200 đọc ngang 15 mm → Racetrack M4";
          phaseDetail =
            "Con lăn bọc cao su Ø44 cuốn bóng qua gầm Z=46 → dốc 30° → TCS3200 đọc ngang 15±2 mm → cua U → S4 nhả 1 bóng vào trạm chờ.";
          targetTilt = 0;
          targetL = 185;
          targetGrip = 0.5;
          targetGate = simTime > 8.5 && simTime < 9.35 ? 1 : 0;
          flagInGripper = false;
          flagPlanted = true;
          ballInGripper = "none";
          rollerSpinSpeed = 9.5;
          beltSpeed = 0.22;
        } else if (simTime < 13.5) {
          phaseLabel = "Pha 3/5 · Gắp Trạm chờ (S4 khóa cứng) → Đặt Rãnh R1 (+5đ)";
          phaseDetail =
            "Liên động S4: khóa đóng khi tay trong trạm (170, 60, 80); ngón ngắn 28 mm ôm bóng Ø40 dưới xích đạo 8 mm → đặt R1 (L=295,1, −32,8°).";
          flagInGripper = false;
          flagPlanted = true;
          targetGate = 0;
          s4InterlockLocked = simTime < 11.2;
          if (simTime < 11.2) {
            targetTilt = -31;
            targetL = 204;
            targetGrip = simTime < 10.4 ? 0.85 : 0.05;
            ballInGripper = simTime >= 10.4 ? "green" : "none";
          } else {
            targetTilt = -32.8;
            targetL = 295.1;
            targetGrip = simTime > 12.7 ? 0.85 : 0.05;
            ballInGripper = simTime <= 12.7 ? "green" : "none";
            showR1 = simTime > 12.7;
          }
        } else if (simTime < 17.2) {
          phaseLabel = "Pha 4/5 · Đặt Rãnh R2 (+10đ) & Rãnh R3 (+15đ → Cờ 40đ)";
          phaseDetail =
            "Hiệu chỉnh CAD Z đáy rãnh: R2 (L=326,3, −15,1°) & R3 (L=349,4, −9,1°, độ võng 3,8 mm ≤5 mm), mở khóa nhân đôi điểm cờ 40đ.";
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
          phaseLabel = "Pha 5/5 · Thả bóng cam Khu Chữa Cháy (+5đ/bóng) & Thu gọn";
          phaseDetail =
            "Tay thụt ngắn L=230, góc −28° mở kẹp thả bóng cam vào Khu Chữa Cháy, sau đó thu gọn về L=185 mm (R01 dài 268 mm ≤300).";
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
            showFire = simTime > 19.6;
          } else {
            targetTilt = 0;
            targetL = 185;
            targetGrip = 0.1;
            ballInGripper = "none";
            showFire = true;
          }
        }

        targetL = clampSafeArmLength(targetL, targetTilt).clampedL;

        if (now - lastSimReportTime > 140) {
          lastSimReportTime = now;
          callbacksRef.current.onSimStatusChange({
            phaseLabel,
            phaseDetail,
            progressPct: Math.round((simTime / 24.0) * 100),
            fifoQueue: built.animated.simBalls.slice(0, 6).map((b) => b.color),
            liveL: Math.round(curArmL),
            liveTilt: Math.round(curArmTilt * 10) / 10,
            s4InterlockLocked,
          });
        }
      } else {
        if (wasSimPlaying) {
          wasSimPlaying = false;
          callbacksRef.current.onSimStatusChange(null);
        }
        if (st.kinematics.activePose === "pickup" || (targetL <= 215 && targetTilt <= -25)) {
          targetGate = 0;
        }
        showR1 = st.kinematics.activePose === "r1";
        showR2 = st.kinematics.activePose === "r2";
        showR3 = st.kinematics.activePose === "r3";
        showFire = st.kinematics.activePose === "fire_zone";
        flagPlanted = false;
      }

      // Position scored balls on mountain slots R1, R2, R3 & Fire Zone (simBalls[4..7])
      const sb = built.animated.simBalls;
      if (sb[4]) {
        sb[4].mesh.visible = showR1 && curExplode < 0.25;
        sb[4].mesh.position.set(toWorldX(170), toWorldY(25), toWorldZ(-22));
      }
      if (sb[5]) {
        sb[5].mesh.visible = showR2 && curExplode < 0.25;
        sb[5].mesh.position.set(toWorldX(170), toWorldY(100), toWorldZ(-75));
      }
      if (sb[6]) {
        sb[6].mesh.visible = showR3 && curExplode < 0.25;
        sb[6].mesh.position.set(toWorldX(170), toWorldY(130), toWorldZ(-118));
      }
      if (sb[7]) {
        sb[7].mesh.visible = showFire && curExplode < 0.25;
        sb[7].mesh.position.set(toWorldX(-30), toWorldY(20), toWorldZ(-70));
      }

      // Smooth exponential damping for explode & kinematics
      const dampK = 7.5;
      curExplode = THREE.MathUtils.damp(curExplode, st.explodeFactor, dampK, dt);
      curArmL = THREE.MathUtils.damp(curArmL, targetL, dampK, dt);
      curArmTilt = THREE.MathUtils.damp(curArmTilt, targetTilt, dampK, dt);
      curGripperOpen = THREE.MathUtils.damp(curGripperOpen, targetGrip, 10, dt);
      curGateOpen = THREE.MathUtils.damp(curGateOpen, targetGate, 10, dt);

      // Apply exploded offsets to all non-arm modules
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

      // Apply 3-stage telescopic arm kinematics + verified collision-free exploded separation
      built.animated.armPivotGroup.rotation.x = THREE.MathUtils.degToRad(curArmTilt);

      const strokeMm = Math.max(0, curArmL - SPEC_C.armStowedLength);
      const stage2SlideMm = strokeMm * 0.5;
      const stage3SlideMm = strokeMm;

      built.animated.armStage1Group.position.set(
        50 * curExplode,
        70 * curExplode,
        30 * curExplode
      );
      built.animated.armStage2Group.position.set(
        50 * curExplode,
        95 * curExplode,
        -stage2SlideMm * MM - 110 * curExplode
      );
      built.animated.armStage3Group.position.set(
        50 * curExplode,
        120 * curExplode,
        -stage3SlideMm * MM - 250 * curExplode
      );
      built.animated.gripperGroup.position.set(
        50 * curExplode,
        -SPEC_C.gripperBallDropZ * MM + 120 * curExplode,
        -curArmL * MM - 380 * curExplode
      );
      built.animated.flagGroup.position.set(
        50 * curExplode,
        -SPEC_C.gripperBallDropZ * MM - 55 * MM + flagDropOffsetY + 190 * curExplode,
        -curArmL * MM - SPEC_C.gripperPoleCenterAheadMm * MM - 430 * curExplode
      );

      // Gripper S3 jaws open/close
      const jawAngle = curGripperOpen * 0.48;
      built.animated.jawLeft.rotation.y = -jawAngle;
      built.animated.jawRight.rotation.y = jawAngle;

      // Gate S4 pivot open/close
      built.animated.gatePivot.rotation.z = curGateOpen * 0.95;

      // Flag & Gripper Ball visibility
      built.animated.flagGroup.visible =
        flagInGripper && (st.activeAssemblyStage === null || st.activeAssemblyStage >= 8);
      built.animated.fallingFlagGroup.visible = flagPlanted;

      built.animated.gripperBallMesh.visible = ballInGripper !== "none";
      if (ballInGripper === "orange") {
        built.animated.gripperBallMesh.material = mats.ballOrange;
      } else if (ballInGripper === "green") {
        built.animated.gripperBallMesh.material = mats.ballGreen;
      }

      // Animate intake roller, belt UV, pulleys & FIFO balls flowing through racetrack (simBalls[0..3])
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
        for (let i = 0; i < 4; i++) {
          const qb = sb[i];
          if (!qb) continue;
          const nearGate = ballProgress[i] > 0.88 && curGateOpen < 0.3;
          if (!nearGate) {
            ballProgress[i] = (ballProgress[i] + beltSpeed * 0.35 * dt) % 1.0;
          }
          sampleBallPathWorld(ballProgress[i], _vec3);
          qb.mesh.position.copy(_vec3);
          qb.mesh.visible = curExplode < 0.2;
          if (ballProgress[i] > 0.08 && ballProgress[i] < 0.22) {
            mats.sensorLed.emissive.setHex(qb.color === "orange" ? 0xf97316 : 0x10b981);
          }
        }
      } else {
        mats.sensorLed.emissive.setHex(0x38bdf8);
        for (let i = 0; i < 4; i++) {
          const qb = sb[i];
          if (!qb) continue;
          sampleBallPathWorld(ballProgress[i], _vec3);
          qb.mesh.position.copy(_vec3);
          qb.mesh.visible =
            curExplode < 0.25 &&
            (st.activeAssemblyStage === null || st.activeAssemblyStage >= 3);
        }
      }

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
        aria-label="Khung nhìn 3D CAD Robot FANROC Mẫu C (1 unit = 1 mm)"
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
