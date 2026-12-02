import * as THREE from "three";
import { MODEL_C_MODULES, SPEC_C } from "../data/thingbotSpecs";
import { RobotMaterialLibrary } from "./materials";

/**
 * TỈ LỆ CHUẨN 1 UNIT = 1 MM (P1-12, §4.7 Lệnh cải tiến 02)
 * Hệ tọa độ §C.3 -> Three.js:
 *   Spec X (0..240, trái->phải nhìn từ sau) -> wx = xMm - 120
 *   Spec Y (0=trước, 260=sau, <0=phía trước mũi xe) -> wz = yMm - 130
 *   Spec Z (0=sàn, hướng lên) -> wy = zMm
 */
export const MM = 1.0;

export function toWorldX(xMm: number): number {
  return (xMm - 120) * MM;
}
export function toWorldY(zMm: number): number {
  return zMm * MM;
}
export function toWorldZ(yMm: number): number {
  return (yMm - 130) * MM;
}

export interface SimBallVisual {
  id: number;
  mesh: THREE.Mesh;
  color: "orange" | "green";
  /** Vị trí trên tuyến băng tải, phân số 0..1 của RACETRACK_TOTAL_BELT_MM (s = progress × 308,54 mm). -1 = chưa lên băng (đang nằm trên sàn trước khe hút). */
  progress: number;
}

export interface AnimatedParts {
  intakeRollerMesh: THREE.Group;
  wheels: THREE.Group[];
  drivePulleys: THREE.Mesh[];
  gatePivot: THREE.Group;
  /** Tấm trượt cổng S4 (LỆNH 06) — trượt đứng theo world Y (= spec Z): đóng y=80, mở y=125. */
  gatePanel: THREE.Group;
  armPivotGroup: THREE.Group;
  armStage1Group: THREE.Group;
  armStage2Group: THREE.Group;
  armStage3Group: THREE.Group;
  gripperGroup: THREE.Group;
  jawFixed: THREE.Group;
  jawMoving: THREE.Group;
  flagGroup: THREE.Group;
  fallingFlagGroup: THREE.Group;
  gripperBallMesh: THREE.Mesh;
  sensorLedMesh: THREE.Mesh;
  s2PinionMesh: THREE.Mesh;
  s2DrivenGearMesh: THREE.Mesh;
  simBalls: SimBallVisual[];
  /** 4 bóng đang chạy trên tuyến băng tải (simBalls[0..3]) — CadViewport dùng để chạy FIFO + đèn TCS3200. */
  queueBalls: SimBallVisual[];
  /** Cờ đã cắm đứng trong lỗ Ø45 trên đỉnh núi (bản sao fallingFlagGroup, đặt sẵn đúng tâm lỗ CAD). */
  plantedFlag: THREE.Group;
  /** Bóng đã đặt xong để minh họa điểm: 1 xanh mỗi rãnh R1/R2/R3 + 3 cam trong Khu Chữa Cháy (ban đầu ẩn). */
  scoredBalls: { r1: THREE.Mesh; r2: THREE.Mesh; r3: THREE.Mesh; fire: THREE.Mesh[] };
}

export interface BuiltModelC {
  root: THREE.Group;
  moduleGroups: Map<string, THREE.Group>;
  animated: AnimatedParts;
  arenaGroup: THREE.Group;
  r01BoxGroup: THREE.Group;
  dimensionGroup: THREE.Group;
  guideLinesGroup: THREE.Group;
  dispose: () => void;
}

/**
 * Gắn metadata khối lượng riêng để script audit tính khối lượng từ thể tích thật (P2-13, §4.4)
 */
function tagMeshMaterialMeta(
  mesh: THREE.Mesh,
  densityGPerCm3: number,
  infillFactor: number = 1.0,
  fixedMassG?: number
) {
  mesh.userData.densityGPerCm3 = densityGPerCm3;
  mesh.userData.infillFactor = infillFactor;
  if (fixedMassG !== undefined) {
    mesh.userData.fixedMassG = fixedMassG;
  }
}

function tagModule(group: THREE.Group, moduleId: string) {
  const spec = MODEL_C_MODULES.find((m) => m.id === moduleId);
  group.name = moduleId;
  group.userData.moduleId = moduleId;
  group.userData.basePosition = group.position.clone();
  group.userData.explodeOffset = spec
    ? new THREE.Vector3(...spec.explodeOffset)
    : new THREE.Vector3();
  group.traverse((obj) => {
    obj.userData.moduleId = moduleId;
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      m.castShadow = true;
      m.receiveShadow = true;
      m.layers.enable(1);
    }
  });
}

/** Tạo tấm phẳng theo tọa độ Spec (X, Y) với lỗ tròn/rãnh/ô khoét thật, đùn lên từ zBottom..zBottom+thickness */
function createHorizontalPlateWithHoles(
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  zBottom: number,
  thickness: number,
  holes: Array<
    | { type: "circle"; x: number; y: number; r: number }
    | { type: "rect"; xMin: number; xMax: number; yMin: number; yMax: number }
    | { type: "slotY"; x: number; yCenter: number; length: number; width: number }
  >
): THREE.ExtrudeGeometry {
  // Shape trong (u, v) sẽ được rotateX(-Math.PI/2): (u, v, zLocal) -> (u, +zLocal, -v)
  // Muốn wx = x - 120, wy = zBottom + zLocal, wz = y - 130 => u = x - 120, v = -(y - 130)
  const u0 = xMin - 120;
  const u1 = xMax - 120;
  const v0 = -(yMax - 130);
  const v1 = -(yMin - 130);

  const shape = new THREE.Shape();
  shape.moveTo(u0, v0);
  shape.lineTo(u1, v0);
  shape.lineTo(u1, v1);
  shape.lineTo(u0, v1);
  shape.closePath();

  for (const h of holes) {
    const p = new THREE.Path();
    if (h.type === "circle") {
      p.absarc(h.x - 120, -(h.y - 130), h.r, 0, Math.PI * 2, true);
    } else if (h.type === "rect") {
      const hu0 = h.xMin - 120;
      const hu1 = h.xMax - 120;
      const hv0 = -(h.yMax - 130);
      const hv1 = -(h.yMin - 130);
      p.moveTo(hu0, hv0);
      p.lineTo(hu0, hv1);
      p.lineTo(hu1, hv1);
      p.lineTo(hu1, hv0);
      p.closePath();
    } else if (h.type === "slotY") {
      const r = h.width / 2;
      const halfStraight = Math.max(0.5, h.length / 2 - r);
      const su = h.x - 120;
      const svTop = -(h.yCenter - halfStraight - 130);
      const svBot = -(h.yCenter + halfStraight - 130);
      p.absarc(su, svTop, r, 0, Math.PI, false);
      p.absarc(su, svBot, r, Math.PI, Math.PI * 2, false);
      p.closePath();
    }
    shape.holes.push(p);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, zBottom, 0);
  return geo;
}

/** Tạo tấm đứng song song mặt YZ (tại xMin..xMin+thickness), có lỗ tròn thật (trục Y, Z) */
function createVerticalYZPlateWithHoles(
  xMin: number,
  thickness: number,
  yMin: number,
  yMax: number,
  zMin: number,
  zMax: number,
  holes: Array<
    | { type: "circle"; y: number; z: number; r: number }
    | { type: "rect"; yMin: number; yMax: number; zMin: number; zMax: number }
  >
): THREE.ExtrudeGeometry {
  // Shape (u, v) đùn theo +zLocal [0..thickness], rồi rotateY(+Math.PI/2):
  // (u, v, zLocal) -> (+zLocal, v, -u)
  // Muốn wx = xMin - 120 + zLocal, wy = z, wz = y - 130 => u = -(y - 130), v = z
  const u0 = -(yMax - 130);
  const u1 = -(yMin - 130);
  const shape = new THREE.Shape();
  shape.moveTo(u0, zMin);
  shape.lineTo(u1, zMin);
  shape.lineTo(u1, zMax);
  shape.lineTo(u0, zMax);
  shape.closePath();

  for (const h of holes) {
    const p = new THREE.Path();
    if (h.type === "circle") {
      p.absarc(-(h.y - 130), h.z, h.r, 0, Math.PI * 2, true);
    } else {
      const hu0 = -(h.yMax - 130);
      const hu1 = -(h.yMin - 130);
      p.moveTo(hu0, h.zMin);
      p.lineTo(hu0, h.zMax);
      p.lineTo(hu1, h.zMax);
      p.lineTo(hu1, h.zMin);
      p.closePath();
    }
    shape.holes.push(p);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 20,
  });
  geo.rotateY(Math.PI / 2);
  geo.translate(xMin - 120, 0, 0);
  return geo;
}

/** Tạo bánh răng trụ thẳng toàn vòng (Z12 pinion hoặc bánh răng đồng bộ) với mô-đun thật m (mm) */
function createSpurGearGeometry(
  teeth: number,
  moduleMm: number,
  thickness: number,
  boreRadius: number
): THREE.ExtrudeGeometry {
  const pitchR = (teeth * moduleMm) / 2;
  const addendum = moduleMm * 0.9;
  const dedendum = moduleMm * 1.15;
  const outerR = pitchR + addendum;
  const rootR = Math.max(boreRadius + 1.0, pitchR - dedendum);

  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.78;
    if (i === 0) shape.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    else shape.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

/**
 * Tạo bánh răng bị động hình quạt Z48 THẬT (m=1.25, pitchR=30.0 mm, cung răng 160° hướng về pinion phía trước-dưới)
 * Mặt sau cắt bán kính 20 mm để nằm gọn hoàn toàn trong khung Y ≤ 255 mm (không vượt Y=260!)
 */
function createSectorGearZ48Geometry(
  totalTeethEquivalent: number,
  moduleMm: number,
  thickness: number,
  boreRadius: number,
  startAngleRad: number,
  endAngleRad: number,
  backHubRadius: number
): THREE.ExtrudeGeometry {
  const pitchR = (totalTeethEquivalent * moduleMm) / 2; // 30.0 mm cho Z48 m=1.25
  const outerR = pitchR + moduleMm * 0.9; // 31.125 mm
  const rootR = pitchR - moduleMm * 1.15; // 28.56 mm
  const step = (Math.PI * 2) / totalTeethEquivalent;

  const shape = new THREE.Shape();
  const firstTooth = Math.ceil(startAngleRad / step);
  const lastTooth = Math.floor(endAngleRad / step);

  let started = false;
  for (let i = firstTooth; i < lastTooth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.62;
    const a4 = a0 + step * 0.78;
    const x0 = Math.cos(a0) * rootR;
    const y0 = Math.sin(a0) * rootR;
    if (!started) {
      shape.moveTo(x0, y0);
      started = true;
    } else {
      shape.lineTo(x0, y0);
    }
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }

  // Nối cung tròn mặt sau bán kính backHubRadius (≤ 20 mm -> Y <= 255 mm!)
  const aEnd = lastTooth * step;
  const aStart = firstTooth * step;
  shape.lineTo(Math.cos(aEnd) * backHubRadius, Math.sin(aEnd) * backHubRadius);
  shape.absarc(0, 0, backHubRadius, aEnd, aStart + Math.PI * 2, false);
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

/** Tạo hộp động cơ TT 1:48 chuẩn (70×22×18 mm tham khảo, chờ đo V-3) */
function createTTMotorMesh(mats: RobotMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(22, 18, 42), mats.ttYellow);
  tagMeshMaterialMeta(body, 1.0, 1.0, 22);
  g.add(body);

  const can = new THREE.Mesh(
    new THREE.CylinderGeometry(8.5, 8.5, 24, 18),
    mats.metalSteel
  );
  can.rotation.x = Math.PI / 2;
  can.position.z = 32;
  tagMeshMaterialMeta(can, 1.0, 1.0, 10);
  g.add(can);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 2.7, 30, 12),
    mats.formexWhite
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.position.z = -10;
  tagMeshMaterialMeta(shaft, 1.0, 1.0, 0);
  g.add(shaft);
  return g;
}

/** Tạo servo MG996R (40×20×40 mm tham khảo, chờ đo V-9) */
function createMG996RMesh(mats: RobotMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(20, 40, 40), mats.servoBlack);
  tagMeshMaterialMeta(body, 1.0, 1.0, 55);
  g.add(body);

  // Bích bắt vít (tai servo): 20×2,5×40 — BẰNG chiều cao thân (40 mm), KHÔNG thò ra ngoài thân.
  // LỆNH 03 (đính chính mô hình): bích cũ dài 52 mm (thò 6 mm mỗi bên vượt thân) là SAI so với servo
  // thật — tai bắt MG996R nằm trong bao chiều cao thân, không vượt ra ngoài. Bích 52 mm đã cạ mép dưới
  // tấm đáy tay Đoạn 1 (s1Bot, y=-19) khi tay nghiêng -30°..-35° (c08<->c09, xuyên ~0,7 mm, lưới audit
  // bắt được sau khi dời tuyến S2 +6 mm về sau). Cắt về 40 mm -> hở mép tấm đáy 4,8 mm ở -35° (tính tay).
  const flange = new THREE.Mesh(new THREE.BoxGeometry(20, 2.5, 40), mats.servoBlack);
  flange.position.y = 10;
  tagMeshMaterialMeta(flange, 1.0, 1.0, 0);
  g.add(flange);

  const spline = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.2, 6, 14),
    mats.metalBrass
  );
  spline.position.set(0, 23, -10);
  tagMeshMaterialMeta(spline, 1.0, 1.0, 0);
  g.add(spline);
  return g;
}

/** Tạo servo SG90 (22.5×12.2×22.8 mm tham khảo, chờ đo V-9) */
function createSG90Mesh(mats: RobotMaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(12, 22, 22), mats.servoBlue);
  tagMeshMaterialMeta(body, 1.0, 1.0, 14);
  g.add(body);

  const flange = new THREE.Mesh(new THREE.BoxGeometry(12, 2, 30), mats.servoBlue);
  flange.position.y = 5;
  tagMeshMaterialMeta(flange, 1.0, 1.0, 0);
  g.add(flange);

  const gearTop = new THREE.Mesh(
    new THREE.CylinderGeometry(5, 5, 4, 14),
    mats.servoBlue
  );
  gearTop.position.set(0, 13, -5);
  tagMeshMaterialMeta(gearTop, 1.0, 1.0, 0);
  g.add(gearTop);
  return g;
}

/**
 * Tạo đường cong khép kín cho tuyến băng tải (CUA U ĐÃ CHỐT R=25, tâm Y=210 — LỆNH 04).
 * LỆNH 04 (N-P1-10/N-P1-16/N-P2-07): tham số hóa lại theo ĐỘ DÀI CUNG THẬT (mm) —
 * sMm giờ là khoảng cách dọc đường bóng, |dp/ds| = 1,00 mọi đoạn (cũ: dốc 133,17 mm
 * hình học nén vào 90 đơn vị s → tốc độ hình học gấp 1,48× trên dốc; đống ở s=−160
 * thừa 26,8 mm so với hình học 133,17 mm).
 * sMm ∈ [-203,17 .. 308,54]:
 *   -203,17..-133,17: sàn trước xe vào khe gầm Y -55 -> 15 (Z=20), dài 70 mm
 *   -133,17..-108,17: sàn phẳng dưới con lăn Y 15 -> 40 (Z=20), dài 25 mm
 *   -108,17..0: dốc cấp bóng Y 40 -> 130 (Z 20 -> 80), dài √(90²+60²)=108,17 mm (dốc thực 33,7°, KHÔNG phải 30°)
 *   0..80: Làn 1 (X=120, Y 130 -> 210, Z=80)
 *   80..158,54: Cua U bán kính R=25, tâm (145, 210), chiều dài π*25 = 78,54 mm
 *   158,54..308,54: Làn 2 (X=170, Y 210 -> 60, Z=80) -> Trạm chờ (170, 60, 80)
 * Tổng đường bóng: con lăn→trạm 441,71 mm; đống→trạm 511,71 mm (đo thật hình học).
 */
export const RACETRACK_TOTAL_BELT_MM = 80 + Math.PI * 25 + 150; // 308.54 mm từ đầu làn 1 tới trạm chờ!
export const BALL_PATH_SLOPE_LEN_MM = Math.hypot(90, 60); // 108,17 mm — dốc cấp bóng (ΔY=90, ΔZ=60)
export const BALL_PATH_ROLLER_S = -(25 + BALL_PATH_SLOPE_LEN_MM); // -133,17 — s tại con lăn (Y=15)
export const BALL_PATH_PILE_S = BALL_PATH_ROLLER_S - 70; // -203,17 — s tại đống bóng (Y=-55)
export const BALL_PATH_STATION_S = RACETRACK_TOTAL_BELT_MM; // 308,54 — s tại trạm chờ

export function sampleBallTrackSpec(sMm: number): { x: number; y: number; z: number } {
  const uLen = Math.PI * SPEC_C.uTurnProposedRadius; // 78.54 mm
  if (sMm < BALL_PATH_ROLLER_S) {
    // Trên sàn trước mũi xe tiến vào khe hút: đống (Y=-55) -> con lăn (Y=15), dài 70 mm.
    const t = Math.max(0, (sMm - BALL_PATH_PILE_S) / 70);
    return { x: 120, y: -55 + t * 70, z: 20 };
  }
  if (sMm < -BALL_PATH_SLOPE_LEN_MM) {
    // Sàn phẳng dưới con lăn: Y 15 -> 40, Z=20, dài 25 mm.
    const t = (sMm - BALL_PATH_ROLLER_S) / 25;
    return { x: 120, y: 15 + t * 25, z: 20 };
  }
  if (sMm < 0) {
    // Dốc cấp bóng: Y 40 -> 130, Z 20 -> 80, dài 108,17 mm (dốc thực 33,7°).
    const t = (sMm + BALL_PATH_SLOPE_LEN_MM) / BALL_PATH_SLOPE_LEN_MM;
    return { x: 120, y: 40 + t * 90, z: 20 + t * 60 };
  }
  if (sMm <= 80) {
    // Làn 1: Y 130 -> 210
    return { x: SPEC_C.lane1CenterX, y: 130 + sMm, z: 80 };
  }
  if (sMm <= 80 + uLen) {
    // Cua U: tâm (145, 210), R = 25, quay về sau (+Y)
    const theta = ((sMm - 80) / uLen) * Math.PI;
    const x = 145 - SPEC_C.uTurnProposedRadius * Math.cos(theta);
    const y = SPEC_C.uTurnProposedCenterY + SPEC_C.uTurnProposedRadius * Math.sin(theta);
    return { x, y, z: 80 };
  }
  // Làn 2: Y 210 -> 60
  const d2 = Math.min(150, sMm - (80 + uLen));
  return { x: SPEC_C.lane2CenterX, y: 210 - d2, z: 80 };
}

export function sampleBallTrackWorld(sMm: number, out: THREE.Vector3): THREE.Vector3 {
  const p = sampleBallTrackSpec(sMm);
  return out.set(toWorldX(p.x), toWorldY(p.z), toWorldZ(p.y));
}

/**
 * Lấy vị trí bóng trên tuyến băng tải theo TIẾN ĐỘ PHÂN SỐ 0..1 (CadViewport dùng cho hàng đợi FIFO).
 * Quy đổi: sMm = progress01 × RACETRACK_TOTAL_BELT_MM (308,54 mm) rồi gọi sampleBallTrackWorld.
 * s = 0 là đầu làn 1 (Y=130), s = 80 là đầu cua U, s = 308,54 là trạm chờ (Y=60).
 * KIỂM CHỨNG CỬA SỔ CẢM BIẾN (02/12/2026, đo từ code as-built, không bịa):
 * - progress 0,21 → s=64,8 → Y=194,8; progress 0,227 → s=70,0 → Y=200,0; progress 0,29 → s=89,5 (đã qua khỏi làn 1, vào cua U).
 * - NHƯNG cụm TCS3200 as-built KHÔNG ở Y≈200: SPEC_C.sensorY=142 (LỆNH 03, N-P2-01 — giá trị cũ 146
 *   chỉ xuất hiện trong ghi chú, đã sửa về 142 cho một số duy nhất), sensorGroup đặt tại Y=142,
 *   cửa sổ vách làn 1 Y 128–156 → bóng đi qua mắt cảm biến khi s ∈ [-2..26], tức progress ∈ [0..0,084],
 *   tâm s=12 → progress ≈ 0,039. Đây mới là vị trí đọc đúng brief §C.2(d) "TCS3200 tại cửa hút"
 *   (đọc ngay khi bóng vào băng, không phải cuối làn 1). Cửa sổ đèn LED trong CadViewport đã sửa
 *   theo số as-built này (0,00–0,085); nếu đội ý tưởng muốn dời cảm biến về Y≈200 thì phải dời cả
 *   cụm cảm biến + cửa sổ vách + SPEC_C.sensorY, không chỉ đổi hằng số đèn LED.
 * - Chữ ký sampleBallTrackWorld(sMm, out) giữ nguyên, không đổi.
 */
export function sampleBallPathWorld(progress01: number, out: THREE.Vector3): THREE.Vector3 {
  const p = Math.min(1, Math.max(0, progress01));
  return sampleBallTrackWorld(p * RACETRACK_TOTAL_BELT_MM, out);
}

function makeSpriteLabel(text: string, color: string = "#0f172a"): THREE.Sprite {
  if (typeof document === "undefined") {
    return new THREE.Sprite(new THREE.SpriteMaterial());
  }
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 10, 500, 76, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.font = "bold 30px JetBrains Mono, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 48);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(115, 22, 1);
  return sprite;
}

export function buildModelCRobot(mats: RobotMaterialLibrary): BuiltModelC {
  const root = new THREE.Group();
  root.name = "ModelC_Root";
  const moduleGroups = new Map<string, THREE.Group>();

  // =========================================================================
  // C01 — KHUNG GẦM & SÀN BỤNG VÁT 30° (Formex 10 mm, có 4 ô khoét puli, lỗ Ø6.4, lỗ M3)
  // =========================================================================
  const c01 = new THREE.Group();

  // C01-1: Sàn bụng Z 46..56, X 0..240, Y 40..250 — KHOÉT THẬT 4 Ô PULI + KHE DỐC + KHE ĐAI M3 + LỖ M3!
  const floorGeo = createHorizontalPlateWithHoles(0, 240, 40, 250, 46, 10, [
    // Khe dây đai M3 bên trái (X 12..21, Y 40..82) — LỆNH 04 (N-P1-14): yMin 40,5 → 40
    // cho khớp mép sàn Y=40 (cũ: đai xuyên mép sàn 0,5 mm).
    { type: "rect", xMin: 12, xMax: 21, yMin: 40, yMax: 82 },
    // Khe dốc cấp bóng C04-1 + puli L1F (X 93..147, Y 40..146) — chứa trọn dốc & puli L1F!
    { type: "rect", xMin: 93, xMax: 147, yMin: 40, yMax: 146 },
    // 3 ô khoét puli Ø20 còn lại (L1R, L2R, L2F)
    { type: "rect", xMin: 98, xMax: 142, yMin: 195, yMax: 221 }, // L1R (120, 208)
    { type: "rect", xMin: 148, xMax: 192, yMin: 195, yMax: 221 }, // L2R (170, 208)
    { type: "rect", xMin: 148, xMax: 192, yMin: 53, yMax: 79 }, // L2F (170, 66)
    // 6 lỗ bắt ốc M3 thật Ø3.2 mm
    { type: "circle", x: 15, y: 100, r: 1.6 },
    { type: "circle", x: 225, y: 55, r: 1.6 },
    { type: "circle", x: 15, y: 150, r: 1.6 },
    { type: "circle", x: 225, y: 150, r: 1.6 },
    { type: "circle", x: 15, y: 240, r: 1.6 },
    { type: "circle", x: 225, y: 240, r: 1.6 },
  ]);
  const floorMesh = new THREE.Mesh(floorGeo, mats.formexWhite);
  tagMeshMaterialMeta(floorMesh, 0.55);
  c01.add(floorMesh);

  // C01-5: Hai mép vát bụng trước 30° (lưỡi ủi dẫn bóng lọt khe gầm 46 mm, Y 38..40 trên 2 cánh trái/phải)
  const wedgeShape = new THREE.Shape();
  wedgeShape.moveTo(0, 46);
  wedgeShape.lineTo(14, 46);
  wedgeShape.lineTo(0, 54);
  wedgeShape.closePath();
  for (const [xStart, xEnd] of [
    [11, 92],
    [148, 229],
  ] as const) {
    const wGeo = new THREE.ExtrudeGeometry(wedgeShape, {
      depth: xEnd - xStart,
      bevelEnabled: false,
    });
    wGeo.rotateY(Math.PI / 2);
    wGeo.translate(toWorldX(xStart), 0, toWorldZ(40));
    const wMesh = new THREE.Mesh(wGeo, mats.formexEdge);
    tagMeshMaterialMeta(wMesh, 0.55);
    c01.add(wMesh);
  }

  // C01-4: Hai má hông trước + vách hông (X 0..10 và X 230..240), KHOÉT LỖ Ổ TRỤC Ø6.4 THẬT tại (Y=15, Z=46)
  for (const xLeft of [0, 230]) {
    const cheekGeo = createVerticalYZPlateWithHoles(xLeft, 10, 0, 40, 24, 82, [
      { type: "circle", y: 15, z: 46, r: 3.2 }, // Lỗ thật Ø6,4 cho trục thép Ø6 — khớp DXF sheet_c01_4!
      { type: "circle", y: 20, z: 77, r: 1.6 }, // Lỗ M3 bắt dầm trước
    ]);
    const cheek = new THREE.Mesh(cheekGeo, mats.formexWhite);
    tagMeshMaterialMeta(cheek, 0.55);
    c01.add(cheek);

    // Thành hông giữa Z 56.5..72, Y 40.5..249.5
    const rail = new THREE.Mesh(new THREE.BoxGeometry(9.6, 15, 208), mats.formexWhite);
    rail.position.set(toWorldX(xLeft + 5), toWorldY(64), toWorldZ(145));
    tagMeshMaterialMeta(rail, 0.55);
    c01.add(rail);
  }

  // C01-3: Dầm vát trước — ĐÃ NÂNG LÊN Z 72..82 (hở 4 mm trên đỉnh con lăn Ø44 tại Z=68!)
  // LỆNH 05 (R1-a, Phiếu 2 §2.2–§2.3): RÃNH DẦM NÔNG 5 mm ĐÃ CẮT THẬT VÀO MESH (3 hộp):
  // rãnh X 150..190 (40 mm — LỆNH 06 N-P1-26: ống Đoạn 3 đo mesh rộng 32 mm, X 154..186,
  // hở 4,00 mm/bên; ống Đoạn 2 rộng 38 mm, X 151..189, đi qua rãnh lúc transit hở 1,00 mm/bên.
  // Số cũ "Đoạn 3 rộng 38 mm, X 151..189" trong comment này là SAI — 38 mm là Đoạn 2.
  // Rãnh 36 mm cũ để lại 2 mép ống Đoạn 2 cưỡi lên dầm đặc, chỉ hở 0,19 mm — đo độc lập /tmp/bot3-l05),
  // sâu Z 77..82 (xuyên dầm còn ~2,3 mm ở lùi d=60 theo mô hình vát phẳng — đo mesh lại sau
  // khi dựng, mô hình lệch ~1,7 mm so với đo mesh; nếu đo mesh cho xuyên ≤0 thì rãnh 3 mm là đủ).
  // KHÔNG cắt rãnh stFront (lùi xe 55–60 mm đã hết xuyên stFront, hở +3,6 mm).
  const frontBeamL = new THREE.Mesh(new THREE.BoxGeometry(139.5, 10, 20), mats.formexWhite);
  frontBeamL.position.set(toWorldX(80.25), toWorldY(77), toWorldZ(14));
  tagMeshMaterialMeta(frontBeamL, 0.55);
  c01.add(frontBeamL);
  const frontBeamMid = new THREE.Mesh(new THREE.BoxGeometry(40, 5, 20), mats.formexWhite);
  frontBeamMid.position.set(toWorldX(170), toWorldY(74.5), toWorldZ(14));
  tagMeshMaterialMeta(frontBeamMid, 0.55);
  c01.add(frontBeamMid);
  const frontBeamR = new THREE.Mesh(new THREE.BoxGeometry(39.5, 10, 20), mats.formexWhite);
  frontBeamR.position.set(toWorldX(209.75), toWorldY(77), toWorldZ(14));
  tagMeshMaterialMeta(frontBeamR, 0.55);
  c01.add(frontBeamR);

  // C01-2: Tường sau tách 2 cánh trái/phải quanh cua U (Y 250.5..260, Z 46..112), KHÔNG xuyên trụ C07!
  for (const [xStart, xEnd] of [
    [0, 93],
    [197, 240],
  ] as const) {
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(xEnd - xStart, 66, 9.5),
      mats.formexWhite
    );
    wall.position.set(toWorldX((xStart + xEnd) / 2), toWorldY(79), toWorldZ(255.25));
    tagMeshMaterialMeta(wall, 0.55);
    c01.add(wall);
  }

  tagModule(c01, "c01_chassis");
  root.add(c01);
  moduleGroups.set("c01_chassis", c01);

  // =========================================================================
  // C02 — CỤM LÁI M1/M2 & BÁNH Ø65 NGOÀI KHUNG (Rộng phủ bì đúng 292 mm, gá dưới Z=46)
  // =========================================================================
  const c02 = new THREE.Group();
  const wheels: THREE.Group[] = [];
  const wheelY = SPEC_C.wheelCenterYNominal; // 128 mm (chưa đo thật — tham số)

  for (const side of [-1, 1] as const) {
    const wheelCenterX = side < 0 ? SPEC_C.wheelCenterXLeft : SPEC_C.wheelCenterXRight;
    // Bề rộng lốp 25 mm, dịch mép ngoài ra đúng -26 / +266 -> mép trong tại -1 / +241 (hở 1 mm ngoài khung!)
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(
      toWorldX(wheelCenterX + (side < 0 ? -0.5 : 0.5)),
      toWorldY(32.5),
      toWorldZ(wheelY)
    );

    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(32.5, 32.5, 25, 32),
      mats.rubberBlack
    );
    tire.rotation.z = Math.PI / 2;
    tagMeshMaterialMeta(tire, 1.15, 0.7, 36);
    wheelGroup.add(tire);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(20, 20, 24.8, 24),
      mats.ttYellow
    );
    rim.rotation.z = Math.PI / 2;
    tagMeshMaterialMeta(rim, 1.0, 1.0, 0);
    wheelGroup.add(rim);

    const hubCap = new THREE.Mesh(
      new THREE.CylinderGeometry(6, 6, 24.9, 14),
      mats.metalSteel
    );
    hubCap.rotation.z = Math.PI / 2;
    tagMeshMaterialMeta(hubCap, 7.85, 1.0, 0);
    wheelGroup.add(hubCap);

    c02.add(wheelGroup);
    wheels.push(wheelGroup);

    // Động cơ TT đặt HOÀN TOÀN DƯỚI sàn Z=46 (Z 23.5..41.5 -> hở 4.5 mm dưới sàn!)
    const tt = createTTMotorMesh(mats);
    const ttX = side < 0 ? 22 : 218;
    tt.position.set(toWorldX(ttX), toWorldY(32.5), toWorldZ(wheelY + 10));
    c02.add(tt);

    // Gá chữ U PETG đặt Z 41.5..45.2 (tuyệt đối KHÔNG đội lên sàn Z=46!)
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(28, 3.6, 46), mats.petgSlate);
    bracket.position.set(toWorldX(ttX), toWorldY(43.3), toWorldZ(wheelY + 10));
    tagMeshMaterialMeta(bracket, 1.27, 0.45);
    c02.add(bracket);

    // Trục nối bánh xe Ø6 đi dưới sàn (Z=32.5 < 46)
    const axleLen = 22;
    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(3, 3, axleLen, 12),
      mats.metalSteel
    );
    axle.rotation.z = Math.PI / 2;
    axle.position.set(
      toWorldX(side < 0 ? 5 : 235),
      toWorldY(32.5),
      toWorldZ(wheelY)
    );
    tagMeshMaterialMeta(axle, 7.85);
    c02.add(axle);

    // Bi đỡ cầu sau giữ thăng bằng (Z 0..45.2 dưới sàn C01)
    const casterHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 13, 30, 18),
      mats.petgSlate
    );
    casterHousing.position.set(
      toWorldX(side < 0 ? 35 : 205),
      toWorldY(30),
      toWorldZ(232)
    );
    tagMeshMaterialMeta(casterHousing, 1.27, 0.5);
    c02.add(casterHousing);

    const casterBall = new THREE.Mesh(
      new THREE.SphereGeometry(10, 18, 16),
      mats.metalSteel
    );
    casterBall.position.set(
      toWorldX(side < 0 ? 35 : 205),
      toWorldY(10),
      toWorldZ(232)
    );
    tagMeshMaterialMeta(casterBall, 7.85);
    c02.add(casterBall);
  }

  tagModule(c02, "c02_drivetrain");
  root.add(c02);
  moduleGroups.set("c02_drivetrain", c02);

  // =========================================================================
  // C03 — CON LĂN HÚT GẦM M3 BỌC CAO SU Ø44×196 (Lõi Ø34 + cao su 5 mm = Ø44)
  // =========================================================================
  const c03 = new THREE.Group();
  const intakeRollerMesh = new THREE.Group();
  intakeRollerMesh.position.set(toWorldX(120), toWorldY(SPEC_C.rollerZ), toWorldZ(SPEC_C.rollerY));

  // C03-1: Lõi PETG Ø34×196 (X 22..218)
  const coreMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(17, 17, 196, 24),
    mats.petgNavy
  );
  coreMesh.rotation.z = Math.PI / 2;
  tagMeshMaterialMeta(coreMesh, 1.27, 0.3);
  intakeRollerMesh.add(coreMesh);

  // C03-2: Lớp bọc cao su dày 5 mm/bên (Ø34 -> Ø44, bán kính 22 mm, đỉnh Z=68 < dầm Z=72!)
  const rubberTubeGeo = new THREE.CylinderGeometry(22, 22, 196, 32);
  const rubberMesh = new THREE.Mesh(rubberTubeGeo, mats.intakeRoller);
  rubberMesh.rotation.z = Math.PI / 2;
  tagMeshMaterialMeta(rubberMesh, 1.15, 0.45);
  intakeRollerMesh.add(rubberMesh);

  // C03-3: 8 gờ bám dọc trục — QUÉT TỐI ĐA ĐÚNG Ø44 (r = 22.0 mm, KHÔNG vượt Ø44!)
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(192, 2.2, 2.2), mats.rubberBlack);
    rib.position.set(0, Math.cos(angle) * 20.9, Math.sin(angle) * 20.9);
    rib.rotation.x = -angle;
    tagMeshMaterialMeta(rib, 1.15, 1.0, 0);
    intakeRollerMesh.add(rib);
  }

  // C03-4: Trục thép Ø6 × 224 (X 8..232, xuyên qua lỗ Ø6,4 thật của má C01-4!)
  const rollerShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 224, 16),
    mats.metalSteel
  );
  rollerShaft.rotation.z = Math.PI / 2;
  tagMeshMaterialMeta(rollerShaft, 7.85);
  intakeRollerMesh.add(rollerShaft);

  // Puli kéo bên trái trục (X=16, nằm giữa gối và má trái)
  const rollerPulley = new THREE.Mesh(
    new THREE.CylinderGeometry(9, 9, 6, 18),
    mats.petgOrange
  );
  rollerPulley.rotation.z = Math.PI / 2;
  rollerPulley.position.x = -104; // X = 120 - 104 = 16
  tagMeshMaterialMeta(rollerPulley, 1.27, 0.5);
  intakeRollerMesh.add(rollerPulley);

  c03.add(intakeRollerMesh);

  // C03-5: 2 gối trục PETG đặt ĐÚNG mép trong X=20 và X=220 (X 10.5..20 và X 220..229.5 -> KHÔNG lấn cửa hút!)
  for (const xCenter of [15.25, 224.75]) {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(9.0, 22, 22), mats.petgSlate);
    pillow.position.set(toWorldX(xCenter), toWorldY(46), toWorldZ(15));
    tagMeshMaterialMeta(pillow, 1.27, 0.45);
    c03.add(pillow);
  }

  // C03-6: Động cơ M3 (TT 1:48) đặt trên sàn bên trái sau dầm (X 14..36, Y 58..122, Z 57..75) + dây đai không xuyên dầm!
  const m3Motor = createTTMotorMesh(mats);
  m3Motor.position.set(toWorldX(25), toWorldY(66), toWorldZ(82));
  c03.add(m3Motor);

  // Dây đai M3 chạy dọc mặt trong má trái (X=16), đi từ (Y=72, Z=66) tới (Y=15, Z=46) — luôn dưới dầm Z=72!
  const beltPts = [
    new THREE.Vector3(toWorldX(16), toWorldY(55), toWorldZ(15)),
    new THREE.Vector3(toWorldX(16), toWorldY(70), toWorldZ(72)),
    new THREE.Vector3(toWorldX(16), toWorldY(61), toWorldZ(72)),
    new THREE.Vector3(toWorldX(16), toWorldY(37), toWorldZ(15)),
  ];
  const beltCurve = new THREE.CatmullRomCurve3(beltPts, true);
  const beltMesh = new THREE.Mesh(
    new THREE.TubeGeometry(beltCurve, 28, 1.4, 8, true),
    mats.rubberBlack
  );
  tagMeshMaterialMeta(beltMesh, 1.15);
  c03.add(beltMesh);

  tagModule(c03, "c03_intake_roller");
  root.add(c03);
  moduleGroups.set("c03_intake_roller", c03);

  // =========================================================================
  // C04 — DỐC CẤP BÓNG 30° & TCS3200 ĐỌC NGANG 15±2 MM (C04-1..6)
  // =========================================================================
  const c04 = new THREE.Group();

  // C04-1: Tấm dốc nghiêng ĐÙN HÌNH THANG bắt đầu ĐÚNG Z=0.0 mm tại Y=42, lên tới (Y=130, Z=59.5) — KHÔNG bao giờ chìm Z<0!
  const rampProfile = new THREE.Shape();
  // Trong mặt phẳng YZ (u = -(y - 130), v = z) sau rotateY(+Math.PI/2)
  rampProfile.moveTo(-(42 - 130), 0.0);
  rampProfile.lineTo(-(130 - 130), 59.5);
  rampProfile.lineTo(-(130 - 130), 54.5);
  rampProfile.lineTo(-(49 - 130), 0.0);
  rampProfile.closePath();
  const rampGeo = new THREE.ExtrudeGeometry(rampProfile, { depth: 44, bevelEnabled: false });
  rampGeo.rotateY(Math.PI / 2);
  rampGeo.translate(toWorldX(98), 0, 0);
  const rampPlate = new THREE.Mesh(rampGeo, mats.formexWhite);
  tagMeshMaterialMeta(rampPlate, 0.55);
  c04.add(rampPlate);

  // C04-4: Khía chống lăn ngược dạng tham số (5 gờ thấp 1.8 mm trên mặt dốc — chốt sau thử V-C1)
  const rampAngle = Math.atan2(59.5, 130 - 42);
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const ny = 44 + t * 82;
    const nz = 1.5 + t * 55;
    const notch = new THREE.Mesh(new THREE.BoxGeometry(40, 1.8, 2.2), mats.petgOrange);
    notch.position.set(toWorldX(120), toWorldY(nz), toWorldZ(ny));
    notch.rotation.x = rampAngle;
    tagMeshMaterialMeta(notch, 1.27, 0.5);
    c04.add(notch);
  }

  // C04-2: Hai tường dốc đứng (X 94.5..97.5 và X 142.5..145.0, Y 42..128) — dừng trước vách C05 (Y≥130) & trái đế C06 (X≥146)!
  for (const [xStart, thick] of [
    [94.5, 3.0],
    [142.5, 2.8],
  ] as const) {
    const wShape = new THREE.Shape();
    wShape.moveTo(-(128 - 130), 58.2);
    wShape.lineTo(-(42 - 130), 0.5);
    wShape.lineTo(-(42 - 130), 38.5);
    wShape.lineTo(-(128 - 130), 95.0);
    wShape.closePath();
    const wGeo = new THREE.ExtrudeGeometry(wShape, { depth: thick, bevelEnabled: false });
    wGeo.rotateY(Math.PI / 2);
    wGeo.translate(toWorldX(xStart), 0, 0);
    const wMesh = new THREE.Mesh(wGeo, mats.formexWhite);
    tagMeshMaterialMeta(wMesh, 0.55);
    c04.add(wMesh);
  }

  // C04-3: Hai cánh phễu gom bóng (Y 42..68, Z 4..43 — hoàn toàn sau con lăn Y=37 và dưới sàn Z=46!)
  for (const side of [-1, 1] as const) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(58, 38, 4), mats.formexWhite);
    wing.position.set(
      toWorldX(side < 0 ? 68 : 172),
      toWorldY(23),
      toWorldZ(55)
    );
    wing.rotation.y = side < 0 ? -0.46 : 0.46;
    tagMeshMaterialMeta(wing, 0.55);
    c04.add(wing);
  }

  // C04-5 & C04-6: Cụm TCS3200 (GY-31) + chụp che sáng PETG ĐỌC NGANG 15,0 MM!
  // Bóng tại Làn 1 tâm X=120, Ø40 -> mặt trái bóng tại X=100, tâm Z=80.
  // Đặt mặt ống kính TCS3200 tại X=85,0 mm nhìn theo hướng +X tại Y=142, Z=80 => khoảng cách ĐÚNG 15,0 mm!
  const sensorGroup = new THREE.Group();
  sensorGroup.position.set(toWorldX(84), toWorldY(80), toWorldZ(142));

  // Chụp che sáng PETG đen (X 76..92, Y 126..158, Z 64..96 -> cách vách làn X=93.5 1.5 mm, dưới khay C14 Z=104!)
  const hoodBack = new THREE.Mesh(new THREE.BoxGeometry(4, 32, 32), mats.sensorHood);
  hoodBack.position.x = -6;
  tagMeshMaterialMeta(hoodBack, 1.27, 0.35);
  sensorGroup.add(hoodBack);

  const hoodTop = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 32), mats.sensorHood);
  hoodTop.position.set(0, 14.5, 0);
  tagMeshMaterialMeta(hoodTop, 1.27, 0.35);
  sensorGroup.add(hoodTop);

  const hoodBot = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 32), mats.sensorHood);
  hoodBot.position.set(0, -14.5, 0);
  tagMeshMaterialMeta(hoodBot, 1.27, 0.35);
  sensorGroup.add(hoodBot);

  const hoodFront = new THREE.Mesh(new THREE.BoxGeometry(16, 26, 3), mats.sensorHood);
  hoodFront.position.set(0, 0, -14.5);
  tagMeshMaterialMeta(hoodFront, 1.27, 0.35);
  sensorGroup.add(hoodFront);

  const hoodRear = new THREE.Mesh(new THREE.BoxGeometry(16, 26, 3), mats.sensorHood);
  hoodRear.position.set(0, 0, 14.5);
  tagMeshMaterialMeta(hoodRear, 1.27, 0.35);
  sensorGroup.add(hoodRear);

  // Bo mạch GY-31 dựng đứng nhìn NGANG theo +X tại X=84
  const gy31Pcb = new THREE.Mesh(new THREE.BoxGeometry(2, 24, 24), mats.pcbBoard);
  gy31Pcb.position.x = -1;
  tagMeshMaterialMeta(gy31Pcb, 1.8, 1.0, 8);
  sensorGroup.add(gy31Pcb);

  // Ống kính TCS3200 mặt trước tại X=85 (cách mặt bóng X=100 đúng 15.0 mm!)
  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(4, 4, 2, 16),
    mats.servoBlack
  );
  lens.rotation.z = Math.PI / 2;
  lens.position.x = 1;
  tagMeshMaterialMeta(lens, 1.2, 1.0, 0);
  sensorGroup.add(lens);

  // 4 LED trắng quanh mắt đọc hướng ngang +X
  const sensorLedMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 16, 16),
    mats.sensorLed
  );
  sensorLedMesh.position.x = 0.5;
  tagMeshMaterialMeta(sensorLedMesh, 1.0, 1.0, 0);
  sensorGroup.add(sensorLedMesh);

  // Chân đế giữ hộp cảm biến từ sàn Z=56.5 tới đáy chụp Z=64
  const sensorStand = new THREE.Mesh(new THREE.BoxGeometry(14, 7.5, 22), mats.petgSlate);
  sensorStand.position.set(0, -19.75, 0);
  tagMeshMaterialMeta(sensorStand, 1.27, 0.4);
  sensorGroup.add(sensorStand);

  c04.add(sensorGroup);
  tagModule(c04, "c04_ramp_sensor");
  root.add(c04);
  moduleGroups.set("c04_ramp_sensor", c04);

  // =========================================================================
  // C05 — BĂNG TẢI RACETRACK Z=60 & CUA U [ĐỀ XUẤT CHỜ DUYỆT R=25, Y=210] (C05-1..7)
  // =========================================================================
  const c05 = new THREE.Group();
  const drivePulleys: THREE.Mesh[] = [];

  // C05-1: Mặt đai Làn 1 (X 99..141, Y 132..210, Z 57..60) & Làn 2 (X 149..191, Y 66..210, Z 57..60)
  const beltL1 = new THREE.Mesh(new THREE.BoxGeometry(40, 3, 78), mats.conveyorBelt);
  beltL1.position.set(toWorldX(120), toWorldY(58.5), toWorldZ(171));
  tagMeshMaterialMeta(beltL1, 1.2);
  c05.add(beltL1);

  const beltL2 = new THREE.Mesh(new THREE.BoxGeometry(40, 3, 144), mats.conveyorBelt);
  beltL2.position.set(toWorldX(170), toWorldY(58.5), toWorldZ(138));
  tagMeshMaterialMeta(beltL2, 1.2);
  c05.add(beltL2);

  // C05-2: Sàn cua U — CÙNG CHIỀU về sau (+Y), nằm gọn Y 210..257 (≤260!) — ĐỀ XUẤT CHỜ DUYỆT R=25, Y=210
  // Sử dụng rotateX(-Math.PI/2): (u, v, zLocal) -> (u, +zLocal, -v)
  // Muốn X = 145 + u, Y = 210 - v => u = -r*cos(t), v = -r*sin(t) với t ∈ [0..π] -> Y = 210 + r*sin(t) >= 210 (VỀ SAU!)
  const uFloorShape = new THREE.Shape();
  const rOutFloor = 47;
  const rInFloor = 3;
  uFloorShape.absarc(0, 0, rOutFloor, Math.PI, Math.PI * 2, false); // v <= 0 => Y >= 210!
  uFloorShape.absarc(0, 0, rInFloor, Math.PI * 2, Math.PI, true);
  uFloorShape.closePath();
  const uFloorGeo = new THREE.ExtrudeGeometry(uFloorShape, {
    depth: 3.5,
    bevelEnabled: false,
    curveSegments: 32,
  });
  uFloorGeo.rotateX(-Math.PI / 2);
  uFloorGeo.translate(toWorldX(145), toWorldY(56.5), toWorldZ(SPEC_C.uTurnProposedCenterY));
  const uFloorMesh = new THREE.Mesh(uFloorGeo, mats.formexWhite);
  tagMeshMaterialMeta(uFloorMesh, 0.55);
  c05.add(uFloorMesh);

  // C05-3: Vách cua U cao 48 mm (Z 60..108 ≥ 45 mm!) — CÙNG CHIỀU về sau, KHÔNG chắn ngang làn!
  const uWallShape = new THREE.Shape();
  uWallShape.absarc(0, 0, 49.5, Math.PI, Math.PI * 2, false);
  uWallShape.absarc(0, 0, 46.5, Math.PI * 2, Math.PI, true);
  uWallShape.closePath();
  const uWallGeo = new THREE.ExtrudeGeometry(uWallShape, {
    depth: SPEC_C.uTurnWallHeight,
    bevelEnabled: false,
    curveSegments: 36,
  });
  uWallGeo.rotateX(-Math.PI / 2);
  uWallGeo.translate(toWorldX(145), toWorldY(60), toWorldZ(SPEC_C.uTurnProposedCenterY));
  const uWallMesh = new THREE.Mesh(uWallGeo, mats.petgTeal);
  tagMeshMaterialMeta(uWallMesh, 1.27, 0.45);
  c05.add(uWallMesh);

  // C05-4: Các vách rãnh Làn 1/2 cao 48 mm (Z 60..108, rãnh đúng 44 mm)
  // Vách trái Làn 1 có CỬA SỔ 28×28 mm tại Y 128..156, Z 66..94 để TCS3200 đọc ngang 15 mm!
  const l1LeftWallGeo = createVerticalYZPlateWithHoles(94.0, 3.5, 130, 210, 60, 108, [
    { type: "rect", yMin: 128, yMax: 156, zMin: 66, zMax: 94 },
  ]);
  const l1LeftWall = new THREE.Mesh(l1LeftWallGeo, mats.micaTintBlue);
  tagMeshMaterialMeta(l1LeftWall, 1.19);
  c05.add(l1LeftWall);

  // Vách ngăn giữa Làn 1 & Làn 2 (X 146.0..148.5, Y 85..210, Z 60..108 — hở 0.7 mm sau tường dốc X=145.3!)
  const centerDivider = new THREE.Mesh(new THREE.BoxGeometry(2.5, 48, 125), mats.micaTintBlue);
  centerDivider.position.set(toWorldX(147.25), toWorldY(84), toWorldZ(147.5));
  tagMeshMaterialMeta(centerDivider, 1.19);
  c05.add(centerDivider);

  // Vách phải Làn 2 (X 192.5..196.0, Y 85..210, Z 60..108)
  const l2RightWall = new THREE.Mesh(new THREE.BoxGeometry(3.5, 48, 125), mats.micaTintBlue);
  l2RightWall.position.set(toWorldX(194.25), toWorldY(84), toWorldZ(147.5));
  tagMeshMaterialMeta(l2RightWall, 1.19);
  c05.add(l2RightWall);

  // C05-5: 4 Puli dẫn động Ø20×38 (tâm Z=50 -> Z 40..60), nằm GỌN TRONG 4 Ô KHOÉT sàn C01-1!
  const pulleyCoords: Array<[number, number]> = [
    [120, 132], // L1F (trong khe dốc C01 Y 40.5..146)
    [120, 208], // L1R
    [170, 208], // L2R
    [170, 66], // L2F (trong khe đế trạm C06)
  ];
  for (const [px, py] of pulleyCoords) {
    const pulley = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 10, 38, 22),
      mats.petgOrange
    );
    pulley.rotation.z = Math.PI / 2;
    pulley.position.set(toWorldX(px), toWorldY(50), toWorldZ(py));
    tagMeshMaterialMeta(pulley, 1.27, 0.4);
    c05.add(pulley);
    drivePulleys.push(pulley);
  }

  // C05-6: Nắp khay Mica trong 5 mm dạng chữ L (phủ toàn bộ Làn 1 X 94..147, Y 90..210
  // và nửa sau Làn 2 X 147..196, Y 165..210 — chừa cửa gắp thoáng Y 85..164 để tay hạ −31° không đụng nắp!)
  const micaLidL1 = new THREE.Mesh(new THREE.BoxGeometry(53, 5, 120), mats.micaClear);
  micaLidL1.position.set(toWorldX(120.5), toWorldY(111), toWorldZ(150));
  tagMeshMaterialMeta(micaLidL1, 1.19);
  c05.add(micaLidL1);

  const micaLidL2Rear = new THREE.Mesh(new THREE.BoxGeometry(49, 5, 45), mats.micaClear);
  micaLidL2Rear.position.set(toWorldX(171.5), toWorldY(111), toWorldZ(187.5));
  tagMeshMaterialMeta(micaLidL2Rear, 1.19);
  c05.add(micaLidL2Rear);

  // C05-7: Motor M4 (TT 1:48) đặt hoàn toàn TRƯỚC trụ phải C07 (X 204..226, Y 130..196, Z 57..75 -> hở 14 mm trước C07!)
  const m4Motor = createTTMotorMesh(mats);
  m4Motor.position.set(toWorldX(214), toWorldY(66), toWorldZ(154));
  c05.add(m4Motor);

  tagModule(c05, "c05_racetrack_belt");
  root.add(c05);
  moduleGroups.set("c05_racetrack_belt", c05);

  // =========================================================================
  // C06 — TRẠM CHỜ BÓNG (170, 60, Z=80) & CỔNG TRƯỢT S4 + CAM (C06-1..4) — LỆNH 06
  // =========================================================================
  const c06 = new THREE.Group();

  // C06-1: Đế trạm chờ chữ U mở quanh băng tải L2 & puli L2F (X 143..200,5, Y 38..84, Z 56.5..60 -> 0 chạm băng/puli!)
  // LỆNH 05: đế nới theo khe trạm 50 mm (cũ X 146..196). LỆNH 06 audit vòng 3: tường phải
  // + đế phải dời +1,5 mm (X 196,5..199,75 / 196,5..200,5) để chừa chỗ cho trụ ray phải
  // cổng trượt (boss kẹp ở pickup vươn tới X=193,5, trụ phải phải ở X≥194).
  const stBaseFront = new THREE.Mesh(new THREE.BoxGeometry(56, 3.5, 14), mats.formexWhite);
  stBaseFront.position.set(toWorldX(171), toWorldY(58.25), toWorldZ(45));
  tagMeshMaterialMeta(stBaseFront, 0.55);
  c06.add(stBaseFront);

  const stBaseLeft = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.5, 32), mats.formexWhite);
  stBaseLeft.position.set(toWorldX(143.6), toWorldY(58.25), toWorldZ(68));
  tagMeshMaterialMeta(stBaseLeft, 0.55);
  c06.add(stBaseLeft);

  const stBaseRight = new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.5, 32), mats.formexWhite);
  stBaseRight.position.set(toWorldX(198.5), toWorldY(58.25), toWorldZ(68));
  tagMeshMaterialMeta(stBaseRight, 0.55);
  c06.add(stBaseRight);

  // C06-2: Hai vách trạm chờ (LỆNH 05: rãnh NỚI 44→50 mm: X 145..195 — ngón cong 3 mm
  // ngoài ±24,5 + gờ ±24,1 cần khe ≥49 mm; bóng Ø40 vẫn giữ được trong khe 50 mm, xem §12) + tấm chặn mũi Y=37..40 (Z 60..92)
  const stLeft = new THREE.Mesh(new THREE.BoxGeometry(2.5, 32, 46), mats.micaTintBlue);
  stLeft.position.set(toWorldX(143.75), toWorldY(76), toWorldZ(61));
  tagMeshMaterialMeta(stLeft, 1.19);
  c06.add(stLeft);

  const stRight = new THREE.Mesh(new THREE.BoxGeometry(3.5, 32, 46), mats.micaTintBlue);
  stRight.position.set(toWorldX(198.25), toWorldY(76), toWorldZ(61));
  tagMeshMaterialMeta(stRight, 1.19);
  c06.add(stRight);

  const stFront = new THREE.Mesh(new THREE.BoxGeometry(50, 32, 3.5), mats.petgCobalt);
  stFront.position.set(toWorldX(171), toWorldY(76), toWorldZ(38.5));
  tagMeshMaterialMeta(stFront, 1.27, 0.4);
  c06.add(stFront);

  // C06-4: Servo S4 (SG90) & gá ĐẶT BÊN TRÁI trạm — LỆNH 06 (N-P0-09), ĐÃ DỜI SANG
  // TRÁI SAU AUDIT LỆNH 06 (xem BUILD_NOTES §13): vị trí phải cũ (trục cam 196, 85, 121)
  // bị puli đồng bộ 2:1 Đoạn 1 quét xuyên tới 19,5 mm ở R1 (tâm puli cách trục cam chỉ
  // 7,9 mm ở R1, 19,5<22,5+5) + trục S4 xuyên 0,8 mm ở pickup; cam Ø45 KHÔNG đặt được
  // ở phía phải ở bất kỳ độ cao nào (vành khuyên cấm R 140,5..195,5 quanh trục tay).
  // Vị trí mới (audit vòng 3): trục cam spec (140, 66, 121) — dời Y 85→66 để né nắp
  // Mica Làn 1 (X 94..147, Y 90..210, Z 108,5..113,5): đĩa cam hở nắp 1,5 mm theo Y
  // (đĩa Y≤88,5), tấm đỡ hở nắp 6 mm (Y≤84); servo tâm (127, 71, 121), rotation.z=−π/2
  // (bánh răng local (0,13,−5) → +13X/−5Y → rơi đúng (140, 66, 121), đồng trục với cam
  // nên KHÔNG cần trục nối riêng). Vỏ servo: X 116..138, Y 60..82, Z 115..127 (hộp
  // xấp xỉ 22 mm — xem BUILD_NOTES §13); tai bắt vít dọc X 131..133, Z 106..136.
  // Gá mới: trụ đứng Box(3,55,24) tâm (91,5, 71, 83,5) — đứng trên sàn C01 (Z=56),
  // hở C04 5 mm (X≥98); tấm đỡ Box(38,5,4,24) tâm (110,75, 72, 113) — DỪNG ở X=130
  // (hở tai servo 1 mm; thân servo ngồi trên tấm X 116..130, thò 8 mm). Tai bắt vít
  // dọc KHÔNG bắt được vào tấm ngang — gá thực tế kẹp thân servo, quyết ở bench T2.
  const s4Post = new THREE.Mesh(new THREE.BoxGeometry(3, 55, 24), mats.petgSlate);
  s4Post.position.set(toWorldX(91.5), toWorldY(83.5), toWorldZ(71));
  tagMeshMaterialMeta(s4Post, 1.27, 0.4);
  c06.add(s4Post);

  const s4Mount = new THREE.Mesh(new THREE.BoxGeometry(38.5, 4, 24), mats.petgSlate);
  s4Mount.position.set(toWorldX(110.75), toWorldY(113), toWorldZ(72));
  tagMeshMaterialMeta(s4Mount, 1.27, 0.4);
  c06.add(s4Mount);

  const s4Servo = createSG90Mesh(mats);
  // Xoay rotation.z=−π/2 để trục bánh răng dọc X, bánh răng rơi đúng (140, 66, 121)
  // khi tâm servo ở (127, 71, 121) — phía TRÁI cam (trục cam X=140, servo X 116..138).
  s4Servo.rotation.z = -Math.PI / 2;
  s4Servo.position.set(toWorldX(127), toWorldY(121), toWorldZ(71));
  c06.add(s4Servo);

  // C06-3: CỔNG TRƯỢT ĐỨNG S4 + CAM LỆCH TÂM — LỆNH 06 (N-P0-09), THAY tay xoay 44×6×4 cũ
  // (tay cũ hở 0,3 mm, bóng cạ khi trượt qua — N-P0-09).
  // TẤM TRƯỢT (đã dời sau audit Lệnh 06, xem BUILD_NOTES §13): PETG 3 mm, Y 81..84 —
  // dời về TRƯỚC vách làn (vách Làn 1/2 bắt đầu Y=85) để không cắt vách ngăn X 146..148,5
  // và vách phải Làn 2 X 192,5..196; hở bóng trạm 1 mm (Y≤80), hở bóng chờ 2 mm (Y≥86).
  // Tấm KHÔNG còn 44 mm nguyên khối: khoét góc trên-phải X 186..192 × Z 81..100 (notch)
  // cho pin/boss + gá dưới của pin kẹp đi qua ở pickup (pin X 188..192, boss
  // X 186,5..193,5, gá dưới pin X 187..192, Z 83,1..89,2 — E1 cũ xuyên ~0,6 mm).
  // Tấm gồm 2 hộp: chính Box(37,28,3) X 149..186, Z 60..88 + dải dưới-phải Box(6,21,3)
  // X 186..192, Z 60..81. Đỉnh tấm hạ 100→88 sau audit vòng 2 (Đoạn 3 chạm đáy tấm ở
  // Z=90,3 tại pickup — tấm cũ Z 60..100 xuyên 9,7 mm); tấm 28 mm vẫn chặn bóng Ø40
  // (đỉnh 88 cao hơn tâm bóng 80 là 8 mm; bóng lăn trên băng Z=60 không thể đội qua).
  // Đóng Z 60..88, mở Z 105..133 (nâng 45 mm, đáy mở hở đỉnh bóng +5,0 mm); mép trái
  // hở vách ngăn 0,5 mm (X≥149), mép phải X=192 hở vách phải 0,5 mm, hở trụ ray 2 mm.
  // KHUNG RAY (đã dời sau audit vòng 3): 2 trụ đứng Box(2,62,3) X=145,5..147,5 /
  // 194..196, Y 81..84, Z 56..118 — đặt NGOÀI ống Đoạn 1 (X 148..192, rộng 44 mm),
  // DƯỚI puli đồng bộ (đáy puli Z≥118,5 ở θ=−31°) và NGOÀI boss kẹp (X≤193,5 ở pickup):
  // trụ trái hở ống 0,5 mm, hở tường trạm trái 0,5 mm; trụ phải hở boss 0,5 mm, hở ống
  // 2 mm, hở puli 0,5 mm theo Z, hở tường trạm phải (đã dời +1,5 mm) 0,5 mm; đỉnh trụ
  // Z=118 vẫn giữ tấm mở (đáy 105) 13 mm. Tấm có độ rơ ngang 1,5 mm trái + 2 mm
  // phải (trụ không ôm sát mép tấm do ống/puli/boss chiếm chỗ) — vẫn chặn bóng Ø40
  // (khe lớn nhất 6,5 mm). Hai trụ đứng trên sàn qua 2 CHÂN BẮT Box(4,5,3,8) Z 56..59
  // (trái X 145,5..150, phải X 192..196,5; chân né băng dưới C05 ở X 150..190, Z 57..60
  // — thanh ngang dưới cũ X 146..194 đã BỎ vì cắt băng dưới 3 mm; thanh ngang trên
  // Z 142..147 đã BỎ vì bị ống tay quét xuyên tới ~5 mm ở pickup/R1/FIRE). Hai trụ
  // là công-xôn 62 mm chỉ giằng ở chân — kiểm độ cứng ở bench T2 (cân nhắc trụ dày 4 mm).
  // Cam lệch tâm Ø45 (r=22,5, dày 3), trục S4 dọc X tại spec (140, 66, 121) — BÊN TRÁI
  // tấm (hở mép trái tấm 7,5 mm theo X; đĩa cam Y 43,5..88,5 hở nắp Mica Làn 1 1,5 mm);
  // tấm (hở mép trái tấm 7,5 mm); đĩa cam đặt lệch tâm +22,5 mm theo local Y trong
  // group cam để quay 180° tạo hành trình 45 mm.
  // CẢNH BÁO (xem BUILD_NOTES §13): cam ở TRÁI tấm nên KHÔNG tì trực tiếp lên mép tấm
  // được (cần tay đòn follower ngang từ cam qua tấm); đáy cam quét Z 76..121, không tì
  // trực tiếp được lên mép tấm (Z=100 khi đóng → 145 khi mở) — tiếp xúc trực tiếp chỉ
  // khớp nếu trục ở Z≈145. Chi tiết truyền động cam→tấm CHƯA CHỐT, phải quyết ở bench
  // T2 (tay đòn follower hoặc dời trục). Dự phòng thanh răng–pinion (module 1,0, 30 răng,
  // S4 quay 172°) CHỈ khi cam không qua bench — không làm song song; lưu ý pinion tại
  // trục cũ (196, 85, 121) cũng va puli nên nếu dùng dự phòng thì đặt ở trục trái mới.
  // N-P2-13 là BÁO GIẢ: tham số toWorld dưới đây theo (worldX, worldY, worldZ) =
  // spec (X, Z, Y) — toWorldY nhận spec Z, toWorldZ nhận spec Y (xem đầu file) — KHÔNG hoán vị.
  const gatePanel = new THREE.Group();
  gatePanel.position.set(toWorldX(169.5), toWorldY(80), toWorldZ(82.5));
  // Hộp chính X 149..186, Z 60..88 (local x −2, y −6).
  const gateSlab = new THREE.Mesh(new THREE.BoxGeometry(37, 28, 3), mats.petgOrange);
  gateSlab.position.set(-2, -6, 0);
  tagMeshMaterialMeta(gateSlab, 1.27, 0.45);
  gatePanel.add(gateSlab);
  // Dải dưới-phải X 186..192, Z 60..81 (local x +19,5, y −9,5) — notch trên-phải
  // X 186..192 × Z 81..100 để trống cho pin/boss + gá dưới pin ở pickup.
  const gateSlabR = new THREE.Mesh(new THREE.BoxGeometry(6, 21, 3), mats.petgOrange);
  gateSlabR.position.set(19.5, -9.5, 0);
  tagMeshMaterialMeta(gateSlabR, 1.27, 0.45);
  gatePanel.add(gateSlabR);
  c06.add(gatePanel);

  // Trụ ray trái X 145,5..147,5, Z 56..118 (ngoài ống Đoạn 1, hở ống 0,5 mm).
  const gateRailL = new THREE.Mesh(new THREE.BoxGeometry(2, 62, 3), mats.petgSlate);
  gateRailL.position.set(toWorldX(146.5), toWorldY(87), toWorldZ(82.5));
  tagMeshMaterialMeta(gateRailL, 1.27, 0.4);
  c06.add(gateRailL);

  // Trụ ray phải X 194..196, Z 56..118 (ngoài boss kẹp 0,5 mm, dưới puli 0,5 mm).
  const gateRailR = new THREE.Mesh(new THREE.BoxGeometry(2, 62, 3), mats.petgSlate);
  gateRailR.position.set(toWorldX(195), toWorldY(87), toWorldZ(82.5));
  tagMeshMaterialMeta(gateRailR, 1.27, 0.4);
  c06.add(gateRailR);

  // Chân bắt sàn trái X 145,5..150, Y 78..86, Z 56..59 (né băng dưới C05 X≥150).
  const gateFootL = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3, 8), mats.petgSlate);
  gateFootL.position.set(toWorldX(147.75), toWorldY(57.5), toWorldZ(82));
  tagMeshMaterialMeta(gateFootL, 1.27, 0.4);
  c06.add(gateFootL);

  // Chân bắt sàn phải X 192..196,5, Y 78..86, Z 56..59 (né băng dưới C05 X≤190).
  const gateFootR = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3, 8), mats.petgSlate);
  gateFootR.position.set(toWorldX(194.25), toWorldY(57.5), toWorldZ(82));
  tagMeshMaterialMeta(gateFootR, 1.27, 0.4);
  c06.add(gateFootR);

  const gatePivot = new THREE.Group();
  gatePivot.position.set(toWorldX(140), toWorldY(121), toWorldZ(66));
  const gateCam = new THREE.Mesh(
    new THREE.CylinderGeometry(22.5, 22.5, 3, 32),
    mats.petgOrange
  );
  gateCam.rotation.z = Math.PI / 2; // đĩa cam nằm trong mặt Y–Z, trục dọc X
  gateCam.position.set(0, 22.5, 0); // lệch tâm +22,5 mm theo local Y — quay 180° = hành trình 45 mm
  tagMeshMaterialMeta(gateCam, 1.27, 0.45);
  gatePivot.add(gateCam);
  c06.add(gatePivot);

  tagModule(c06, "c06_waiting_station");
  root.add(c06);
  moduleGroups.set("c06_waiting_station", c06);

  // =========================================================================
  // C07 — THÁP TRỤ SAU & ĐẾ NÂNG TAY (170, 235, 210) — TRONG Y≤256, KHE 58 MM (C07-1..3)
  // =========================================================================
  const c07 = new THREE.Group();

  // Dầm bắc cầu ngang phía trên nắp Mica & cua U (X 86..210 — hở 5 mm sau PCB C14 X≤81!, Y 216..256, Z 114.5..124.5)
  const portalBridge = new THREE.Mesh(new THREE.BoxGeometry(124, 10, 40), mats.formexWhite);
  portalBridge.position.set(toWorldX(148), toWorldY(119.5), toWorldZ(236));
  tagMeshMaterialMeta(portalBridge, 0.55);
  c07.add(portalBridge);

  // Hai chân đỡ cầu đứng trên tường sau C01-2 (Z 112.5..114.5) + chân trước phải xuống sàn (Z 56.5..114.5, Y 216..249)
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(10, 57.5, 32), mats.formexWhite);
  rightLeg.position.set(toWorldX(204), toWorldY(85.5), toWorldZ(232));
  tagMeshMaterialMeta(rightLeg, 0.55);
  c07.add(rightLeg);

  const leftFoot = new THREE.Mesh(new THREE.BoxGeometry(8, 2, 8), mats.formexEdge);
  leftFoot.position.set(toWorldX(90), toWorldY(113.5), toWorldZ(254));
  tagMeshMaterialMeta(leftFoot, 0.55);
  c07.add(leftFoot);

  const rightFoot = new THREE.Mesh(new THREE.BoxGeometry(14, 2, 8), mats.formexEdge);
  rightFoot.position.set(toWorldX(204), toWorldY(113.5), toWorldZ(254));
  tagMeshMaterialMeta(rightFoot, 0.55);
  c07.add(rightFoot);

  // C07-1: Hai trụ tháp trên (X 131..141 & X 199..209 -> khe ĐÚNG 58 mm!, Y 210..256 ≤ 260, Z 124.5..246)
  // Có lỗ ổ bi Ø16 thật tại (Y=235, Z=210) và lỗ trục pinion S2 Ø10 tại (Y=241, Z=172,98)!
  // LỆNH 03 (audit quét R1): pinion dời +6 mm về sau trên vòng tròn tâm pivot (cách tâm 37,5 mm:
  // ΔZ = -√(37,5²-6²) = -37,017 -> Z=172,983 ≈ 172,98) để servo tránh vách tay khi nghiêng sâu.
  const leftTowerGeo = createVerticalYZPlateWithHoles(131, 10, 210, 256, 124.5, 246, [
    { type: "circle", y: 235, z: 210, r: 8.0 },
  ]);
  const leftTower = new THREE.Mesh(leftTowerGeo, mats.formexWhite);
  tagMeshMaterialMeta(leftTower, 0.55);
  c07.add(leftTower);

  const rightTowerGeo = createVerticalYZPlateWithHoles(199, 10, 210, 256, 124.5, 246, [
    { type: "circle", y: 235, z: 210, r: 8.0 },
    { type: "circle", y: 241, z: 172.98, r: 5.0 }, // Lỗ trục pinion S2 (tâm cách pivot 37,5 mm, lệch sau 6 mm)!
  ]);
  const rightTower = new THREE.Mesh(rightTowerGeo, mats.formexWhite);
  tagMeshMaterialMeta(rightTower, 0.55);
  c07.add(rightTower);

  // C07-2: 2 vòng bi 606ZZ đặt trong 2 lỗ trụ (tâm đúng 170, 235, 210).
  // LỆNH 03 (audit): ổ bi mô hình dạng VÀNH (ngoài Ø15,2, lỗ Ø6,2 cho bán trục Ø6 + hở 0,1/bên)
  // — ổ thật có lỗ; mô hình đặc trước đây khiến audit báo giả trục xuyên ổ (c07<->c08).
  const bearingShape = new THREE.Shape();
  bearingShape.absarc(0, 0, 7.6, 0, Math.PI * 2, false);
  const bearingHole = new THREE.Path();
  bearingHole.absarc(0, 0, 3.1, 0, Math.PI * 2, true);
  bearingShape.holes.push(bearingHole);
  const bearingGeo = new THREE.ExtrudeGeometry(bearingShape, { depth: 8, bevelEnabled: false, curveSegments: 32 });
  bearingGeo.rotateY(Math.PI / 2); // Lỗ dọc X (dọc bán trục); extrude 0..8 -> X -4..+4 sau translate
  bearingGeo.translate(-4, 0, 0);
  for (const bx of [136, 204]) {
    const bearing = new THREE.Mesh(bearingGeo, mats.metalSteel);
    bearing.position.set(toWorldX(bx), toWorldY(210), toWorldZ(235));
    tagMeshMaterialMeta(bearing, 7.85, 0.7, 12);
    c07.add(bearing);
  }

  // C07-3: Thanh giằng chéo đặt bên TRÁI ngoài trụ trái (X 121..129, Z 126..206 — trên cao khỏi nắp Mica Z=113.5!)
  const brace = new THREE.Mesh(new THREE.BoxGeometry(8, 84, 14), mats.formexWhite);
  brace.position.set(toWorldX(125), toWorldY(166), toWorldZ(206));
  brace.rotation.x = 0.32;
  tagMeshMaterialMeta(brace, 0.55);
  c07.add(brace);

  tagModule(c07, "c07_rear_tower");
  root.add(c07);
  moduleGroups.set("c07_rear_tower", c07);

  // =========================================================================
  // C08 — KHỚP NGHIÊNG S2 + HỘP GIẢM TỐC 4:1 THẬT (Z12 -> Z48, m=1.25)
  // LỆNH 03 (N-P2-02, đính chính khẳng định cũ "Y≤255/Y≤258"): bích S2 tới Y=261, răng Z48 tới Y≈261,2,
  // chìa sau khung 260 ~1 mm — R01 vẫn ĐẠT vì giới hạn cất là 300 mm. Chỉ nắp hộp C08-3 là gọn trong Y≤258.
  // =========================================================================
  const c08 = new THREE.Group();

  // Hai bán trục đồng tâm Ø6 bên ngoài Đoạn 1 (X 131..147 và X 193..220) — để trống lòng ống cho Đoạn 2/3 trượt!
  const leftTrunnion = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 16, 16),
    mats.metalSteel
  );
  leftTrunnion.rotation.z = Math.PI / 2;
  leftTrunnion.position.set(toWorldX(139), toWorldY(210), toWorldZ(235));
  tagMeshMaterialMeta(leftTrunnion, 7.85);
  c08.add(leftTrunnion);

  const rightTrunnion = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 27, 16),
    mats.metalSteel
  );
  rightTrunnion.rotation.z = Math.PI / 2;
  rightTrunnion.position.set(toWorldX(206.5), toWorldY(210), toWorldZ(235));
  tagMeshMaterialMeta(rightTrunnion, 7.85);
  c08.add(rightTrunnion);

  // C08-4: Servo S2 (MG996R) + gá đặt THẤP phía sau trong khe trụ.
  // LỆNH 03 (N-P0-02): spline servo ĐỒNG TRỤC với trục pinion Z12: spline local (0,23,-10)
  // với rotation.z=-90° -> offset (+23,0,-10) -> spline tại (184,5, 172,98, 241) = đúng trục pinion.
  // DỜI TUYẾN S2 +6 mm VỀ SAU (Y) — PHÁT HIỆN audit Lệnh 03 (quét tư thế R1 -30,7° và giới hạn -35°):
  // nâng servo lên Z=172,5 để đồng trục đã đưa thân servo (40 mm, rộng hơn khe vách tay 39 mm)
  // vào đúng đường quét của mép dưới vách tay Đoạn 1 — ở Pickup -30° chỉ hở ~0,5 mm, tới R1 -30,7°
  // đã xuyên thật (c08<->c09), tới -35° xuyên cả bích (c08<->c10). Dời X KHÔNG sửa được (xuyên theo Y/Z).
  // Cách sửa: dời cả tuyến (servo + pinion + lỗ trụ + giá đỡ + trục nối) +6 mm theo Y, pinion chạy trên
  // vòng tròn tâm pivot (cách tâm 37,5 mm, Z=172,983) nên ăn khớp Z48 KHÔNG đổi, tỉ số vẫn 4:1.
  // Sau dời: thân x[141,5,181,5] y[231,271] z[162,98,182,98] — hở mép vách tay 1,46 mm ở -35° (tính tay);
  // bích servo Y tới 277 (R01 cất vẫn đạt, giới hạn 300). Thân thò sau mặt trụ (Y=256) 15 mm — như bích trước đây.
  const s2Servo = createMG996RMesh(mats);
  s2Servo.rotation.z = -Math.PI / 2; // Trục servo hướng +X qua lỗ trụ phải tới pinion Z12 tại (Y=241, Z=172,98)!
  s2Servo.position.set(toWorldX(161.5), toWorldY(172.98), toWorldZ(251));
  c08.add(s2Servo);

  // Gá đỡ dời theo servo (+6 Y, thu hẹp còn 36 mm để nằm gọn trong khe trụ 58 mm, X 141..199):
  // X[143,5,179,5] — hở trụ trái 2,5 mm; mặt trên Z=162,98 chạm đúng đáy thân servo.
  const s2Bracket = new THREE.Mesh(new THREE.BoxGeometry(36, 8, 36), mats.petgSlate);
  s2Bracket.position.set(toWorldX(161.5), toWorldY(158.98), toWorldZ(251));
  tagMeshMaterialMeta(s2Bracket, 1.27, 0.45);
  c08.add(s2Bracket);

  // Trục nối từ servo S2 tới pinion Z12 tại (Y=241, Z=172,98), xuyên gọn lỗ Ø10 trụ phải.
  // LỆNH 03 (N-P0-02): spline kết thúc X=187,5 (servo dời -12,5) -> trục dài 31 mm, tâm X=203,
  // nối spline tới lỗ pinion (X=210,5), vào trong pinion tới 218,5.
  const s2PinionShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(3, 3, 31, 14),
    mats.metalBrass
  );
  s2PinionShaft.rotation.z = Math.PI / 2;
  s2PinionShaft.position.set(toWorldX(203), toWorldY(172.98), toWorldZ(241));
  tagMeshMaterialMeta(s2PinionShaft, 8.5);
  c08.add(s2PinionShaft);

  // C08-2: Pinion S2 Z12 THẬT (m=1.25 -> pitchR = 7.5 mm, dày 8 mm) tại X=214.5, Y=241, Z=172,98
  // (cách tâm pivot 37,5 mm; cung răng Z48 -155°..-25° vẫn phủ hướng ăn khớp -80,8°).
  const s2PinionGeo = createSpurGearGeometry(12, 1.25, 8, 3.0);
  s2PinionGeo.rotateY(Math.PI / 2);
  const s2PinionMesh = new THREE.Mesh(s2PinionGeo, mats.petgOrange);
  s2PinionMesh.position.set(toWorldX(214.5), toWorldY(172.98), toWorldZ(241));
  tagMeshMaterialMeta(s2PinionMesh, 1.27, 0.8);
  c08.add(s2PinionMesh);

  // C08-1: Bánh răng bị động Z48 THẬT (m=1.25 -> pitchR = 30.0 mm, tâm cách 37.5 mm, tỉ số thực 48/12 = 4.0:1!)
  // Cung răng 140° hướng THẲNG XUỐNG về pinion (-90°: từ -160° tới -20°); mặt sau cắt bán kính 20 mm.
  // LỆNH 03 (N-P2-02): bích + răng Z48 tới Y≈261,2 (KHÔNG phải Y≤255 như ghi chú cũ) — chìa sau khung 260 ~1 mm, R01 vẫn đạt.
  const s2DrivenGeo = createSectorGearZ48Geometry(
    48,
    1.25,
    8,
    3.2,
    (-155 * Math.PI) / 180,
    (-25 * Math.PI) / 180,
    20.0
  );
  s2DrivenGeo.rotateY(Math.PI / 2);
  const s2DrivenGearMesh = new THREE.Mesh(s2DrivenGeo, mats.petgCobalt);
  s2DrivenGearMesh.position.set(toWorldX(214.5), toWorldY(210), toWorldZ(235));
  tagMeshMaterialMeta(s2DrivenGearMesh, 1.27, 0.6);
  c08.add(s2DrivenGearMesh);

  // C08-3: Nắp che hộp số Mica trong gọn trong X 220..224, Y 204..258 (≤ 260 mm!)
  const gearboxCover = new THREE.Mesh(new THREE.BoxGeometry(3.5, 80, 54), mats.micaClear);
  gearboxCover.position.set(toWorldX(222), toWorldY(198), toWorldZ(231));
  tagMeshMaterialMeta(gearboxCover, 1.19);
  c08.add(gearboxCover);

  tagModule(c08, "c08_tilt_gearbox_s2");
  root.add(c08);
  moduleGroups.set("c08_tilt_gearbox_s2", c08);

  // =========================================================================
  // CỤM TAY THÒ THỤT 3 ĐOẠN × 180 MM (C09, C10, C11) + KẸP S3 (C12) + CỜ (C13)
  // Khớp nghiêng tại (170, 235, 210); trong hệ cục bộ: -Z là phía trước, +Y là lên trên
  // =========================================================================
  const armPivotGroup = new THREE.Group();
  armPivotGroup.position.set(
    toWorldX(SPEC_C.armPivotX),
    toWorldY(SPEC_C.armPivotZ),
    toWorldZ(SPEC_C.armPivotY)
  );
  root.add(armPivotGroup);

  // --- C09: Tay Đoạn 1 (44×38, thành 2.5 -> lòng 39×33, dài 180 mm) + Rãnh trên + S1 tâm X=170 ---
  const armStage1Group = new THREE.Group();

  // C09-1: Ống hộp Đoạn 1 gồm 4 vách (mặt trên TÁCH 2 dải để mở rãnh 10 mm cho thanh răng C10-2!)
  const s1Len = SPEC_C.armSegmentLength; // 180 mm (z_local 0..-180)
  const s1Left = new THREE.Mesh(new THREE.BoxGeometry(2.5, 38, s1Len), mats.petgNavy);
  s1Left.position.set(-20.75, 0, -s1Len / 2);
  tagMeshMaterialMeta(s1Left, 1.27, 0.35);
  armStage1Group.add(s1Left);

  const s1Right = new THREE.Mesh(new THREE.BoxGeometry(2.5, 38, s1Len), mats.petgNavy);
  s1Right.position.set(20.75, 0, -s1Len / 2);
  tagMeshMaterialMeta(s1Right, 1.27, 0.35);
  armStage1Group.add(s1Right);

  const s1Bot = new THREE.Mesh(new THREE.BoxGeometry(39, 2.5, s1Len), mats.petgNavy);
  s1Bot.position.set(0, -17.75, -s1Len / 2);
  tagMeshMaterialMeta(s1Bot, 1.27, 0.35);
  armStage1Group.add(s1Bot);

  // Mặt trên tách trái/phải chừa rãnh rộng 10 mm (x -5..+5) dọc theo ống -> KHÔNG xuyên thanh răng!
  const s1TopLeft = new THREE.Mesh(new THREE.BoxGeometry(14.5, 2.5, s1Len), mats.petgNavy);
  s1TopLeft.position.set(-12.25, 17.75, -s1Len / 2);
  tagMeshMaterialMeta(s1TopLeft, 1.27, 0.35);
  armStage1Group.add(s1TopLeft);

  const s1TopRight = new THREE.Mesh(new THREE.BoxGeometry(14.5, 2.5, s1Len), mats.petgNavy);
  s1TopRight.position.set(12.25, 17.75, -s1Len / 2);
  tagMeshMaterialMeta(s1TopRight, 1.27, 0.35);
  armStage1Group.add(s1TopRight);

  // C09-4: Servo S1 (MG996R) — LỆNH 03 (N-P0-01): dời sang arm-local (23,34,-64) để spline ĐỒNG TRỤC
  // với pinion (0,34,-74): spline local (0,23,-10) với rotation.z=+90° -> offset (-23,0,-10).
  // KHÔNG dời pinion — giữ ăn khớp rack (đáy pitch pinion y=20,25 vs đỉnh rack y=20,2).
  // Thân servo x[3,43] chạm đúng mặt phẳng x=3 của pinion (chạm mặt, không xuyên thể tích — audit xác nhận);
  // thò 14 mm khỏi khe trụ 58 mm theo X nhưng không chạm trụ (hở dy ≥6,1 mm khi S2=+15°).
  const s1Servo = createMG996RMesh(mats);
  s1Servo.rotation.z = Math.PI / 2;
  s1Servo.position.set(23, 34, -64);
  armStage1Group.add(s1Servo);

  // C09-2: Pinion S1 r = 14 mm (m=1.25, Z22) ăn khớp qua rãnh trên 10 mm xuống thanh răng Đoạn 2
  const s1PinionGeo = createSpurGearGeometry(22, 1.25, 6, 3.0);
  s1PinionGeo.rotateY(Math.PI / 2);
  const s1Pinion = new THREE.Mesh(s1PinionGeo, mats.petgOrange);
  s1Pinion.position.set(0, 34, -74);
  tagMeshMaterialMeta(s1Pinion, 1.27, 0.7);
  armStage1Group.add(s1Pinion);

  // C09-3: 2 puli & cáp đồng bộ 2:1 đặt NGOÀI vách phải Đoạn 1 (x_local = +25 > +22 -> không xuyên vách!)
  for (const pz of [-18, -168]) {
    const cPulley = new THREE.Mesh(
      new THREE.CylinderGeometry(5, 5, 4, 16),
      mats.petgOrange
    );
    cPulley.rotation.z = Math.PI / 2;
    cPulley.position.set(25, 0, pz);
    tagMeshMaterialMeta(cPulley, 1.27, 0.5);
    armStage1Group.add(cPulley);
  }
  const syncCableTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.9, 0.9, 150, 8),
    mats.cableRope
  );
  syncCableTop.rotation.x = Math.PI / 2;
  syncCableTop.position.set(25, 5, -93);
  tagMeshMaterialMeta(syncCableTop, 1.5);
  armStage1Group.add(syncCableTop);

  const syncCableBot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.9, 0.9, 150, 8),
    mats.cableRope
  );
  syncCableBot.rotation.x = Math.PI / 2;
  syncCableBot.position.set(25, -5, -93);
  tagMeshMaterialMeta(syncCableBot, 1.5);
  armStage1Group.add(syncCableBot);

  tagModule(armStage1Group, "c09_arm_stage1");
  armPivotGroup.add(armStage1Group);
  moduleGroups.set("c09_arm_stage1", armStage1Group);

  // --- C10: Tay Đoạn 2 (38×32, thành 2.5 -> lòng 33×27, khe trượt ĐÚNG 0,50 mm/bên!) ---
  const armStage2Group = new THREE.Group();
  const s2OuterShape = new THREE.Shape();
  s2OuterShape.moveTo(-19, -16);
  s2OuterShape.lineTo(19, -16);
  s2OuterShape.lineTo(19, 16);
  s2OuterShape.lineTo(-19, 16);
  s2OuterShape.closePath();
  const s2InnerHole = new THREE.Path();
  s2InnerHole.moveTo(-16.5, -13.5);
  s2InnerHole.lineTo(-16.5, 13.5);
  s2InnerHole.lineTo(16.5, 13.5);
  s2InnerHole.lineTo(16.5, -13.5);
  s2InnerHole.closePath();
  s2OuterShape.holes.push(s2InnerHole);

  const s2TubeGeo = new THREE.ExtrudeGeometry(s2OuterShape, {
    depth: SPEC_C.armSegmentLength,
    bevelEnabled: false,
  });
  s2TubeGeo.translate(0, 0, -SPEC_C.armSegmentLength);
  const s2Tube = new THREE.Mesh(s2TubeGeo, mats.petgSlate);
  tagMeshMaterialMeta(s2Tube, 1.27, 0.35);
  armStage2Group.add(s2Tube);

  // C10-2: Thanh răng rộng 7 mm (x -3.5..+3.5) nằm GỌN TRONG rãnh 10 mm của Đoạn 1!
  const s2Rack = new THREE.Mesh(new THREE.BoxGeometry(7, 4.2, 160), mats.petgOrange);
  s2Rack.position.set(0, 18.1, -92);
  tagMeshMaterialMeta(s2Rack, 1.27, 0.6);
  armStage2Group.add(s2Rack);

  tagModule(armStage2Group, "c10_arm_stage2");
  armPivotGroup.add(armStage2Group);
  moduleGroups.set("c10_arm_stage2", armStage2Group);

  // --- C11: Tay Đoạn 3 PETG (32×26, thành 2.2 -> khe trượt 0,50 mm/bên!) + Cổ hạ 25 mm ---
  const armStage3Group = new THREE.Group();
  const s3OuterShape = new THREE.Shape();
  s3OuterShape.moveTo(-16, -13);
  s3OuterShape.lineTo(16, -13);
  s3OuterShape.lineTo(16, 13);
  s3OuterShape.lineTo(-16, 13);
  s3OuterShape.closePath();
  const s3InnerHole = new THREE.Path();
  s3InnerHole.moveTo(-13.8, -10.8);
  s3InnerHole.lineTo(-13.8, 10.8);
  s3InnerHole.lineTo(13.8, 10.8);
  s3InnerHole.lineTo(13.8, -10.8);
  s3InnerHole.closePath();
  s3OuterShape.holes.push(s3InnerHole);

  // LỆNH 04 (N-P0-05a) + LỆNH 05 (R1-a, N-P1-18): VÁT LÕM mặt dưới ống Đoạn 3 — ống chia 2 đoạn:
  // - Đoạn gần (tube-local z 0..−105): profile đủ 32×26 (y −13..13), lỗ trong y ±10,8.
  // - Đoạn xa (tube-local z −105..−180, 75 mm — bao trọn 3 điểm giao ở R1: con lăn Y=15,
  //   dầm trước Y 4..24, stFront Y 36,8..40,3): đáy nâng 7 mm (y −6..13, lỗ trong y −3,8..10,8,
  //   giữ thành đáy 2,2 mm). LỆNH 05 sâu vát 6→7 mm: con lăn còn sượt 0,35 mm ở Y≈3,7
  //   (đo mesh Lệnh 04 — số "đáy Z=69,5 / hở 1,5 mm" của Lệnh 04 SAI phương pháp: đáy thật
  //   tại Y=15 là Z=71,2, điểm sượt thật ở Y≈3,7; xem kiểm chứng Lệnh 04 §4.3). Vát 7 mm
  //   cho thêm 1 mm hở con lăn; stFront/dầm nay xử lý bằng R1-a (lùi xe + rãnh dầm nông 5 mm),
  //   KHÔNG cắt rãnh stFront — xem SPEC_C.r1ClearanceSlot.
  // LƯU Ý chế tạo: đoạn vát không còn tựa đáy vào thành trong Đoạn 2 (hở 6,5 mm) —
  // cần thêm miếng đệm/dẫn hướng trong hồ sơ (đội ý tưởng), xem BUILD_NOTES §11.
  const s3TubeGeoA = new THREE.ExtrudeGeometry(s3OuterShape, {
    depth: 105,
    bevelEnabled: false,
  });
  s3TubeGeoA.translate(0, 0, -105);
  const s3TubeA = new THREE.Mesh(s3TubeGeoA, mats.petgCobalt);
  tagMeshMaterialMeta(s3TubeA, 1.27, 0.35);
  armStage3Group.add(s3TubeA);

  const s3NotchOuterShape = new THREE.Shape();
  s3NotchOuterShape.moveTo(-16, -6);
  s3NotchOuterShape.lineTo(16, -6);
  s3NotchOuterShape.lineTo(16, 13);
  s3NotchOuterShape.lineTo(-16, 13);
  s3NotchOuterShape.closePath();
  const s3NotchInnerHole = new THREE.Path();
  s3NotchInnerHole.moveTo(-13.8, -3.8);
  s3NotchInnerHole.lineTo(-13.8, 10.8);
  s3NotchInnerHole.lineTo(13.8, 10.8);
  s3NotchInnerHole.lineTo(13.8, -3.8);
  s3NotchInnerHole.closePath();
  s3NotchOuterShape.holes.push(s3NotchInnerHole);

  const s3TubeGeoB = new THREE.ExtrudeGeometry(s3NotchOuterShape, {
    depth: SPEC_C.armSegmentLength - 105,
    bevelEnabled: false,
  });
  s3TubeGeoB.translate(0, 0, -SPEC_C.armSegmentLength);
  // Vật liệu hiển thị ĐÚNG PETG (mats.petgCobalt), KHÔNG dùng Formex (P2-07)!
  const s3Tube = new THREE.Mesh(s3TubeGeoB, mats.petgCobalt);
  tagMeshMaterialMeta(s3Tube, 1.27, 0.35);
  armStage3Group.add(s3Tube);

  // C11-2: Cổ tay hạ 25 mm đặt NGOÀI mặt đầu z = -180.5..-185.0 -> KHÔNG BAO GIỜ xuyên đáy Đoạn 1/2 khi cất!
  const dropNeck = new THREE.Mesh(new THREE.BoxGeometry(30, 38, 4.5), mats.petgCobalt);
  dropNeck.position.set(0, -11, -182.75);
  tagMeshMaterialMeta(dropNeck, 1.27, 0.5);
  armStage3Group.add(dropNeck);

  // C11-3: Tấm đệm cổ ống 15 mm — LỆNH 06 (N-P0-07): dời kẹp +15 mm khỏi cổ hạ C11-2
  // (bóng hở cổ hạ +7,0 mm theo hình học code; nghiên cứu §5 ghi +2,0 mm do ánh xạ cổ
  // khác — xem BUILD_NOTES §13). Tấm 32×26×15, lỗ rỗng giữa 20×14 cho cáp: 4 hộp khung
  // ở tube-local z −185..−200 (tâm z=−192,5): thanh trên/dưới 32×6×15 tại y=±10,
  // thanh bên 6×14×15 tại x=±13, y=0.
  const spacerTop = new THREE.Mesh(new THREE.BoxGeometry(32, 6, 15), mats.petgCobalt);
  spacerTop.position.set(0, 10, -192.5);
  tagMeshMaterialMeta(spacerTop, 1.27, 0.5);
  armStage3Group.add(spacerTop);
  const spacerBottom = new THREE.Mesh(new THREE.BoxGeometry(32, 6, 15), mats.petgCobalt);
  spacerBottom.position.set(0, -10, -192.5);
  tagMeshMaterialMeta(spacerBottom, 1.27, 0.5);
  armStage3Group.add(spacerBottom);
  const spacerSideL = new THREE.Mesh(new THREE.BoxGeometry(6, 14, 15), mats.petgCobalt);
  spacerSideL.position.set(-13, 0, -192.5);
  tagMeshMaterialMeta(spacerSideL, 1.27, 0.5);
  armStage3Group.add(spacerSideL);
  const spacerSideR = new THREE.Mesh(new THREE.BoxGeometry(6, 14, 15), mats.petgCobalt);
  spacerSideR.position.set(13, 0, -192.5);
  tagMeshMaterialMeta(spacerSideR, 1.27, 0.5);
  armStage3Group.add(spacerSideR);

  tagModule(armStage3Group, "c11_arm_stage3");
  armPivotGroup.add(armStage3Group);
  moduleGroups.set("c11_arm_stage3", armStage3Group);

  // --- C12: KẸP PHƯƠNG ÁN D — LỆNH 05 (N-P0-06 tàn dư; nghiên cứu Lệnh 05 Phiếu 1 §1.3/§1.6) ---
  // 1 hàm động cong (dog-leg) + 1 hàm cố định V-block. BỎ HẲN bánh răng đồng bộ + yoke cũ.
  // Tọa độ gripper-local, tâm bóng B=(0,0,-12), R=20; biên an toàn yêu cầu ≥1,5 mm (bề mặt ≥21,5).
  // LỰA CHỌN THANH 3 mm (tâm x=±23,0): thanh 5,2 mm (tâm 24,1, ngoài ±26,7) VA VÁCH TRẠM
  // ở tư thế gắp (vách phải X 192,5..196, Z 60..92 — thanh 5,2 lấn 4,2 mm; thanh 3 mm ngoài
  // ±24,5 vẫn lấn 2 mm nên KÈM nới khe trạm 44→50 mm, xem C06). Thanh 3 mm cho cùng biên
  // bóng +1,50 (mặt trong x=±21,5) như thanh 5,2. Hàm cố định giữ 3 mm đối xứng.
  // Má kẹp (miệng rãnh V) tại x=±19,85 (LỆNH 06 N-P1-23: +1,5 mm từ ±18,35), gờ ngang dưới xích đạo z=-20..-23; kẹp đóng 41,7 mm
  // (miệng má) vừa khe trạm 50 mm mới. Rãnh V 90° KHÔI PHỤC theo brief §C.3 (thay má phẳng):
  // 2 má cao su nghiêng ±45°/hàm, mặt trong cách tâm bóng 19,5 mm = CHỒNG LẤN ĐÀN HỒI 0,5 mm
  // (CHƯA ĐO — đo thật trên mẫu in thử, gate V-C4; chi tiết CỨNG phải ≥20,0, xem verify-l05).
  // Má cờ Ø10 DỜI LÊN y=+20..+25 (TRÊN đỉnh bóng y=+20): má cờ cũ (y ±8) nằm TRONG khối
  // bóng (xuyên 14,8 mm) — không thể gắp bóng khi má cờ còn ở đó. Cột cờ kẹp bằng rãnh V
  // riêng trên tay cờ (y +20..+25), mặt trong cách trục cờ 4,5 mm (chồng lấn 0,5 mm, CHƯA ĐO).
  const gripperGroup = new THREE.Group();
  // LỆNH 06: gốc kẹp ở −(L+15) — dời +15 mm theo đệm C11-3 (gripperSpacerMm).
  gripperGroup.position.set(0, -SPEC_C.gripperBallDropZ, -(SPEC_C.armStowedLength + SPEC_C.gripperSpacerMm));

  // Má cao su rãnh V bóng: hộp 2 mm (dày) × h × 14 mm, mặt trong cách tâm bóng 19,5 mm
  // (tâm hộp trên mặt trung gian 20,5 mm). Má cờ: hộp 2 × 5 × 14 mm, mặt trong cách trục 4,5 mm.
  // LỆNH 05 sửa: má dài theo local-z 4,5/4,0 mm cũ KHÔNG tới được điểm tiếp xúc (bóng: local-z
  // +8,68; cờ: local-z +5,25) nên chỉ chạm bóng/cột ở mép (đo độc lập /tmp/bot3-l05: bóng
  // 20,53 mm, hở 0,53 mm); má 14 mm mới chạm đúng mặt (bóng 19,5 mm, cờ 4,5 mm).
  const makeVPlate = (x: number, y: number, z: number, rotY: number, h: number): THREE.Mesh => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(2, h, 14), mats.rubberBlack);
    p.position.set(x, y, z);
    p.rotation.y = rotY;
    tagMeshMaterialMeta(p, 1.15);
    return p;
  };
  const makeFlagVPlate = (x: number, y: number, z: number, rotY: number): THREE.Mesh => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(2, 5, 14), mats.rubberBlack);
    p.position.set(x, y, z);
    p.rotation.y = rotY;
    tagMeshMaterialMeta(p, 1.15);
    return p;
  };

  // --- Hàm CỐ ĐỊNH (-X): V-block tĩnh (bu-lông vào cổ hạ C11-2 — chi tiết xưởng) ---
  const jawFixed = new THREE.Group();
  // Thân khối: x -24,5..-21,5 (3 mm), y -7..+7, z -24..+4 — mặt trong x=-21,5 cách tâm bóng 21,5 (+1,50).
  const fBody = new THREE.Mesh(new THREE.BoxGeometry(3, 14, 28), mats.petgSlate);
  fBody.position.set(-23, 0, -10);
  tagMeshMaterialMeta(fBody, 1.27, 0.5);
  jawFixed.add(fBody);
  // Má đứng (cheek) lên giá S3: x -24,5..-21,5, y -7..+26, z -17..-7.
  const fCheek = new THREE.Mesh(new THREE.BoxGeometry(3, 33, 10), mats.petgSlate);
  fCheek.position.set(-23, 9.5, -12);
  tagMeshMaterialMeta(fCheek, 1.27, 0.5);
  jawFixed.add(fCheek);
  // Gờ ngang dưới xích đạo: x -24,1..-19,85, y -7..+7, z -23..-20 (mặt trên z=-20 tiếp tuyến bóng 20,02).
  // LỆNH 06 (N-P1-23): mặt trong dời +1,5 mm theo X (18,35→19,85), gờ rộng còn 4,25 mm, biên +1,40 mm.
  const fLedge = new THREE.Mesh(new THREE.BoxGeometry(4.25, 14, 3), mats.petgSlate);
  fLedge.position.set(-21.975, 0, -21.5);
  tagMeshMaterialMeta(fLedge, 1.27, 0.5);
  jawFixed.add(fLedge);

  // Rãnh V bóng 90° (cao su): mặt trong 19,5 mm (chồng lấn đàn hồi 0,5 mm, CHƯA ĐO — V-C4).
  jawFixed.add(makeVPlate(-18.51, 0, -1.52, Math.PI / 4, 14));
  jawFixed.add(makeVPlate(-18.51, 0, -22.48, (3 * Math.PI) / 4, 14));
  // Tay cờ trên đỉnh bóng: x -26,7..-5,2, y +20..+25, z -21,09..-11,09 (đáy y=+20 vừa chạm đỉnh bóng).
  // LỆNH 06 (N-P0-08): máng đỡ má V cờ dời −4,09 mm theo z (tâm z=−16,09) theo má V cờ,
  // để má cao su 14 mm không thò 6 mm khỏi máng.
  const fFlagArm = new THREE.Mesh(new THREE.BoxGeometry(21.5, 5, 10), mats.petgSlate);
  fFlagArm.position.set(-15.95, 22.5, -16.09);
  tagMeshMaterialMeta(fFlagArm, 1.27, 0.5);
  jawFixed.add(fFlagArm);
  // Rãnh V cờ Ø10 (cao su): mặt trong cách trục cờ 4,5 mm (chồng lấn 0,5 mm, CHƯA ĐO — V-C4).
  // LỆNH 06 (N-P0-08): 4 má V cờ dời −4,09 mm theo z (về tâm z=−16,09).
  jawFixed.add(makeFlagVPlate(-7.6, 22.5, -15.91, Math.PI / 4));
  jawFixed.add(makeFlagVPlate(-7.6, 22.5, -16.27, (3 * Math.PI) / 4));
  gripperGroup.add(jawFixed);

  // C12-4: Servo SG90 S3 DỜI +15 mm theo +X → (15, 40, -12) — LỆNH 06 (N-P0-08).
  // Vị trí Lệnh 05 (0,40,-12) dời −7 mm theo z để hở cổ hạ C11-2 (thân servo y 29..51
  // chồng cổ y −5..33 — xem đính chính N-P2-15 dưới). Giá S3: 2 tấm ngang y 26..29
  // (hở 1 mm trên tay cờ y≤25) + dải sau; servo đặt trên giá.
  // N-P2-15 ĐÍNH CHÍNH (LỆNH 06): va chạm S3 cũ KHÔNG phải "thân chồng 4×4,5×12 mm" —
  // đó là xuyên KIỂU CẠNH–MẶT: bích + thân servo cắt qua mép cổ hạ, edgePenDepth
  // 12,00/12,13 mm (đo audit Lệnh 05). Số "4×4,5×12" trong comment cũ là SAI — bỏ.
  // CẢNH BÁO (LỆNH 06): sau dời +15X, tấm giá phải S3 (X 21..41,7) không còn chồng lên
  // thành ống Đoạn 3 (X ±16) — kiểm lại mép vít ≥3 mm / cách bắt vít ở bench/CAD review.
  const s3Servo = createSG90Mesh(mats);
  s3Servo.rotation.x = Math.PI / 2;
  s3Servo.position.set(15, 40, -12);
  gripperGroup.add(s3Servo);
  const s3PlateL = new THREE.Mesh(new THREE.BoxGeometry(20.7, 3, 22), mats.petgSlate);
  s3PlateL.position.set(-1.35, 27.5, -12);
  tagMeshMaterialMeta(s3PlateL, 1.27, 0.5);
  gripperGroup.add(s3PlateL);
  const s3PlateR = new THREE.Mesh(new THREE.BoxGeometry(20.7, 3, 22), mats.petgSlate);
  s3PlateR.position.set(31.35, 27.5, -12);
  tagMeshMaterialMeta(s3PlateR, 1.27, 0.5);
  gripperGroup.add(s3PlateR);
  const s3PlateBack = new THREE.Mesh(new THREE.BoxGeometry(12, 3, 7), mats.petgSlate);
  s3PlateBack.position.set(15, 27.5, -19.5);
  tagMeshMaterialMeta(s3PlateBack, 1.27, 0.5);
  gripperGroup.add(s3PlateBack);

  // --- Hàm ĐỘNG (+X): 1 ngón cong dog-leg duy nhất, trục pin Ø4 tại (20, 0, +10) ---
  // Gốc nhóm ĐẶT TẠI TRỤC PIN — xoay hàm = rotation.y của nhóm (mở: -0,48 rad, xem CadViewport).
  // Đo lại độc lập (Phiếu 1 §1.3, thanh 3 mm): pin Ø4 → bề mặt 27,73 (+7,73); chéo trục→thanh
  // 23,48 (+3,48 — LỆNH 06 N-P1-24: số cũ "23,98 (+3,98)" là SAI); thanh dọc 21,50 (+1,50);
  // gờ ngang tiếp tuyến 20,02; góc dưới gờ 21,39.
  const buildMovingFinger = (): THREE.Group => {
    const fg = new THREE.Group();
    fg.position.set(20, 0, 10);

    // Ống lót trục (boss) r=3,5 quanh pin Ø4 (thép, đặt tĩnh ở gripperGroup — xem dưới).
    // r=3,5 (thành 1,5 mm) + cao 20 (y −1..19): đủ hở 1,0 mm với tấm đứng giá pin luồn
    // dưới đáy boss (z≤5,5) và hở ~0,9 mm với tay cổng S4 đóng ở tư thế gắp (đo M5 — boss
    // r=4/h=27 cũ chạm tường làn 0,04 mm, chạm tay cổng 0,01 mm và xuyên tấm đứng 1,5 mm).
    const bossGeo = new THREE.CylinderGeometry(3.5, 3.5, 20, 18);
    const boss = new THREE.Mesh(bossGeo, mats.petgOrange);
    boss.position.set(0, 9, 0);
    tagMeshMaterialMeta(boss, 1.27, 0.6);
    fg.add(boss);

    // Chéo trục→thanh: từ pin (0,0,0) tới đỉnh thanh (3,0,-10), dày 3 mm.
    // LỆCH −1 mm theo x so với đường pin→thanh: góc xoay −16,7° làm góc chéo vươn tới
    // x=24,59 (khe trạm chỉ hở 0,41 mm < ngưỡng audit 0,45 mm); dời về x=0,5 → góc xa
    // nhất 23,59, hở 1,41 mm — vẫn chồng lên boss (x −4..+4) và thanh dọc (1,5..4,5).
    // LỆCH +0,9 mm theo y (lên trên): góc DƯỚI của chéo là điểm chạm tay cổng S4 đóng xa
    // nhất ở tư thế gắp — dời xuống 0,6 mm làm tệ hơn (0,25→0,06 mm, đo M5 run11) nên
    // dời lên 0,9 mm so với bản gốc (hở ~0,6 mm); biên với bóng còn >3 mm (đo M1).
    const diag = new THREE.Mesh(new THREE.BoxGeometry(3, 14, 11.5), mats.petgOrange);
    diag.position.set(0.5, 0.9, -5);
    diag.rotation.y = Math.atan2(3, -10);
    tagMeshMaterialMeta(diag, 1.27, 0.5);
    fg.add(diag);

    // Thanh dọc 3 mm: tâm x=23,0 (rel 3,0), y -7..+24, z -20..0 — mặt trong 21,50 (+1,50).
    const bar = new THREE.Mesh(new THREE.BoxGeometry(3, 31, 20), mats.petgOrange);
    bar.position.set(3, 8.5, -20);
    tagMeshMaterialMeta(bar, 1.27, 0.5);
    fg.add(bar);

    // Gờ ngang dưới xích đạo: x 19,85..24,1, y -7..+7, z -23..-20 (rel x -0,15..4,1, z -33..-30).
    // LỆNH 06 (N-P1-23): mặt trong dời +1,5 mm theo X (18,35→19,85), gờ rộng còn 4,25 mm.
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(4.25, 14, 3), mats.petgOrange);
    ledge.position.set(1.975, 0, -31.5);
    tagMeshMaterialMeta(ledge, 1.27, 0.5);
    fg.add(ledge);
    // Rãnh V bóng 90° (cao su): mặt trong 19,5 mm (chồng lấn đàn hồi 0,5 mm, CHƯA ĐO — V-C4).
    // Tâm má dời +3 mm theo local-z (rel x 0,63→−1,49) như hàm cố định — điểm tiếp xúc
    // local-z +8,68 nằm gọn trong mặt má dài 14 mm.
    fg.add(makeVPlate(-1.49, 0, -11.52, -Math.PI / 4, 14));
    fg.add(makeVPlate(-1.49, 0, -32.48, (-3 * Math.PI) / 4, 14));
    // Tay cờ trên đỉnh bóng: x 5,2..26,7, y +20..+25, z -21,09..-11,09.
    // LỆNH 06 (N-P0-08): máng đỡ má V cờ dời −4,09 mm theo z (tâm z=−26,09 fg-local = −16,09 gripper-local).
    const flagArm = new THREE.Mesh(new THREE.BoxGeometry(21.5, 5, 10), mats.petgOrange);
    flagArm.position.set(-4, 22.5, -26.09);
    tagMeshMaterialMeta(flagArm, 1.27, 0.5);
    fg.add(flagArm);
    // Rãnh V cờ Ø10 (cao su): mặt trong cách trục cờ 4,5 mm (chồng lấn 0,5 mm, CHƯA ĐO — V-C4).
    // LỆNH 06 (N-P0-08): 4 má V cờ dời −4,09 mm theo z (về tâm z=−26,09 fg-local).
    fg.add(makeFlagVPlate(-12.4, 22.5, -25.91, -Math.PI / 4));
    fg.add(makeFlagVPlate(-12.4, 22.5, -26.27, (-3 * Math.PI) / 4));
    // Đuôi ngón (vây trên ống): x 17,5..20,5, y +14..+20, z 11..19 — tay đòn S3 móc vào đây.
    // Đặt TRÊN ống Đoạn 3 (y≥14 > 13) để khi mở, đuôi quét ngoài ống, không xuyên thành ống.
    const tail = new THREE.Mesh(new THREE.BoxGeometry(3, 6, 8), mats.petgOrange);
    tail.position.set(-1, 17, 5);
    tagMeshMaterialMeta(tail, 1.27, 0.5);
    fg.add(tail);

    return fg;
  };

  // Pin thép Ø4 (trục hàm động) — đặt TĨNH ở gripperGroup; boss ngón quay quanh pin.
  // Cao 24 (y −3..21): rút ngắn 4 mm ở đầu dưới so với bản 28 — đầu dưới là điểm chạm
  // tay cổng S4 đóng xa nhất ở tư thế gắp (đo M5: pin cũ chạm 0,06 mm; nay hở ~0,9 mm).
  const jawPinGeo = new THREE.CylinderGeometry(2, 2, 24, 14);
  const jawPin = new THREE.Mesh(jawPinGeo, mats.metalSteel);
  jawPin.position.set(20, 9, 10);
  tagMeshMaterialMeta(jawPin, 7.8);
  gripperGroup.add(jawPin);

  // Giá đỡ pin (cố định, đi ngoài hình cầu + ngoài thành ống khi mở):
  // tấm đứng LUỒN DƯỚI boss (z 2..5,5 — đáy boss z=6,5, hở 1,0 mm) thay vì đứng cạnh boss
  // như bản đầu (x 22,5..24, z 7..13 xuyên boss r=4 tới 1,5 mm và chạm tường làn 0,00 mm
  // ở tư thế gắp — đo M5); tấm trên/dưới kéo dài xuống z=4 để nối với tấm đứng.
  // Tấm đứng x 21,5..23, y -6..+21, z 2..5,5 + tấm trên/dưới ôm 2 đầu pin (y 21..26 / -6..-3).
  // Tấm dưới hẹp x 17..22 (mép ngoài spec X=192, hở 0,5 mm với tường làn X≥192,5 — đo M5).
  // Tấm đứng + tấm dưới dời lên 4 mm theo pin/boss rút ngắn (đầu dưới cũ y=−10/−7 chạm
  // tay cổng S4 đóng 0,02–0,07 mm ở tư thế gắp).
  const pinBracketV = new THREE.Mesh(new THREE.BoxGeometry(1.5, 27, 3.5), mats.petgSlate);
  pinBracketV.position.set(22.25, 7.5, 3.75);
  tagMeshMaterialMeta(pinBracketV, 1.27, 0.5);
  gripperGroup.add(pinBracketV);
  const pinBracketT = new THREE.Mesh(new THREE.BoxGeometry(7, 5, 9), mats.petgSlate);
  pinBracketT.position.set(20.5, 23.5, 8.5);
  tagMeshMaterialMeta(pinBracketT, 1.27, 0.5);
  gripperGroup.add(pinBracketT);
  const pinBracketB = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 7), mats.petgSlate);
  pinBracketB.position.set(19.5, -5.5, 7.5);
  tagMeshMaterialMeta(pinBracketB, 1.27, 0.5);
  gripperGroup.add(pinBracketB);
  // Thanh nối giá pin → giá S3: x 23..27, y 25..26, z -2..13 (trên tay cờ y≤25, hở 1 mm).
  const pinTopBar = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 15), mats.petgSlate);
  pinTopBar.position.set(25, 25.5, 5.5);
  tagMeshMaterialMeta(pinTopBar, 1.27, 0.5);
  gripperGroup.add(pinTopBar);

  // Tay đòn S3 → đuôi ngón (thanh nối ngắn, đi ngoài hình cầu; vị trí lúc ĐÓNG — khi mở
  // đuôi xoay ~3,6 mm nên đầu tay đòn lệch tương ứng, xem ghi chú mô hình ở BUILD_NOTES §12).
  // LỆNH 06 (N-P0-08): từ trục S3 (15,45,1) tới đầu đuôi (19,17,18): dài đúng 33,0 mm,
  // khoảng cách nhỏ nhất tới tâm bóng ~32,9 mm.
  const linkDir = new THREE.Vector3(4, -28, 17);
  const linkLen = linkDir.length();
  const linkGeo = new THREE.CylinderGeometry(1.5, 1.5, linkLen, 10);
  const s3Link = new THREE.Mesh(linkGeo, mats.metalSteel);
  s3Link.position.set(17, 31, 9.5);
  s3Link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), linkDir.normalize());
  tagMeshMaterialMeta(s3Link, 7.8);
  gripperGroup.add(s3Link);

  const jawMoving = buildMovingFinger();
  gripperGroup.add(jawMoving);

  // Quả bóng minh họa đang được kẹp (hiện khi gắp)
  // LỆNH 03 (N-P1-03): đặt ĐÚNG điểm kẹp spec — gripper-local (0,0,-12) = arm-local (0,-25,-(L+27)).
  // LỆNH 06: d=12→27 theo đệm C11-3; vị trí gripper-local KHÔNG đổi (tự dịch theo gripper).
  const gripperBallMesh = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 20),
    mats.ballGreen
  );
  gripperBallMesh.position.set(0, 0, -12);
  gripperBallMesh.visible = false;
  gripperGroup.add(gripperBallMesh);

  tagModule(gripperGroup, "c12_gripper_s3");
  armPivotGroup.add(gripperGroup);
  moduleGroups.set("c12_gripper_s3", gripperGroup);

  // --- C13: CỘT CỜ THI ĐẤU (Ø10×140, ĐẾ Ø30, LÁ CỜ QUAY VÀO TRONG X≤170) ---
  const buildFlagVisual = (): THREE.Group => {
    const fg = new THREE.Group();
    // Gốc fg tại điểm kẹp cột (cách đáy đế cờ 85 mm -> khi cất đáy đế Z=100, đỉnh cờ Z=252; khi cắm cờ đáy đế Z=180 thả rơi vào lỗ Z=160!)
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(4.9, 4.9, 140, 20),
      mats.flagPole
    );
    pole.position.y = -15; // từ y = -85 (đáy) tới y = +55 (đỉnh cột)
    tagMeshMaterialMeta(pole, 1.1, 1.0, 25);
    fg.add(pole);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(15, 15, 12, 24),
      mats.petgCobalt
    );
    base.position.y = -79; // đáy đế tại y = -85 mm
    tagMeshMaterialMeta(base, 1.27, 0.8, 35);
    fg.add(base);

    // Lá cờ quay về -X (VÀO TRONG KHUNG, X 110..170 ≤ 240 — sửa lỗi P2-15!)
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(58, 38, 1.5), mats.flagCloth);
    cloth.position.set(-34, 34, 0);
    tagMeshMaterialMeta(cloth, 0.4, 1.0, 5);
    fg.add(cloth);

    return fg;
  };

  const flagGroup = buildFlagVisual();
  // Rãnh V nhỏ đặt nghiêng −10.3° để ở tư thế cắm cờ S2=+10.3°, cột cờ ĐỨNG THẲNG ĐỨNG rơi thẳng vào lỗ Ø45 (Y=-205.3 mm)!
  flagGroup.position.set(
    0,
    -SPEC_C.gripperBallDropZ,
    -(SPEC_C.armStowedLength + SPEC_C.gripperPoleCenterAheadMm)
  );
  flagGroup.rotation.x = (-10.3 * Math.PI) / 180;
  tagModule(flagGroup, "c13_flag_assembly");
  armPivotGroup.add(flagGroup);
  moduleGroups.set("c13_flag_assembly", flagGroup);

  // Bản sao cờ dùng riêng cho chuyển động RƠI TRỌNG LỰC VÀO LỖ NÚI (khi S3 mở nhả cờ!)
  // Đặt sẵn đúng tâm lỗ CAD (X=170, Y=-204,5 — CHỜ ĐO V-29): gốc fg = điểm kẹp, cách đáy đế 85 mm;
  // đế Ø30 ngồi trong lỗ Ø45 sâu 45 mm THEO LUẬT (miệng Z=160, đáy lỗ Z=115) -> gốc fg ở Z = 115 + 85 = 200.
  // CadViewport chạy chuyển động rơi cờ (LỆNH 03, P2-11; LỆNH 05: sâu lỗ 30→45 mm): từ điểm kẹp (gốc Z=264,6) xuống vị trí planted
  // (gốc Z=200) — tổng 64,6 mm (19,6 mm trên miệng lỗ Z=160 + 45 mm trong lỗ sâu 45 mm), có nội suy theo thời gian.
  const fallingFlagGroup = buildFlagVisual();
  fallingFlagGroup.position.set(
    toWorldX(SPEC_C.armPivotX),
    toWorldY(200),
    toWorldZ(SPEC_C.flagHoleCadNominalY)
  );
  fallingFlagGroup.visible = false;
  root.add(fallingFlagGroup);

  // =========================================================================
  // C14 — MẠCH THINGBOT, PIN 2S 18650 & KHAY RÃNH TRƯỢT 30 MM THẬT (C14-1..3)
  // =========================================================================
  const c14 = new THREE.Group();

  // C14-2: Pin 2 cell 18650 đặt THẤP trên sàn (X 18..68, Y 170..242, Z 57..79 -> CoG Z thấp!)
  const batBox = new THREE.Mesh(new THREE.BoxGeometry(44, 21, 72), mats.servoBlack);
  batBox.position.set(toWorldX(44), toWorldY(67.5), toWorldZ(206));
  tagMeshMaterialMeta(batBox, 1.2, 0.4, 14);
  c14.add(batBox);

  for (const bx of [33, 55]) {
    const cell = new THREE.Mesh(
      new THREE.CylinderGeometry(9, 9, 65, 20),
      mats.batteryBlue
    );
    cell.rotation.x = Math.PI / 2;
    cell.position.set(toWorldX(bx), toWorldY(68), toWorldZ(206));
    tagMeshMaterialMeta(cell, 2.8, 1.0, 47);
    c14.add(cell);
  }

  // 4 trụ đỡ nâng khay mạch từ sàn Z=56.5 lên Z=104 (nằm ngoài hộp pin & sau chụp cảm biến!)
  for (const [sx, sy] of [
    [16, 162],
    [76, 162],
    [16, 245],
    [76, 245],
  ] as const) {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(3, 3, 47.5, 12),
      mats.metalBrass
    );
    pillar.position.set(toWorldX(sx), toWorldY(80.25), toWorldZ(sy));
    tagMeshMaterialMeta(pillar, 8.5);
    c14.add(pillar);
  }

  // C14-1: Khay Mica 5 mm (73×108 mm: X 12..85, Y 140..248, Z 104..109) — CẮT XUYÊN 4 RÃNH TRƯỢT 30×3.4 MM THẬT!
  // Mép phải X=85 cách nắp Mica C05 (X=94) đúng 9 mm và cách cầu C07 (X=86) 1 mm!
  const trayGeo = createHorizontalPlateWithHoles(12, 85, 140, 248, 104, 5, [
    { type: "slotY", x: 25, yCenter: 164, length: 30, width: 3.4 },
    { type: "slotY", x: 72, yCenter: 164, length: 30, width: 3.4 },
    { type: "slotY", x: 25, yCenter: 226, length: 30, width: 3.4 },
    { type: "slotY", x: 72, yCenter: 226, length: 30, width: 3.4 },
  ]);
  const trayMesh = new THREE.Mesh(trayGeo, mats.micaClear);
  tagMeshMaterialMeta(trayMesh, 1.19);
  c14.add(trayMesh);

  // 4 trụ đồng trượt M3×10 trên 4 rãnh 30 mm
  for (const [sx, sy] of [
    [25, 164],
    [72, 164],
    [25, 226],
    [72, 226],
  ] as const) {
    const standoff = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 2.5, 10, 12),
      mats.metalBrass
    );
    standoff.position.set(toWorldX(sx), toWorldY(114), toWorldZ(sy));
    tagMeshMaterialMeta(standoff, 8.5);
    c14.add(standoff);
  }

  // Mạch ThingBot Core + Shield đặt trên 4 trụ trượt (Z 119..135, X 18..80 -> hở 6 mm khỏi cầu C07 X=86!)
  const pcbMesh = new THREE.Mesh(new THREE.BoxGeometry(62, 16, 78), mats.pcbBoard);
  pcbMesh.position.set(toWorldX(49), toWorldY(127), toWorldZ(195));
  tagMeshMaterialMeta(pcbMesh, 1.8, 0.6, 52);
  c14.add(pcbMesh);

  // C14-3: Còi báo màu Buzzer gắn trên khay mạch
  const buzzer = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 6, 9, 16),
    mats.servoBlack
  );
  buzzer.position.set(toWorldX(22), toWorldY(114), toWorldZ(148));
  tagMeshMaterialMeta(buzzer, 1.5, 1.0, 5);
  c14.add(buzzer);

  tagModule(c14, "c14_electronics");
  root.add(c14);
  moduleGroups.set("c14_electronics", c14);

  // =========================================================================
  // BÓNG MÔ PHỎNG VẬT LÝ (10 quả: 5 cam + 5 xanh để chạy chuỗi hút -> băng -> trạm -> tay -> thả!)
  // =========================================================================
  const simBalls: SimBallVisual[] = [];
  const ballColors: Array<"orange" | "green"> = [
    "green",
    "orange",
    "green",
    "orange",
    "green",
    "orange",
    "orange",
    "orange",
  ];
  for (let i = 0; i < ballColors.length; i++) {
    const col = ballColors[i];
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(20, 22, 18),
      col === "orange" ? mats.ballOrange : mats.ballGreen
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    // Khởi tạo hàng đợi chừa ≥ 1 khoảng trống ở cua U (P2-04!):
    // Đặt 3 quả đầu trên Làn 2 (s=190, 240, 290) và 1 quả tại Làn 1 (s=35), cua U (s=80..158.5) TRỐNG!
    let initProgress = -1; // -1 = chưa lên băng (đang nằm trên sàn trước khe hút)
    if (i < 4) {
      const initS = [290, 240, 190, 35][i];
      initProgress = initS / RACETRACK_TOTAL_BELT_MM;
      sampleBallTrackWorld(initS, mesh.position);
    } else {
      // Các quả còn lại nằm trên sàn trước khe hút (đống bóng trên sân).
      // LỆNH 03 (F): đống đặt ở sàn trống bên trái núi (X<40, ngoài bậc núi) — vị trí cũ
      // (X 90..166, Y -55..-99) CHÌM TRONG bậc núi R2 (Y -103..-55, Z 0..80). Cùng 8 điểm
      // PILE_SPOTS với CadViewport.resetSim để cảnh tĩnh và mô phỏng khớp nhau.
      const pileSpots: Array<[number, number]> = [
        [-95, -35], [-50, -35], [-5, -35],
        [-95, -80], [-50, -80], [-5, -80],
        [-95, -125], [-50, -125],
      ];
      const [px, py] = pileSpots[i];
      mesh.position.set(toWorldX(px), toWorldY(20), toWorldZ(py));
    }
    root.add(mesh);
    simBalls.push({ id: i, mesh, color: col, progress: initProgress });
  }

  // =========================================================================
  // MÔ HÌNH SÂN FANROC CAD THẬT (ĐÁY RÃNH R1=5, R2=80, R3=110; LỖ CỜ Y=-204.5, Z=160, SÂU 30 MM)
  // =========================================================================
  const arenaGroup = new THREE.Group();
  arenaGroup.name = "FANROC_Arena_CAD";

  const mountainMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.78,
    metalness: 0.08,
  });
  const slotMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    roughness: 0.55,
    metalness: 0.05,
  });

  // Bậc R1 (đáy rãnh CAD Z=5 mm, gờ cao 10 mm -> Z=15)
  const stepR1 = new THREE.Mesh(new THREE.BoxGeometry(260, 5, 55), mountainMat);
  stepR1.position.set(toWorldX(170), toWorldY(2.5), toWorldZ(-27.5));
  arenaGroup.add(stepR1);
  const lipR1 = new THREE.Mesh(new THREE.BoxGeometry(260, 10, 6), slotMat);
  lipR1.position.set(toWorldX(170), toWorldY(10), toWorldZ(-3));
  arenaGroup.add(lipR1);

  // Bậc R2 (đáy rãnh CAD Z=80 mm, gờ cao 15 mm)
  const stepR2 = new THREE.Mesh(new THREE.BoxGeometry(260, 80, 48), mountainMat);
  stepR2.position.set(toWorldX(170), toWorldY(40), toWorldZ(-79));
  arenaGroup.add(stepR2);
  // LỆNH 03 (N-P1-03): gờ dời +2 mm (Y=-58 -> -56) — vị trí cũ lấn bóng Ø40 tại tâm rãnh (-79,100)
  // 1,3 mm (khoảng cách góc gờ-tâm 18,7 mm < 20 mm); vị trí mới hở 0,6 mm (20,6 mm). Gờ thò 2 mm
  // khỏi mặt trước bậc — là gờ chắn gắn ngoài, chờ đối chiếu sân thật.
  const lipR2 = new THREE.Mesh(new THREE.BoxGeometry(260, 15, 6), slotMat);
  lipR2.position.set(toWorldX(170), toWorldY(87.5), toWorldZ(-56));
  arenaGroup.add(lipR2);

  // Bậc R3 (đáy rãnh CAD Z=110 mm, gờ cao 15 mm)
  const stepR3 = new THREE.Mesh(new THREE.BoxGeometry(260, 110, 45), mountainMat);
  stepR3.position.set(toWorldX(170), toWorldY(55), toWorldZ(-125.5));
  arenaGroup.add(stepR3);
  // LỆNH 03 (N-P1-03): gờ dời +3,5 mm (Y=-106 -> -102,5) — vị trí cũ lấn bóng Ø40 tại tâm rãnh
  // (-125,5,130) ~2,8 mm (góc gờ-tâm 17,2 mm < 20 mm); vị trí mới hở 0,6 mm (20,6 mm).
  const lipR3 = new THREE.Mesh(new THREE.BoxGeometry(260, 15, 6), slotMat);
  lipR3.position.set(toWorldX(170), toWorldY(117.5), toWorldZ(-102.5));
  arenaGroup.add(lipR3);

  // Bệ đỉnh núi Z=160 mm CÓ LỖ CỜ Ø45 THẬT sâu 45 mm THEO LUẬT tại Y=-204.5 mm (CHỜ ĐO V-29!)
  const summitShape = new THREE.Shape();
  summitShape.moveTo(-130, -45);
  summitShape.lineTo(130, -45);
  summitShape.lineTo(130, 56);
  summitShape.lineTo(-130, 56);
  summitShape.closePath();
  const holePath = new THREE.Path();
  holePath.absarc(0, 0, 22.5, 0, Math.PI * 2, true); // Ø45 mm
  summitShape.holes.push(holePath);

  const summitUpperGeo = new THREE.ExtrudeGeometry(summitShape, {
    depth: 45, // sâu 45 mm THEO LUẬT (LỆNH 05 — CAD cũ 30 mm sai luật; đáy lỗ Z=115)
    bevelEnabled: false,
    curveSegments: 28,
  });
  summitUpperGeo.rotateX(-Math.PI / 2);
  summitUpperGeo.translate(toWorldX(170), toWorldY(115), toWorldZ(SPEC_C.flagHoleCadNominalY));
  const summitUpper = new THREE.Mesh(summitUpperGeo, mountainMat);
  arenaGroup.add(summitUpper);

  // Khối dưới đỉnh: Z 0..115 (thấp hơn đáy lỗ Z=115 để lỗ Ø45 thông suốt 45 mm — LỆNH 05).
  const summitLower = new THREE.Mesh(new THREE.BoxGeometry(260, 115, 101), mountainMat);
  summitLower.position.set(toWorldX(170), toWorldY(57.5), toWorldZ(SPEC_C.flagHoleCadNominalY - 5.5));
  arenaGroup.add(summitLower);

  // Vòng đánh dấu miệng lỗ cờ Ø45
  const holeRing = new THREE.Mesh(
    new THREE.RingGeometry(22.5, 27, 28),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  holeRing.rotation.x = -Math.PI / 2;
  holeRing.position.set(toWorldX(170), toWorldY(160.4), toWorldZ(SPEC_C.flagHoleCadNominalY));
  arenaGroup.add(holeRing);

  // Khu Chữa Cháy (bên trái mũi xe để thả bóng cam)
  const fireZoneMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
  });
  const fireZone = new THREE.Mesh(new THREE.PlaneGeometry(180, 140), fireZoneMat);
  fireZone.rotation.x = -Math.PI / 2;
  fireZone.position.set(toWorldX(-30), toWorldY(0.5), toWorldZ(-70));
  arenaGroup.add(fireZone);

  root.add(arenaGroup);

  // Bóng đã đặt xong để minh họa điểm (CadViewport bật/tắt visible theo pha mô phỏng; ban đầu ẩn).
  // Tâm bóng = đáy rãnh CAD + bán kính 20 mm: R1 (170, -27,5, Z=25), R2 (170, -79, Z=100), R3 (170, -125,5, Z=130);
  // 3 bóng cam trong Khu Chữa Cháy (ô 180×140 tâm X=-30, Y=-70).
  const makeScoredBall = (color: "orange" | "green", x: number, y: number, z: number) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(20, 22, 18),
      color === "orange" ? mats.ballOrange : mats.ballGreen
    );
    m.position.set(toWorldX(x), toWorldY(z), toWorldZ(y));
    m.visible = false;
    m.castShadow = true;
    root.add(m);
    return m;
  };
  const scoredBalls = {
    r1: makeScoredBall("green", 170, -27.5, 25),
    r2: makeScoredBall("green", 170, -79, 100),
    r3: makeScoredBall("green", 170, -125.5, 130),
    fire: [
      makeScoredBall("orange", -90, -70, 20),
      makeScoredBall("orange", -30, -70, 20),
      makeScoredBall("orange", 30, -70, 20),
      // LỆNH 04 (N-P2-06): thêm 2 mesh hàng 2 (Y=-110) cho khớp fireCount tối đa 5
      // (cũ: chỉ 3 mesh, bóng cam thứ 4–5 không có mesh để hiện).
      makeScoredBall("orange", -60, -110, 20),
      makeScoredBall("orange", 0, -110, 20),
    ],
  };

  // =========================================================================
  // HỘP GIỚI HẠN R01 ĐÚNG CHUẨN 300 × 300 × 850 MM + MẶT PHẲNG MỞ RỘNG 500 MM (P2-06, §4.3)
  // =========================================================================
  const r01BoxGroup = new THREE.Group();
  r01BoxGroup.name = "R01_Compliance_Box";

  // Hộp cất R01: 300(X) × 300(Y) × 850(Z) chứa trọn robot từ Y=-40..+260, X=-30..+270, Z=0..850
  const stowedBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(300, 850, 300));
  const stowedBox = new THREE.LineSegments(
    stowedBoxGeo,
    new THREE.LineBasicMaterial({ color: 0x059669 })
  );
  stowedBox.position.set(toWorldX(120), toWorldY(425), toWorldZ(110)); // Y -40..+260 = 300 mm!
  r01BoxGroup.add(stowedBox);

  // Hộp mở rộng 1 chiều R01: dài 500 mm (Y = -240..+260), rộng 300 mm, cao 850 mm
  const extBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(300, 850, 500));
  const extBox = new THREE.LineSegments(
    extBoxGeo,
    new THREE.LineBasicMaterial({ color: 0xd97706 })
  );
  extBox.position.set(toWorldX(120), toWorldY(425), toWorldZ(10)); // Y -240..+260 = 500 mm!
  r01BoxGroup.add(extBox);

  const r01StowedLabel = makeSpriteLabel("R01 Cất: 300×300×850 mm", "#047857");
  r01StowedLabel.position.set(toWorldX(120), toWorldY(330), toWorldZ(260));
  r01BoxGroup.add(r01StowedLabel);

  const r01ExtLabel = makeSpriteLabel("R01 Mở rộng ≤ 500 mm (Y≥−240)", "#b45309");
  r01ExtLabel.position.set(toWorldX(120), toWorldY(330), toWorldZ(-240));
  r01BoxGroup.add(r01ExtLabel);

  r01BoxGroup.visible = false;
  root.add(r01BoxGroup);

  // =========================================================================
  // CHÚ THÍCH KÍCH THƯỚC 3D (1 UNIT = 1 MM)
  // =========================================================================
  const dimensionGroup = new THREE.Group();
  const dimSpecs: Array<{ pos: [number, number, number]; text: string; color: string }> = [
    { pos: [120, 18, -32], text: "Khe gầm 46 mm · Con lăn Ø44", color: "#0369a1" },
    { pos: [120, 34, 278], text: "Rộng phủ bì bánh: 292 mm", color: "#0f172a" },
    { pos: [65, 118, 142], text: "TCS3200 đọc ngang 15±2 mm", color: "#0d9488" },
    { pos: [145, 128, 232], text: "Cua U: ĐỀ XUẤT R=25 (CHỜ DUYỆT)", color: "#b45309" },
    { pos: [232, 210, 235], text: "Hộp số S2 4:1 THẬT (Z48/Z12)", color: "#1d4ed8" },
    { pos: [170, 212, -22], text: "Kẹp S3: Ngón 28 mm · Rộng 40 mm", color: "#c2410c" },
    { pos: [170, 198, -204.5], text: "Lỗ cờ CAD −204,5 (CHỜ V-29)", color: "#dc2626" },
  ];
  for (const d of dimSpecs) {
    const sp = makeSpriteLabel(d.text, d.color);
    sp.position.set(toWorldX(d.pos[0]), toWorldY(d.pos[1]), toWorldZ(d.pos[2]));
    dimensionGroup.add(sp);
  }
  dimensionGroup.visible = false;
  root.add(dimensionGroup);

  // Đường dẫn nét đứt khi phân rã
  const guideLinesGroup = new THREE.Group();
  guideLinesGroup.visible = false;
  root.add(guideLinesGroup);

  return {
    root,
    moduleGroups,
    animated: {
      intakeRollerMesh,
      wheels,
      drivePulleys,
      gatePivot,
      gatePanel,
      armPivotGroup,
      armStage1Group,
      armStage2Group,
      armStage3Group,
      gripperGroup,
      jawFixed,
      jawMoving,
      flagGroup,
      fallingFlagGroup,
      gripperBallMesh,
      sensorLedMesh,
      s2PinionMesh,
      s2DrivenGearMesh,
      simBalls,
      queueBalls: simBalls.slice(0, 4),
      plantedFlag: fallingFlagGroup,
      scoredBalls,
    },
    arenaGroup,
    r01BoxGroup,
    dimensionGroup,
    guideLinesGroup,
    dispose: () => {
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
        }
      });
      mountainMat.dispose();
      slotMat.dispose();
      fireZoneMat.dispose();
    },
  };
}
