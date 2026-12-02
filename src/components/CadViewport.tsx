import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  ASSEMBLY_STAGES,
  CameraPresetId,
  checkFlagReleaseInterlock,
  clampRollerInterlock,
  clampSafeArmLength,
  KinematicsState,
  MODEL_C_MODULES,
  POSE_PRESETS,
  SPEC_C,
} from "../data/thingbotSpecs";
import {
  buildModelCRobot,
  BALL_PATH_PILE_S,
  MM,
  RACETRACK_TOTAL_BELT_MM,
  sampleBallTrackWorld,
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
  /** Đồng hồ trận 180 s (§C.5, P1-10): đếm thời gian mô phỏng đang chạy, dừng ở 180 s (không lặp). */
  matchClockS: number;
  fifoQueue: Array<"orange" | "green" | "unknown">;
  liveL: number;
  liveTilt: number;
  /** LỆNH 03 (F): số bóng đã đặt thật (theo vị trí, không theo mốc thời gian). */
  placedGreen?: number;
  placedOrange?: number;
  flagPlanted?: boolean;
  /** Bóng đang chờ ở cửa S4 quá 3 s (kẹt/chờ — không đi xuyên). */
  jammed?: boolean;
  /** Điểm trực tiếp: cờ (20, 40 khi đủ 3 rãnh xanh) + rãnh xanh + bóng cam. */
  scorePts?: number;
}

interface CadViewportProps {
  explodeFactor: number;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  kinematics: KinematicsState;
  simPlaying: boolean;
  /** LỆNH 03 (F): lệnh PS2 từ BottomControlDock — bộ đếm tăng mỗi lần bấm nút. */
  simCommand: { resyncQueue: number; releaseFlag: number };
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
  simCommand,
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
    simCommand,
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
    simCommand,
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
    // --- LỆNH 03 (F): TRẠNG THÁI MÔ PHỎNG THEO SỰ KIỆN (không theo mốc thời gian) ---
    // Nhịp băng THẬT: 35 mm/s (~12,6 s/vòng cho đường bóng 441,71 mm con lăn→trạm với cua U R=25).
    let matchClockS = 0; // Đồng hồ trận 180 s (§C.5) — chỉ đếm thời gian, dừng ở 180 s, không lặp
    let lastSimReportTime = 0;
    let wasSimPlaying = false;
    let simStarted = false;
    type SimPhase = "flag" | "intake" | "pickup" | "place" | "done";
    type SimBallState = "pile" | "fetch" | "intake" | "belt" | "waiting" | "station" | "inGripper" | "placed";
    interface SimBallRt {
      ballId: number;
      color: "orange" | "green";
      sMm: number; // vị trí dọc tuyến: -203,17 (đống) .. 308,54 (trạm chờ) — tham số hóa theo độ dài cung (LỆNH 04)
      state: SimBallState;
      reads: number; // số lần TCS3200 đã đọc (0/1/2)
      readAtS: number; // sMm lúc đọc lần 1 (đọc lần 2 khi bóng đi thêm 6 mm)
      readColor: "orange" | "green" | "unknown" | null;
      fifoSeq: number; // thứ tự qua cảm biến (để đồng bộ lại FIFO)
      /** LỆNH 04 (N-P1-09): bóng "mờ màu" — 2 lần đọc TCS không khớp -> "không rõ". */
      ambiguous: boolean;
      /** LỆNH 04 (N-P2-07): bóng đang lăn từ đống tới đầu khe — điểm xuất phát + tiến độ 0..1. */
      fetchFrom: [number, number];
      fetchT: number;
      /** LỆNH 04 (N-P1-11): bóng có di chuyển trong tick vừa rồi không (để phát hiện kẹt thật). */
      movedThisTick: boolean;
    }
    const BELT_SPEED_MM_S = 35; // ~12,6 s/vòng cho đường bóng 441,71 mm — nhịp thật, không ép 1,5–2,5 s
    const BALL_SPACING_MM = 60; // khoảng cách tối thiểu giữa 2 bóng trên tuyến (Ø40 + 20 mm hở)
    const SENSOR_S_MIN = -2; // cửa sổ đọc TCS3200: s ∈ [-2, 26] (progress 0..0,085)
    const SENSOR_S_MAX = 26;
    const GATE_OPEN_S = 295; // S4 chỉ mở khi bóng tới đây VÀ trạm trống VÀ tay không ở trạm
    const STATION_S = RACETRACK_TOTAL_BELT_MM; // 308,54 — trạm chờ
    // Đống bóng lượt 1: sàn trống bên trái núi (X<40, ngoài bậc núi) — vị trí tĩnh cũ
    // (X 90..166, Y -55..-99) CHÌM TRONG bậc núi R2, đã dời ra đây. Bóng vào khe hút bằng
    // bước nhảy trừu tượng (mô phỏng không mô hình xe chạy tới đống — xem TIMELINE_180S bước 4).
    const PILE_SPOTS: Array<[number, number]> = [
      [-95, -35], [-50, -35], [-5, -35],
      [-95, -80], [-50, -80], [-5, -80],
      [-95, -125], [-50, -125],
    ];
    let simPhase: SimPhase = "flag";
    let flagFallT = -1; // -1 = chưa rơi; 0..1 = đang rơi (1,0 s cho 64,6 mm — lỗ sâu 45 mm theo luật)
    let flagHeld = true;
    let flagPlantedSim = false;
    let fifo: Array<{ ballId: number; color: "orange" | "green" | "unknown" }> = [];
    let fifoSeqCounter = 0;
    let greenPlaced = 0;
    let orangePlaced = 0;
    let fireCount = 0; // số bóng đang nằm trong Khu Chữa Cháy (bóng "không rõ" vẫn tính điểm theo màu thật + vị trí thật — luật V4, xem BUILD_NOTES §12)
    let nextGrooveIdx = 0; // 0=R1, 1=R2, 2=R3
    let ballInGripperId = -1;
    let placeTargetId: "r1" | "r2" | "r3" | "fire_zone" = "r1";
    // LỆNH 06 (N-P0-10) — MÁY TRẠNG THÁI WAYPOINT ĐƯỜNG THẢ: THU L TRƯỚC rồi mới nghiêng.
    // Đường nội suy thẳng (L, tilt) từ pickup (187,4, −30°) tới đích duỗi dài CẠ CON LĂN
    // (nghiêng-trước: bóng −10,37 mm; thu-L-trước: bóng min +1,52 mm, ống min +3,88 mm — SAT).
    // W0 pickup (187,4, −30°) → W1 thu L (185, −30°) → W2 cất (185, 0°) → W3 đích.
    // Tư thế cất (185, 0°) dùng luôn làm transit — không cần tư thế transit riêng.
    // Đề xuất cũ "nghiêng lên trước rồi mới thu L" là SAI (−10,37 mm) — KHÔNG làm theo.
    type ArmWaypoint = { L: number; tilt: number };
    let wpQueue: ArmWaypoint[] = [];
    let wpQueueFor = ""; // queue thuộc về pha nào: "pickup" | "place:<target>"
    /** Lấy waypoint hiện tại; tự động bỏ qua waypoint đã tới trong dung sai armArrived. */
    const nextWaypoint = (
      destL: number,
      destTilt: number,
      arrived: (L: number, tilt: number) => boolean
    ): ArmWaypoint => {
      while (wpQueue.length > 0 && arrived(wpQueue[0].L, wpQueue[0].tilt)) wpQueue.shift();
      return wpQueue.length > 0 ? wpQueue[0] : { L: destL, tilt: destTilt };
    };
    let jamSeconds = 0;
    let verifyHoldS = 0; // LỆNH 05 (N-P1-20): thời gian còn lại của lần xác minh bóng "không rõ"
    // bằng mắt (5 s/bóng — FIFO dừng, băng dừng, đồng hồ trận VẪN CHẠY; luật V4: bóng tính
    // điểm theo màu thật + vị trí thật sau 5 s ổn định, không có khái niệm "không rõ").
    let simNote = "";
    let buzzerNote = "";
    let lastCmdResync = 0;
    let lastCmdRelease = 0;
    let ballRt: SimBallRt[] = [];
    const resetSim = () => {
      matchClockS = 0;
      simPhase = "flag";
      flagFallT = -1;
      flagHeld = true;
      flagPlantedSim = false;
      fifo = [];
      fifoSeqCounter = 0;
      greenPlaced = 0;
      orangePlaced = 0;
      fireCount = 0;
      nextGrooveIdx = 0;
      ballInGripperId = -1;
      placeTargetId = "r1";
      wpQueue = [];
      wpQueueFor = ""; // reset đường thả waypoint LỆNH 06
      jamSeconds = 0;
      verifyHoldS = 0;
      simNote = "";
      buzzerNote = "";
      // Trạng thái khởi tạo = đúng cảnh 3D đã dựng: 4 bóng đầu ĐÃ qua cảm biến (s=35..290,
      // đều nằm sau cửa sổ đọc) nên vào thẳng FIFO theo thứ tự qua cảm biến (s giảm dần);
      // 4 bóng còn lại ở đống, vào khe từng quả một khi cửa vào trống.
      const initS = [290, 240, 190, 35];
      ballRt = built.animated.simBalls.map((b, i) => {
        if (i < 4) {
          fifoSeqCounter += 1;
          fifo.push({ ballId: i, color: b.color });
          return { ballId: i, color: b.color, sMm: initS[i], state: "belt" as SimBallState, reads: 2, readAtS: 0, readColor: b.color, fifoSeq: fifoSeqCounter, ambiguous: false, fetchFrom: PILE_SPOTS[i], fetchT: 0, movedThisTick: true };
        }
        // LỆNH 04 (N-P1-09) + LỆNH 05 (N-P1-20): ballId 5 (cam) là bóng "mờ màu" — mô hình lỗi cảm biến xác định
        // (1/8 bóng): 2 lần đọc TCS không khớp -> "không rõ" + còi; lái xác minh bằng mắt 5 s
        // (FIFO dừng — xem verifyHoldS), rồi đặt theo màu thật + vị trí thật (luật V4: bóng cam
        // vẫn +5đ ở Chữa Cháy; phương án 0đ là TRÁI LUẬT).
        return { ballId: i, color: b.color, sMm: BALL_PATH_PILE_S, state: "pile" as SimBallState, reads: 0, readAtS: 0, readColor: null, fifoSeq: 0, ambiguous: i === 5, fetchFrom: PILE_SPOTS[i], fetchT: 0, movedThisTick: true };
      });
      built.animated.simBalls.forEach((b, i) => {
        b.mesh.visible = true;
        if (i < 4) {
          sampleBallTrackWorld(initS[i], b.mesh.position);
          b.progress = initS[i] / RACETRACK_TOTAL_BELT_MM;
        } else {
          const [px, py] = PILE_SPOTS[i];
          b.mesh.position.set(toWorldX(px), toWorldY(20), toWorldZ(py));
          b.progress = -1;
        }
      });
      built.animated.scoredBalls.r1.visible = false;
      built.animated.scoredBalls.r2.visible = false;
      built.animated.scoredBalls.r3.visible = false;
      built.animated.scoredBalls.fire.forEach((fb) => { fb.visible = false; });
      built.animated.plantedFlag.visible = false;
    };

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

        // =====================================================================
        // LỆNH 03 (F) — MÔ PHỎNG THEO SỰ KIỆN (event-driven), KHÔNG theo mốc thời gian.
        // Bỏ vòng demo 24 s lặp cũ: mọi chuyển động xảy ra khi điều kiện sự kiện đủ —
        // tay tới tư thế -> kẹp đóng/mở -> bóng đi -> TCS3200 đọc 2 lần -> FIFO ->
        // S4 mở -> gắp -> đặt đúng rãnh. Đồng hồ trận 180 s (§C.5) chỉ đếm thời gian,
        // dừng ở 180 s, không lái pha. Nhịp băng THẬT 35 mm/s (~12,6 s/vòng cho đường
        // bóng 441,71 mm con lăn→trạm với cua U R=25) — KHÔNG ép về 1,5–2,5 s. Lượt 1 đầy 8 bóng
        // (3 xanh + 5 cam, theo §C.5). Bóng kẹt hiện trạng thái chờ, không đi xuyên.
        // =====================================================================
        if (!simStarted) {
          resetSim();
          simStarted = true;
        }
        flagPlanted = flagPlantedSim;
        flagInGripper = flagHeld;
        ballInGripper = ballInGripperId >= 0 ? ballRt[ballInGripperId].color : "none";

        // Lệnh PS2 từ BottomControlDock (App chuyển qua prop simCommand).
        if (st.simCommand.resyncQueue !== lastCmdResync) {
          lastCmdResync = st.simCommand.resyncQueue;
          fifo = ballRt
            .filter((b) => b.reads === 2 && (b.state === "belt" || b.state === "waiting" || b.state === "station"))
            .sort((a, b) => a.fifoSeq - b.fifoSeq)
            .map((b) => ({ ballId: b.ballId, color: b.readColor as "orange" | "green" | "unknown" }));
          simNote = `Đã đồng bộ lại FIFO từ bóng đang trên băng: ${fifo.length} bóng chờ gắp.`;
        }
        if (st.simCommand.releaseFlag !== lastCmdRelease) {
          lastCmdRelease = st.simCommand.releaseFlag;
          if (!flagHeld) {
            simNote = "Cờ đã cắm — nút “nhả cờ riêng” không còn tác dụng.";
          } else if (simPhase !== "flag") {
            simPhase = "flag";
            simNote = "PS2: nhả cờ riêng — tay quay về tư thế cắm cờ để nhả.";
          }
        }

        matchClockS += dt;

        const flagPose = POSE_PRESETS.find((p) => p.id === "flag")!;
        const pickupPose = POSE_PRESETS.find((p) => p.id === "pickup")!;
        const groovePoses = [
          POSE_PRESETS.find((p) => p.id === "r1")!,
          POSE_PRESETS.find((p) => p.id === "r2")!,
          POSE_PRESETS.find((p) => p.id === "r3")!,
        ];
        const firePose = POSE_PRESETS.find((p) => p.id === "fire_zone")!;
        const armArrived = (L: number, tilt: number) =>
          Math.abs(curArmL - L) < 3 && Math.abs(curArmTilt - tilt) < 1.5;
        const stationBall = ballRt.find((b) => b.state === "station");

        let phaseLabel = "";
        let phaseDetail = "";

        if (matchClockS >= 180 && simPhase !== "done") simPhase = "done";

        if (simPhase === "flag") {
          phaseLabel = "Pha 1/5 · Cắm cờ đỉnh núi (L=416, +10,3°)";
          targetTilt = flagPose.armTiltDeg;
          targetL = flagPose.armLengthMm;
          if (flagFallT >= 0) {
            // Cờ đang rơi có chuyển động (P2-11): 64,6 mm trong 1,0 s (lỗ sâu 45 mm theo luật).
            flagFallT = Math.min(1, flagFallT + dt / 1.0);
            targetGrip = 0.9;
            if (flagFallT >= 1) {
              flagHeld = false;
              flagPlantedSim = true;
              flagPlanted = true;
              flagInGripper = false;
              simPhase = "intake";
            }
            phaseDetail = "Cờ đang RƠI vào lỗ Ø45: 64,6 mm (19,6 mm trên miệng lỗ Z=160 + 45 mm trong lỗ sâu 45 mm theo luật).";
          } else if (armArrived(flagPose.armLengthMm, flagPose.armTiltDeg)) {
            const inter = checkFlagReleaseInterlock(curArmL, curArmTilt);
            if (inter.allowed) {
              targetGrip = 0.9;
              if (curGripperOpen > 0.7) flagFallT = 0;
              phaseDetail = "Đủ điều kiện nhả cờ — S3 đang mở, cờ sắp rơi vào lỗ (lệch tâm 0,8 mm — chờ V-29).";
            } else {
              targetGrip = 0;
              phaseDetail = inter.reason;
            }
          } else {
            targetGrip = 0;
            phaseDetail = "Liên động: S2 nâng +10,3° trước khi S1 duỗi; S3 CHỈ mở khi L≥415 và S2 ∈ +11°±3° (LỆNH 06: 430→415).";
          }
        } else if (simPhase === "intake") {
          phaseLabel = "Pha 2/5 · Hút gầm M3 → Đọc màu TCS3200 FIFO → Racetrack M4";
          targetTilt = 0;
          targetL = SPEC_C.armStowedLength;
          targetGrip = 0;
          if (stationBall && fifo.length > 0) simPhase = "pickup";
          const jamTxt = jamSeconds > 3
            ? "KẸT THẬT: bóng dẫn đầu không di chuyển trong lúc băng chạy và cửa S4 đang mở — kiểm tra trạm/cửa, bóng KHÔNG đi xuyên. "
            : "";
          const verifyTxt = verifyHoldS > 0
            ? `Đang XÁC MINH bóng “không rõ” bằng mắt: ${verifyHoldS.toFixed(1)} s còn lại (FIFO + băng dừng, đồng hồ trận vẫn chạy — luật V4). `
            : "";
          phaseDetail = `${jamTxt}${verifyTxt}Băng chạy 35 mm/s (~12,6 s/vòng, đường bóng 441,71 mm) · FIFO ${fifo.length} bóng chờ gắp · Đã đặt: ${greenPlaced} xanh / ${orangePlaced} cam · S4 chỉ mở ~1 bóng/lần khi trạm trống và tay không ở trạm.`;
        } else if (simPhase === "pickup") {
          phaseLabel = "Pha 3/5 · Gắp bóng Trạm chờ";
          // LỆNH 06 (N-P0-10): đường VỀ pickup qua waypoint W1 (185, −30°) — nghiêng
          // xuống ở L ngắn (tay KHÔNG kẹp bóng) rồi mới duỗi tới pickup.
          if (wpQueueFor !== "pickup") {
            wpQueue = [];
            if (!armArrived(SPEC_C.armStowedLength, -30)) {
              wpQueue.push({ L: SPEC_C.armStowedLength, tilt: -30 });
            }
            wpQueue.push({ L: pickupPose.armLengthMm, tilt: pickupPose.armTiltDeg });
            wpQueueFor = "pickup";
          }
          const wpPick = nextWaypoint(pickupPose.armLengthMm, pickupPose.armTiltDeg, armArrived);
          targetTilt = wpPick.tilt;
          targetL = wpPick.L;
          if (!stationBall) {
            simPhase = "intake";
            wpQueueFor = "";
          } else if (armArrived(pickupPose.armLengthMm, pickupPose.armTiltDeg) && wpQueue.length === 0) {
            targetGrip = 0; // LỆNH 04: giữ bóng ở open=0,0 — má bóng tiếp tuyến Ø40 (cũ 0,05 không giữ được với dấu quay đúng)
            if (curGripperOpen < 0.15) {
              // Kẹp đã đóng khít: gắn bóng vào kẹp, lấy khỏi FIFO, chọn đích đặt.
              ballInGripperId = stationBall.ballId;
              stationBall.state = "inGripper";
              const fi = fifo.findIndex((f) => f.ballId === stationBall.ballId);
              const picked = fi >= 0 ? fifo.splice(fi, 1)[0] : fifo.shift();
              placeTargetId =
                picked && picked.color === "green" && nextGrooveIdx < 3
                  ? (["r1", "r2", "r3"] as const)[nextGrooveIdx]
                  : "fire_zone";
              simNote = "";
              simPhase = "place";
            }
          } else {
            // LỆNH 04: TIẾP CẬN TRẠM Ở OPEN=0 (ĐÓNG) — má bóng tiếp tuyến bóng Ø40 ở open=0
            // nên kẹp trượt qua bóng mà không cần mở; mở kẹp trong khe trạm 44 mm làm góc
            // má/thân ngón văng ra ngoài, va vách trạm (xem BUILD_NOTES §11). Không mở 0,85 như trước.
            targetGrip = 0;
          }
          phaseDetail = "S4 ĐÓNG suốt lúc tay ở trong trạm (P1-09 — không bao giờ mở khi tay đang gắp); gắp tại L=187,4, −30,0° — điểm kẹp đúng tâm bóng trạm (60, 80). Đường thả sau khi gắp: THU L TRƯỚC (187,4→185 ở −30°) rồi mới nghiêng lên 0° (N-P0-10).";
        } else if (simPhase === "place") {
          const tp = placeTargetId === "fire_zone" ? firePose : groovePoses[nextGrooveIdx];
          phaseLabel =
            placeTargetId === "fire_zone"
              ? "Pha 5/5 · Thả bóng cam Khu Chữa Cháy (+5đ/bóng)"
              : `Pha 4/5 · Đặt bóng xanh Rãnh ${placeTargetId.toUpperCase()} (điểm kẹp = tâm bóng)`;
          // LỆNH 06 (N-P0-10): đường thả qua waypoint W0→W3 — THU L TRƯỚC (W1: 185, −30°),
          // rồi nghiêng lên 0° (W2: 185, 0°), rồi mới duỗi tới đích (W3). Nội suy thẳng
          // (L, tilt) cạ con lăn (bóng −10,37 mm) nên KHÔNG dùng nữa.
          const wpKey = `place:${placeTargetId}`;
          if (wpQueueFor !== wpKey) {
            wpQueue = [];
            if (!armArrived(SPEC_C.armStowedLength, -30)) {
              wpQueue.push({ L: SPEC_C.armStowedLength, tilt: -30 });
            }
            if (!armArrived(SPEC_C.armStowedLength, 0)) {
              wpQueue.push({ L: SPEC_C.armStowedLength, tilt: 0 });
            }
            wpQueue.push({ L: tp.armLengthMm, tilt: tp.armTiltDeg });
            wpQueueFor = wpKey;
          }
          const wpPlace = nextWaypoint(tp.armLengthMm, tp.armTiltDeg, armArrived);
          targetTilt = wpPlace.tilt;
          targetL = wpPlace.L;
          if (armArrived(tp.armLengthMm, tp.armTiltDeg) && wpQueue.length === 0) {
            targetGrip = 0.85;
            if (curGripperOpen > 0.7 && ballInGripperId >= 0) {
              // Kẹp đã mở: bóng đặt xuống đúng vị trí thật — đếm theo vị trí, không theo thời gian.
              const b = ballRt[ballInGripperId];
              b.state = "placed";
              if (placeTargetId === "fire_zone") {
                fireCount += 1;
                if (b.color === "orange") orangePlaced += 1;
                if (b.readColor === "unknown") buzzerNote = "";
              } else {
                greenPlaced += 1;
                nextGrooveIdx += 1;
              }
              ballInGripperId = -1;
              simNote = "";
              simPhase = "intake";
              wpQueueFor = ""; // đường thả xong — lần đặt sau dựng lại queue W0→W3
            }
          } else {
            targetGrip = 0; // LỆNH 04: giữ bóng ở open=0,0 — má bóng tiếp tuyến Ø40 (cũ 0,05 không giữ được với dấu quay đúng)
          }
          phaseDetail =
            placeTargetId === "fire_zone"
              ? "Thả bóng cam sát sàn Khu Chữa Cháy (L=337,5, −26,5° — tâm bóng Y=−80, Z=25, đáy Z=5; LỆNH 06 thay tư thế cũ L=225, −28°)."
              : placeTargetId === "r1"
                ? "Đặt đúng tâm rãnh R1 — xe đã lùi 55 mm (vạch dấu trên sân tập), L=339,7, −26,3°; bóng không chìm dưới đáy rãnh, không nhô khỏi mép rãnh."
                : "Đặt đúng tâm rãnh — bóng không chìm dưới đáy rãnh, không nhô khỏi mép rãnh (gờ R2/R3 đã dời, hở 0,6 mm).";
        } else {
          // done — hết 180 s: tay thu về, băng dừng, tổng kết theo vị trí thật.
          phaseLabel = "Hết giờ 180 s · Tổng kết lượt 1";
          targetTilt = 0;
          targetL = SPEC_C.armStowedLength;
          targetGrip = 0.1;
          const flagPts = flagPlantedSim ? (greenPlaced >= 3 ? 40 : 20) : 0;
          const greenPts = (greenPlaced >= 1 ? 5 : 0) + (greenPlaced >= 2 ? 10 : 0) + (greenPlaced >= 3 ? 15 : 0);
          const orangePts = orangePlaced * 5;
          phaseDetail = `Cờ: ${flagPts}đ · Rãnh xanh: ${greenPlaced}/3 (${greenPts}đ) · Bóng cam: ${orangePlaced}/5 (${orangePts}đ) · TỔNG: ${flagPts + greenPts + orangePts}đ / 95đ · Bấm Dừng rồi Chạy lại để mô phỏng lại từ đầu.`;
        }

        // --- Băng tải + hàng đợi: bóng chỉ đi khi cơ cấu chạy, tôn trọng S4 và khoảng cách ---
        // LỆNH 05 (N-P1-20): đang xác minh bóng "không rõ" (verifyHoldS > 0) thì FIFO + băng
        // DỪNG, đồng hồ trận vẫn chạy (matchClockS += dt ở đầu tick, không phụ thuộc beltRunning).
        if (verifyHoldS > 0) verifyHoldS = Math.max(0, verifyHoldS - dt);
        const beltRunning =
          (simPhase === "intake" || simPhase === "pickup" || simPhase === "place") && verifyHoldS <= 0;
        rollerSpinSpeed = beltRunning ? 9.5 : 0;
        beltSpeed = beltRunning ? BELT_SPEED_MM_S / RACETRACK_TOTAL_BELT_MM : 0; // progress/s — khớp tốc độ bóng thật 35 mm/s
        // LỆNH 04 (N-P2-07): bóng từ đống LĂN tới đầu khe (không nhảy tức thời) — 35 mm/s
        // trên sàn, đường thẳng từ điểm đống tới đầu khe (120, −55). Chưa mô hình xe chạy
        // tới đống — vẫn là trừu tượng đã ghi chú (xem BUILD_NOTES §11).
        if (beltRunning) {
          for (const b of ballRt) {
            if (b.state !== "fetch") continue;
            const [fx, fy] = b.fetchFrom;
            const dist = Math.hypot(120 - fx, -55 - fy);
            b.fetchT += (BELT_SPEED_MM_S * dt) / dist;
            if (b.fetchT >= 1) {
              b.state = "intake";
              b.sMm = BALL_PATH_PILE_S;
            }
          }
          // Cho bóng ở đống vào khe khi cửa vào trống (không có bóng nào trong s ∈ [−203,17, −143,17]
          // = đống + 60 mm khoảng cách tối thiểu).
          const entryBlocked = ballRt.some(
            (b) =>
              (b.state === "fetch" || b.state === "intake" || b.state === "belt" || b.state === "waiting" || b.state === "station") &&
              b.sMm < BALL_PATH_PILE_S + BALL_SPACING_MM
          );
          const nextPile = ballRt.find((b) => b.state === "pile");
          if (nextPile && !entryBlocked) {
            nextPile.state = "fetch";
            nextPile.fetchT = 0;
          }
        }
        // S4 mở ~1 bóng/lần: chỉ khi trạm trống, tay không ở trạm (pha intake) và có bóng tới gần cửa.
        const gateOpenNow =
          !stationBall &&
          simPhase === "intake" &&
          ballRt.some((b) => (b.state === "belt" || b.state === "waiting") && b.sMm >= GATE_OPEN_S - 20);
        targetGate = gateOpenNow ? 1 : 0;
        const blockers = ballRt
          .filter((b) => b.state === "intake" || b.state === "belt" || b.state === "waiting" || b.state === "station")
          .sort((a, b) => b.sMm - a.sMm);
        for (const b of blockers) {
          if (b.state === "station" || !beltRunning) continue;
          const idx = blockers.indexOf(b);
          const ahead = blockers[idx - 1];
          let adv = BELT_SPEED_MM_S * dt;
          if (ahead) adv = Math.min(adv, Math.max(0, ahead.sMm - b.sMm - BALL_SPACING_MM));
          if (b.sMm + adv >= GATE_OPEN_S && b.sMm < STATION_S && !gateOpenNow) {
            adv = Math.min(adv, Math.max(0, GATE_OPEN_S - b.sMm));
          }
          b.movedThisTick = adv > 0.0001;
          b.sMm += adv;
          if (b.sMm >= STATION_S) {
            b.sMm = STATION_S;
            b.state = "station";
          } else if (b.sMm >= GATE_OPEN_S && !gateOpenNow) {
            b.state = "waiting";
          } else if (b.state === "waiting" && gateOpenNow) {
            b.state = "belt";
          }
          if (b.sMm >= 0 && b.state === "intake") b.state = "belt";
          // TCS3200 đọc 2 lần trong cửa sổ s ∈ [-2, 26] — LỆNH 04 (N-P1-09) + LỆNH 05 (N-P1-20):
          // MÔ HÌNH CẢM BIẾN THẬT, mỗi lần đọc là một mẫu tần số độc lập (bóng lăn 6 mm giữa 2 lần đọc).
          // Lần 1 lưu mẫu 1; lần 2 lấy mẫu 2 độc lập (KHÔNG sao chép lần 1); 2 mẫu khác nhau
          // -> "không rõ" + còi dài + DỪNG FIFO/băng 5 s để lái xác minh bằng mắt (verifyHoldS),
          // rồi đặt theo màu thật + vị trí thật (luật V4 — bóng cam vẫn +5đ). Bóng bình thường 2 mẫu
          // đều đúng màu nên vào FIFO; bóng "mờ màu" (ballId 5) mẫu 2 sai -> nhánh "không rõ"
          // chạy thật mỗi lượt (xem BUILD_NOTES §11 + kiểm chứng đơn vị /tmp/bot3-l04/tcs_check.ts).
          if ((b.state === "intake" || b.state === "belt") && b.sMm >= SENSOR_S_MIN && b.sMm <= SENSOR_S_MAX) {
            if (b.reads === 0) {
              b.reads = 1;
              b.readAtS = b.sMm;
              b.readColor = b.color; // mẫu 1: bóng mờ màu vẫn đọc đúng lần 1
            } else if (b.reads === 1 && b.sMm >= b.readAtS + 6) {
              b.reads = 2;
              const secondSample: "orange" | "green" = b.ambiguous
                ? b.color === "orange" ? "green" : "orange" // mẫu 2 độc lập: bóng mờ màu đọc sai
                : b.color; // bóng bình thường: mẫu 2 đúng màu
              if (secondSample === b.readColor) {
                b.fifoSeq = ++fifoSeqCounter;
                fifo.push({ ballId: b.ballId, color: b.color });
              } else {
                b.readColor = "unknown";
                b.fifoSeq = ++fifoSeqCounter;
                fifo.push({ ballId: b.ballId, color: "unknown" });
                verifyHoldS = 5; // lái xác minh bằng mắt 5 s (FIFO + băng dừng, đồng hồ trận vẫn chạy)
                buzzerNote = "CÒI: TCS3200 đọc 2 lần khác nhau — bóng “không rõ”, lái xác minh bằng mắt 5 s rồi đặt theo màu thật + vị trí thật (luật V4).";
              }
            }
          }
        }
        // KẸT THẬT (LỆNH 04, N-P1-11): chỉ tích lũy khi bóng DẪN ĐẦU không di chuyển trong lúc
        // băng chạy VÀ cửa S4 đang mở (bóng phải đi mà không đi). Bóng chờ ở cửa S4 trong lúc
        // tay đang gắp (S4 đóng, trạm bận) là CHỜ BÌNH THƯỜNG — không kêu. Trong mô hình hiện
        // tại bóng luôn đi khi băng chạy nên còi là bộ phát hiện bất thường, không phải trạng
        // thái thường xuyên (kẹt vật lý thật chưa được mô hình — xem BUILD_NOTES §11).
        const leader = blockers[0];
        const genuineJam =
          beltRunning &&
          gateOpenNow &&
          leader !== undefined &&
          (leader.state === "belt" || leader.state === "waiting") &&
          !leader.movedThisTick &&
          leader.sMm < STATION_S;
        jamSeconds = genuineJam ? jamSeconds + dt : 0;

        if (now - lastSimReportTime > 140) {
          lastSimReportTime = now;
          const flagPts = flagPlantedSim ? (greenPlaced >= 3 ? 40 : 20) : 0;
          const greenPts = (greenPlaced >= 1 ? 5 : 0) + (greenPlaced >= 2 ? 10 : 0) + (greenPlaced >= 3 ? 15 : 0);
          callbacksRef.current.onSimStatusChange({
            phaseLabel,
            phaseDetail: [buzzerNote, simNote, phaseDetail].filter(Boolean).join(" "),
            progressPct: Math.round(Math.min(100, (matchClockS / 180) * 100)),
            matchClockS: Math.floor(matchClockS),
            fifoQueue: fifo.map((f) => f.color), // LỆNH 04 (N-P2-05): giữ "unknown" nguyên (cũ map sai thành "orange")
            liveL: Math.round(curArmL),
            liveTilt: Math.round(curArmTilt),
            placedGreen: greenPlaced,
            placedOrange: orangePlaced,
            flagPlanted: flagPlantedSim,
            jammed: jamSeconds > 3,
            scorePts: flagPts + greenPts + orangePlaced * 5,
          });
        }
      } else {
        if (wasSimPlaying) {
          wasSimPlaying = false;
          callbacksRef.current.onSimStatusChange(null);
        }
        if (simPhase === "done") simStarted = false; // bấm Chạy lại sau khi hết giờ -> mô phỏng lại từ đầu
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

      // LIÊN ĐỘNG CON LĂN (LỆNH 06, N-P1-19): cấm (L > 200 mm VÀ θ < −27° VÀ đang kẹp bóng) —
      // tư thế (283,−31°) LOẠI khỏi envelope. Kiểm tra MỌI TICK (cả sim lẫn chỉnh tay) và
      // áp lên targetL/targetTilt TRƯỚC damping — va chạm xảy ra giữa đường đi, không phải ở đích.
      targetL = clampRollerInterlock(targetL, targetTilt, ballInGripper !== "none");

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
        -(curArmL + SPEC_C.gripperSpacerMm) * MM - 1.9 * curExplode // LỆNH 06: gốc kẹp ở −(L+15) theo đệm C11-3
      );
      // LỆNH 03 (C): gốc cờ runtime = ĐÚNG điểm kẹp (0,-25,-(L+12)), không phải (-80,-(L+32)) cũ.
      // Khi thả, cờ rơi có chuyển động: nội suy từ điểm kẹp tới vị trí planted (arm-local (0,-88,4,-430,6)
      // ứng với lỗ CAD Y=-204,5, Z=200 — lỗ sâu 45 mm theo luật) trong 1,0 s — tổng 64,6 mm (19,6 mm trên miệng lỗ + 45 mm trong lỗ).
      const flagFallEase = flagFallT < 0 ? 0 : flagFallT * flagFallT; // tăng tốc rơi (trọng lực)
      const flagLocalY =
        -SPEC_C.gripperBallDropZ + (-88.4 + SPEC_C.gripperBallDropZ) * flagFallEase;
      const flagLocalZ =
        -(curArmL + SPEC_C.gripperPoleCenterAheadMm) +
        (-430.6 + (curArmL + SPEC_C.gripperPoleCenterAheadMm)) * flagFallEase;
      built.animated.flagGroup.position.set(
        0.5 * curExplode,
        flagLocalY * MM + 2.15 * curExplode,
        flagLocalZ * MM - 2.0 * curExplode
      );

      // Gripper S3 — LỆNH 05 (Phương án D): CHỈ 1 hàm động quay quanh pin Ø4 tại (20,0,+10);
      // hàm cố định không quay. Dấu quay: rotation.y=−jawAngle đưa má động ra ngoài
      // (chứng minh bằng ma trận R_y: điểm má động rel (x=3, z=−20) với θ=−0,48 cho
      // x'=+11,9 (ra ngoài) thay vì x'=−6,6 (khép vào) khi θ=+0,48).
      // Ở open=0 má V cao su cách tâm bóng 19,5 mm (chồng lấn đàn hồi 0,5 mm, CHƯA ĐO — V-C4).
      const jawAngle = curGripperOpen * 0.48;
      built.animated.jawMoving.rotation.y = -jawAngle;

      // Gate S4 — LỆNH 06 (N-P0-09): cổng TRƯỢT ĐỨNG + cam lệch tâm (bỏ tay xoay).
      // Tấm trượt: position.y = 80 + 45*curGateOpen (world Y = spec Z: đóng Z 60..100 → mở Z 105..145).
      // Cam: quay 180° (rotation.x = π*curGateOpen) — đĩa lệch tâm +22,5 mm tạo hành trình 45 mm.
      built.animated.gatePivot.rotation.x = curGateOpen * Math.PI;
      built.animated.gatePanel.position.y = (80 + 45 * curGateOpen) * MM;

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

      // 7. Animate intake roller, belt UV, pulleys & bóng theo trạng thái sự kiện (LỆNH 03, F).
      // Vị trí bóng do máy trạng thái sim lái (ballRt.sMm), KHÔNG chạy theo progress lặp cũ.
      // Khi mô phỏng chưa chạy (simStarted=false), bóng ở đúng vị trí dựng tĩnh trong buildModelCRobot.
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
      }
      if (simStarted && st.simPlaying) {
        for (const b of ballRt) {
          const vis = built.animated.simBalls[b.ballId];
          if (b.state === "inGripper" || b.state === "placed") {
            vis.mesh.visible = false;
          } else if (b.state === "fetch") {
            // LỆNH 04 (N-P2-07): bóng đang lăn từ đống tới đầu khe — nội suy thẳng trên sàn.
            const [fx, fy] = b.fetchFrom;
            const t = Math.min(1, b.fetchT);
            vis.mesh.position.set(toWorldX(fx + (120 - fx) * t), toWorldY(20), toWorldZ(fy + (-55 - fy) * t));
            vis.mesh.visible = curExplode < 0.2;
          } else if (b.state === "pile") {
            const [px, py] = PILE_SPOTS[b.ballId];
            vis.mesh.position.set(toWorldX(px), toWorldY(20), toWorldZ(py));
            vis.mesh.visible = curExplode < 0.2;
          } else {
            sampleBallTrackWorld(b.sMm, vis.mesh.position);
            vis.progress = b.sMm / RACETRACK_TOTAL_BELT_MM;
            vis.mesh.visible = curExplode < 0.2;
          }
        }
        // Bóng đã đặt xong hiện theo vị trí thật (đếm khi đặt, không theo mốc thời gian).
        built.animated.scoredBalls.r1.visible = greenPlaced >= 1;
        built.animated.scoredBalls.r2.visible = greenPlaced >= 2;
        built.animated.scoredBalls.r3.visible = greenPlaced >= 3;
        built.animated.scoredBalls.fire.forEach((fb, i) => {
          fb.visible = i < fireCount;
        });
        // Đèn LED TCS3200 sáng màu bóng đang trong cửa sổ đọc s ∈ [-2, 26] (Y=142 as-built).
        // KHÔNG dùng cửa sổ cũ 0,21–0,29 (đó là Y≈200, cuối làn 1 — không phải vị trí cảm biến).
        const sensed = ballRt.find(
          (b) => (b.state === "intake" || b.state === "belt") && b.sMm >= -2 && b.sMm <= 26
        );
        if (sensed) {
          mats.sensorLed.emissive.setHex(sensed.color === "orange" ? 0xf97316 : 0x10b981);
        } else {
          mats.sensorLed.emissive.setHex(0x38bdf8);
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
