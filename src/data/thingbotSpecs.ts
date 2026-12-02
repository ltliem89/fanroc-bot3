export type CameraPresetId = "iso" | "front" | "side" | "top" | "rear" | "under";

export type PosePresetId =
  | "stowed"
  | "pickup"
  | "r1"
  | "r2"
  | "r3"
  | "flag"
  | "fire_zone";

export type MaterialCategory =
  | "formex10"
  | "mica5"
  | "petg3d"
  | "actuator"
  | "electronics"
  | "flag";

export type PartStatus = "CHỐT" | "CHƯA ĐO" | "CHỜ QUYẾT";

export interface SubPartSpec {
  code: string; // e.g. C01-1
  moduleId: string;
  name: string;
  shape: string;
  material: string;
  dimensionsText: string;
  changeNote: string; // Giá trị cũ -> Giá trị đúng + nguồn
  status: PartStatus;
  unmetGates: string[]; // CG-1..CG-8
  fabricationType: "laser" | "stl" | "purchased" | "assembly";
}

export interface RobotModuleSpec {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: MaterialCategory;
  material: string;
  thicknessMm: string;
  fabrication: string;
  /** Hộp bao đo trực tiếp từ geometryBuilders.ts (1 unit = 1 mm, sai số ≤ 1 mm) */
  dimensionsMm: {
    length: number;
    width: number;
    height: number;
  };
  /** Khối lượng tính từ thể tích hình học × khối lượng riêng vật liệu (g) */
  massG: number;
  massNote: string;
  portRef?: string;
  joint: {
    name: string;
    tolerance: string;
    fasteners: string;
  };
  assemblyStage: number; // 1..10
  /** Offset phân rã theo mm (1 unit = 1 mm), đảm bảo KHÔNG đẩy chi tiết xuống dưới sàn Z < 0 */
  explodeOffset: [number, number, number];
  specRef: string;
  verificationDeps: string[];
  notes: string;
}

export interface KinematicsState {
  armLengthMm: number; // 185..460 mm (bị khóa cứng bởi clampSafeArmLength)
  armTiltDeg: number; // -35..+15 deg
  gripperOpen: number; // 0 (đóng) .. 1 (mở)
  gateOpen: number; // 0 (chặn) .. 1 (nhả)
  hasFlagInGripper: boolean;
  hasBallInGripper: "none" | "orange" | "green";
  activePose: PosePresetId | "custom";
}

export interface PosePreset {
  id: PosePresetId;
  label: string;
  shortLabel: string;
  armLengthMm: number;
  armTiltDeg: number;
  gripperOpen: number;
  gateOpen: number;
  hasFlagInGripper: boolean;
  hasBallInGripper: "none" | "orange" | "green";
  tipTargetMm: { y: number; z: number };
  briefComparison: string;
  description: string;
  scoreNote: string;
}

export interface MeasuredPoseR01 {
  poseId: PosePresetId | "positive_lock_test";
  label: string;
  armLengthMm: number;
  armTiltDeg: number;
  widthNominalMm: number;
  lengthNominalMm: number;
  heightNominalMm: number;
  widthWorstMm: number;
  lengthWorstMm: number;
  heightWorstMm: number;
  frontmostYMm: number;
  rearmostYMm: number;
  limitText: string;
  marginWorstMm: string;
  pass: boolean;
  note: string;
}

export interface LiveR01Report {
  widthNominalMm: number;
  widthWorstMm: number;
  lengthNominalMm: number;
  lengthWorstMm: number;
  heightNominalMm: number;
  heightWorstMm: number;
  frontmostYMm: number;
  tipYMm: number;
  tipZMm: number;
  maxAllowedLMm: number;
  interlockClamped: boolean;
  overlapPerJointMm: number;
  overlapOk: boolean;
  isStowedPose: boolean;
  withinStowedR01: boolean;
  withinExtendedR01: boolean;
  r01Pass: boolean;
  widthMarginWorstMm: number;
  lengthMarginWorstMm: number;
  heightMarginWorstMm: number;
  armAndGripperMassG: number;
  armMassBudgetOk: boolean;
  s2GearRatioActual: number;
  s2TorqueNoFlagKgCm: number;
  s2TorqueWithFlag50KgCm: number;
  s2TorqueWithFlag80KgCm: number;
  s2TorqueOk: boolean;
  flagReleaseAllowed: boolean;
  flagReleaseReason: string;
  cogZMm: number;
}

export interface LaserHole {
  label: string;
  xMm: number;
  yMm: number;
  diameterMm: number;
  slotLengthMm?: number; // Nếu là rãnh trượt (VD: 30 mm ±15 mm)
  rectW?: number; // Nếu là ô khoét chữ nhật (VD: ổ puli)
  rectH?: number;
}

export interface LaserSheetSpec {
  id: string;
  partCode: string;
  name: string;
  material: "Formex 10 mm" | "Mica 5 mm" | "Formex 5 mm";
  thicknessMm: number;
  widthMm: number;
  heightMm: number;
  quantity: number;
  toleranceText: string;
  kerfStatus: string;
  holes: LaserHole[];
  assemblyNote: string;
  status: PartStatus;
}

export interface PetgStlSpec {
  id: string;
  partCode: string;
  moduleId: string;
  name: string;
  quantity: number;
  dimensionsMm: string;
  infillPct: number;
  orientation: string;
  support: string;
  minBedMm: string;
  note: string;
  status: PartStatus;
}

export interface BomItem {
  id: string;
  code: string;
  name: string;
  category: "Khung cắt laser" | "In 3D PETG" | "Động cơ & Servo" | "Điện tử & Pin" | "Vật tư cơ khí & Ốc M3";
  material: string;
  dimensions: string;
  qty: number;
  unit: string;
  unitPriceVnd: number | null; // null = "chưa có giá" (theo R-C10)
  priceNote: string;
}

export interface VerificationGateItem {
  code: string;
  priority: "P0" | "P1";
  title: string;
  toolAndMethod: string;
  criteria: string;
  blocksCutting: boolean;
  measuredStatus: "CHƯA ĐO THẬT";
}

/**
 * BẢNG SỐ CHUẨN MẪU C — ĐÃ CẬP NHẬT LỆNH 01 & LỆNH 02 (1 unit = 1 mm)
 * Hệ tọa độ §C.3:
 *   X: 0..240 mm (trái -> phải, nhìn từ sau)
 *   Y: 0..260 mm (0 = mặt trước khung, 260 = mặt sau khung; Y < 0 là phía trước mũi xe)
 *   Z: 0 = mặt sàn (+Z hướng lên)
 */
export const SPEC_C = {
  // Khung & bánh xe
  chassisXMin: 0,
  chassisXMax: 240,
  chassisYMin: 0,
  chassisYMax: 260,
  wheelDiameter: 65,
  wheelWidth: 26,
  wheelCenterXLeft: -13,
  wheelCenterXRight: 253,
  wheelCenterYNominal: 128, // CHƯA ĐO vị trí Y thật trên khung lắp (C02-1)
  totalWidthNominal: 292, // -26..266 -> 292 mm (biên worst 5 mm)
  underbellyZ: 46, // Khe gầm bắt buộc ≥46 mm cho bóng Ø40

  // Con lăn hút gầm M3 (chốt lõi Ø34 + lớp bọc cao su 5 mm/bên = Ø44)
  intakeXMin: 20,
  intakeXMax: 220, // rộng 200 mm
  rollerCoreDiameter: 34,
  rollerRubberThickness: 5,
  rollerDiameter: 44, // quét tối đa Ø44 (đỉnh Z=68, KHÔNG vượt Ø44)
  rollerLength: 196, // X 22..218
  rollerY: 15,
  rollerZ: 46,

  // Dốc cấp bóng & TCS3200 đọc ngang 15 ±2 mm
  rampYStart: 40, // sau mặt sau con lăn Y=37 (hở 3 mm, không xuyên con lăn)
  rampYEnd: 132,
  rampZStart: 0, // ngang đúng mặt sàn Z=0
  rampZEnd: 60,
  rampWidth: 44,
  sensorReadDistanceMm: 15, // 15 ±2 mm, mắt nhìn NGANG theo +X tại Y=142, Z=80
  sensorY: 142, // LỆNH 03 (N-P2-01): vị trí dựng thật Y=142 (cụm sensorGroup + cửa sổ vách Y 128–156); giá trị cũ 146 chỉ xuất hiện trong ghi chú, không dùng trong code.
  sensorZ: 80,

  // Băng tải Racetrack Z=60 — CUA U ĐÃ CHỐT R=25, tâm Y=210 (LỆNH 04, quyết định
  // của ông chủ 02/12/2026 — bỏ "CHỜ QUYẾT"). Đường bóng đo thật theo hình học
  // (xem BUILD_NOTES §11): sàn phẳng 25 mm (Y 15→40) + dốc √(90²+60²)=108,17 mm
  // (dốc thực 33,7°, KHÔNG phải 30° danh nghĩa) + làn 1 80 mm + cua U π×25=78,54 mm
  // + làn 2 150 mm = 441,71 mm con lăn→trạm; đống→trạm = 511,71 mm.
  beltZ: 60,
  channelWidth: 44,
  lane1CenterX: 120, // X 98..142
  lane2CenterX: 170, // X 148..192
  uTurnProposedRadius: 25, // ĐÃ CHỐT R=25 (02/12/2026, ông chủ quyết — bỏ "CHỜ QUYẾT")
  uTurnProposedCenterY: 210, // ĐÃ CHỐT Y=210 (mép ngoài Y=257 vừa khung 260)
  uTurnProposedPathLengthMm: 441.71, // ĐƯỜNG BÓNG con lăn→trạm (441,71 mm); đống→trạm 511,71 mm — xem §11. Số cũ 419,5 sai do giả định dốc 30°.
  beltPathRollerToStationMm: 441.71, // Đường bóng con lăn→trạm (đo thật hình học)
  beltPathPileToStationMm: 511.71, // Đường bóng đống→trạm (đo thật hình học)
  beltClosedLoopLengthMm: 946.3, // ƯỚC TÍNH vòng đai kín để đặt mua: 2×441,71 + π×20 (2 nửa vòng puli Ø20) — CHỜ V-C3 xác nhận đường về + puli.
  beltSpeedMmPerSec: 35, // ĐÃ CHỐT 35 mm/s (LỆNH 04): 441,71 mm / 35 = ~12,6 s/vòng — khớp nhịp sim ~13 s/vòng. Số cũ 200 mâu thuẫn sim (35) và brief R-C8.
  uTurnWallHeight: 48, // ≥45 mm
  stationX: 170,
  stationY: 60,
  stationBallCenterZ: 80,
  ballDiameter: 40,
  operationalCapacity: 8,

  // RÃNH THÔNG R1 — GATE, CHƯA CHỐT, CHƯA CẮT (LỆNH 04, N-P0-05): tham số chuẩn bị
  // cho rãnh thẳng hàng qua stFront + dầm trước theo đúng đường quét tư thế R1
  // (L=308,2, S2=−30,7°): ống Đoạn 2 đáy Z=74,7 và Đoạn 3 đáy Z=78,2 tại Y=38,5
  // xuyên đỉnh stFront Z=92; Đoạn 3 xuyên dầm trước Y 4..24, Z 72..82.
  // CHỜ V-C1 (tường thấp stFront còn giữ được bóng chờ không) + V-C4 (vai trò kết cấu
  // dầm trước) — CHƯA ĐO nên CHƯA áp dụng vào mesh (không có CSG trong codebase).
  // Phần sửa được không cần số đo ở Lệnh 04: vát lõm mặt dưới ống Đoạn 3 (C11).
  r1ClearanceSlot: {
    status: "CHỜ V-C1/V-C4 — chưa chốt, chưa cắt",
    stFrontSlot: { xMin: 149, xMax: 191, zMin: 73, zMax: 92 },
    frontBeamSlot: { xMin: 152, xMax: 188, zMin: 72, zMax: 82 },
    note: "CHỈ áp dụng sau khi đo V-C1/V-C4. Xem BUILD_NOTES §11.",
  },

  // Đế tay & Hộp giảm tốc S2 4:1 THẬT (Z48 / Z12, mô-đun 1,25)
  armPivotX: 170,
  armPivotY: 235,
  armPivotZ: 210,
  s2GearModule: 1.25,
  s2PinionTeeth: 12, // pitch R = 7.5 mm
  s2DrivenTeeth: 48, // pitch R = 30.0 mm -> tỉ số THỰC = 48/12 = 4.0:1
  s2GearRatioActual: 48 / 12,
  s2CenterDistanceMm: 37.5, // 7.5 + 30.0 mm
  mg996rStallNominalKgCm: 9.4, // CHƯA ĐO V-9 (giới hạn làm việc 40% = 3.76 kg.cm). LỆNH 03 (quyết định ông chủ 02/12): S2 GIỮ 4:1; NẾU stall thật <9,4 kg·cm thì S2 BẮT BUỘC lên 5:1 (3,43 kg·cm với cờ 80 g) — KHÔNG tự chốt 5:1 khi chưa đo V-9.
  s2WorkingLimitKgCm: 3.76,
  // Mép sau nhất thật của robot (đo mesh, LỆNH 04 — N-P1-08): thân/bích servo S2 tới
  // Y=271 sau khi dời tuyến +6 mm (vượt khung Y≤260 đúng 11 mm). Mọi công thức R01
  // phải dùng max(chassisYMax, s2RearmostY), KHÔNG hardcode 260. Nắp hộp số S2 về
  // Y≤258 là việc của đội ý tưởng (xem BUILD_NOTES §11) — không tự đổi hình học hộp số ở đây.
  s2RearmostY: 271,

  // Tay thò thụt 3 đoạn × 180 mm — khe trượt ĐÚNG 0,50 mm/bên (≤ 0,5 mm/bên)
  armSegmentCount: 3,
  armSegmentLength: 180,
  armStage1OuterW: 44,
  armStage1OuterH: 38,
  armStage1Wall: 2.5, // lòng trong 39.0 × 33.0
  armStage2OuterW: 38, // khe (39-38)/2 = 0.50 mm/bên
  armStage2OuterH: 32, // khe (33-32)/2 = 0.50 mm/bên
  armStage2Wall: 2.5, // lòng trong 33.0 × 27.0
  armStage3OuterW: 32, // khe (33-32)/2 = 0.50 mm/bên
  armStage3OuterH: 26, // khe (27-26)/2 = 0.50 mm/bên
  armStage3Wall: 2.2, // lòng trong 27.6 × 21.6
  s1PinionRadiusMm: 14, // r ≈ 13–29 mm theo Lệnh 02 §3 C09-2
  armStowedLength: 185,
  armMaxLength: 460,
  minOverlapPerJoint: 40,
  armTiltMinDeg: -35,
  armTiltMaxDeg: 15,
  armMassBudgetG: 700, // ≤ 0,70 kg (chờ cân thật V-C8)
  gripperBallDropZ: 25,

  // Kẹp S3 ngón ngắn ≤30 mm — LỆNH 04 (N-P0-06): má kẹp dời ra để mặt trong cách
  // tâm bóng 18,35 mm (má mỏng 2,5 mm, mép ngoài ±20,85 mm) → rộng kẹp đóng 41,7 mm,
  // vừa khe trạm 44 mm (hở 0,65 mm bên trái / 1,65 mm bên phải — khe trạm lệch tâm +0,5 mm
  // so với tay). RÀNG BUỘC: kẹp phải đóng (open=0) khi ở trong khe trạm (mở ra va vách).
  gripperWidthMm: 41.7,
  gripperFingerLengthMm: 28, // ≤ 30 mm khuyến nghị, ≤ 36 mm giới hạn cứng (Lf)
  gripperTipAheadOfWristMm: 28, // Mũi ngón vươn trước gốc cổ tay đúng 28 mm (thay vì 60 mm cũ!)
  gripperPoleCenterAheadMm: 12, // Tâm cột cờ Ø10 & bóng Ø40 kẹp ở rãnh V (12 mm trước gốc)

  // Cờ thi đấu & Lỗ cờ (THAM SỐ CHỜ ĐO V-29)
  flagPoleDiameter: 10,
  flagPoleLength: 140,
  flagBaseDiameter: 30,
  flagHoleDiameter: 45,
  flagHoleCadNominalY: -204.5, // CAD TiFa: 195–214 mm vuông góc (CHỜ ĐO V-29)
  flagHoleCadZ: 160,
  flagHoleCadDepthMm: 30, // CAD 30 mm vs Luật 45 mm (chờ đo V-29)

  // Luật R01
  r01StowedLimit: { width: 300, length: 300, height: 850 },
  r01ExtendedMaxSingleAxis: 500,
  worstCaseToleranceMm: 3,
} as const;

/**
 * LIÊN ĐỘNG CỨNG L-THEO-GÓC (§4.2, P0-09) — LỆNH 04 (N-P0-03, N-P0-04) sửa theo
 * kiểm chứng độc lập 02/12/2026 (đo mesh thật, xem BUILD_NOTES §11):
 * - Mép sau nhất = max(260, 271) = 271 mm (thân/bích servo S2 tới Y=271, N-P1-08) —
 *   KHÔNG hardcode 260 như trước.
 * - Mặt trước nhất ở góc dương = góc má kẹp arm-local (y=−33, z=−(L+30)):
 *   frontY = 235 − 33·sinθ − (L+30)·cosθ. Ở góc âm, mũi ngón (L+28) vươn xa hơn
 *   nên lấy min của cả hai. Công thức cũ chỉ tính mũi ngón → đo thiếu ~8,3 mm ở cờ/khóa.
 * - Giới hạn sàn theo điểm THẤP NHẤT của kẹp (góc má kẹp), KHÔNG phải cổ tay:
 *   tay không L ≤ (33·cosθ − 210)/sinθ − 30; cầm bóng Ø40 L ≤ (25·cosθ − 190)/sinθ − 12
 *   (bóng là ràng buộc chặt hơn). Công thức cũ 210/|sinθ| chỉ bảo vệ cổ tay → ở −35°
 *   cho L≤366 làm bóng kẹp chìm tới Z=−47,3 mm.
 * Quy tắc:
 * 1) S2 >= +11° -> khóa cứng L <= 433 mm (L_max thật ở +11° là 433,2 mm)
 * 2) S2 <= -35° -> khóa cứng L <= 283 mm (cầm bóng Ø40; tay không 288,9 mm)
 * 3) Mọi góc S2: dài worst (mép sau 271 − mặt trước nhất + 3 mm) ≤ 500 mm
 *    và điểm thấp nhất của kẹp/bóng Z >= 0.
 */
export function getMaxSafeArmLengthMm(tiltDeg: number): number {
  const rad = (tiltDeg * Math.PI) / 180;
  const cosT = Math.max(0.2, Math.cos(rad));
  const sinT = Math.sin(rad);

  // R01 giới hạn: dài worst = (271 − frontY) + 3 ≤ 500 → frontY ≥ −226.
  // - Góc má kẹp (y=−33, z=−(L+30)): frontY = 235 − 33·sinθ − (L+30)·cosθ
  //   → L ≤ (461 − 33·sinθ)/cosθ − 30.
  // - Góc thân servo S3 (y=0, z=−(L+25)): frontY = 235 − (L+25)·cosθ
  //   → L ≤ 461/cosθ − 25. (Mũi ngón thật ở y=−32 nên không bao giờ vươn xa nhất.)
  // Lấy min (điểm nào vươn xa hơn thì điểm đó giới hạn).
  const r01LimitJaw = (461 - 33 * sinT) / cosT - 30;
  const r01LimitServo = 461 / cosT - 25;
  const r01Limit = Math.min(r01LimitJaw, r01LimitServo);

  // Giới hạn sàn (chỉ khi S2 < 0): điểm thấp nhất của kẹp/bóng Z ≥ 0.
  // - Góc má kẹp (y=−33, z=−(L+30)): Z = 210 − 33·cosθ + (L+30)·sinθ ≥ 0
  //   → L ≤ (33·cosθ − 210)/sinθ − 30.
  // - Bóng Ø40 đang kẹp (tâm y=−25, z=−(L+12), đáy bóng = tâm − 20):
  //   Z = 210 − 25·cosθ + (L+12)·sinθ − 20 ≥ 0 → L ≤ (25·cosθ − 190)/sinθ − 12.
  // - Mũi ngón (y=0, z=−(L+28)): Z = 210 + (L+28)·sinθ ≥ 0 → L ≤ 210/|sinθ| − 28.
  let floorLimit = 460;
  if (tiltDeg < -1) {
    const floorGripper = (33 * cosT - 210) / sinT - 30;
    const floorBall = (25 * cosT - 190) / sinT - 12;
    const floorTip = 210 / Math.abs(sinT) - SPEC_C.gripperTipAheadOfWristMm;
    floorLimit = Math.min(floorGripper, floorBall, floorTip);
  }

  let limit = Math.min(SPEC_C.armMaxLength, r01Limit, floorLimit);

  // Khóa cứng tường minh theo §4.2 (Lệnh 04 — đo mesh thật, xem BUILD_NOTES §11)
  if (tiltDeg >= 11) {
    limit = Math.min(limit, 433);
  }
  if (tiltDeg <= -35) {
    limit = Math.min(limit, 283);
  }

  return Math.max(SPEC_C.armStowedLength, Math.floor(limit * 10) / 10);
}

export function clampSafeArmLength(requestedL: number, tiltDeg: number): {
  clampedL: number;
  maxL: number;
  wasClamped: boolean;
} {
  const maxL = getMaxSafeArmLengthMm(tiltDeg);
  const clampedL = Math.max(SPEC_C.armStowedLength, Math.min(requestedL, maxL));
  return {
    clampedL: Math.round(clampedL * 10) / 10,
    maxL,
    wasClamped: requestedL > maxL + 0.05,
  };
}

/** Bảng L_max theo góc bước 5° hiển thị trong drawer (§4.2) */
export const L_MAX_INTERLOCK_TABLE: Array<{
  tiltDeg: number;
  maxLMm: number;
  limitingFactor: string;
}> = [-35, -30, -25, -20, -15, -10, -5, 0, 5, 10, 11, 15].map((deg) => {
  const maxL = getMaxSafeArmLengthMm(deg);
  let limitingFactor = "Giới hạn hành trình 3 đoạn (460 mm)";
  if (deg <= -35) limitingFactor = "Khóa cứng chống chạm sàn (L ≤ 283 mm — cầm bóng Ø40)";
  else if (deg < -25 && maxL < 460) limitingFactor = "Giới hạn tránh chạm sàn Z ≥ 0 (điểm thấp nhất kẹp/bóng)";
  else if (deg >= 11) limitingFactor = "Khóa cứng R01 góc dương (L ≤ 433 mm)";
  else if (maxL < 460) limitingFactor = "Giới hạn R01 ≤ 500 mm (góc má kẹp / mũi ngón)";
  return { tiltDeg: deg, maxLMm: maxL, limitingFactor };
});

/**
 * LIÊN ĐỘNG NHẢ CỜ S3 (P0-15, §C.6 R-C6):
 * S3 CHỈ được mở nhả cờ khi L >= 430 mm VÀ S2 trong [8°..14°] (+11° ± 3°, bao gồm +10,3° CAD).
 */
export function checkFlagReleaseInterlock(
  armLengthMm: number,
  armTiltDeg: number
): { allowed: boolean; reason: string } {
  const lOk = armLengthMm >= 430;
  const tiltOk = armTiltDeg >= 8 && armTiltDeg <= 14;
  if (lOk && tiltOk) {
    return {
      allowed: true,
      reason: `ĐỦ ĐIỀU KIỆN NHẢ CỜ (L=${armLengthMm.toFixed(1)} ≥ 430 mm, S2=+${armTiltDeg.toFixed(1)}° ∈ +11°±3°).`,
    };
  }
  const missing: string[] = [];
  if (!lOk) missing.push(`L=${armLengthMm.toFixed(1)} < 430 mm`);
  if (!tiltOk) missing.push(`S2=${armTiltDeg.toFixed(1)}° ngoài +11°±3°`);
  return {
    allowed: false,
    reason: `KHÓA NHẢ CỜ S3: ${missing.join(" · ")}`,
  };
}

/**
 * BẢNG TƯ THẾ HIỆU CHỈNH THEO ĐÁY RÃNH CAD TiFa (§4.6 Lệnh 02) + ĐIỂM KẸP (Lệnh 03, N-P1-03)
 * Đáy rãnh CAD thật: R1=5, R2=80, R3=110 -> tâm bóng 25 / 100 / 130 mm.
 * QUY ƯỚC LỆNH 03: tipTargetMm = GỐC CỔ TAY (đầu tay); ĐIỂM KẸP = gốc cổ tay + (0,-25,-12) theo arm-local
 * (12 mm trước / 25 mm hạ) — điểm kẹp mới là mục tiêu thật khi gắp/đặt bóng. Các L/góc cũ tính theo
 * quy ước "đầu tay = tâm bóng + 25 mm Z" (R1 295,1/-32,8°; R2 326,3/-15,1°; R3 349,4/-9,1°) đã SAI
 * và được thay bằng nghiệm điểm kẹp (R1 308,2/-30,7°; R2 319,8/-15,0°; R3 356,4/-8,6°).
 * Lỗ cờ CAD: Y=-204,5 mm -> L_gốc=431 mm (+12 mm tâm cờ = 443 mm), S2=+10,3° (CÓ ĐIỀU KIỆN theo V-29!)
 */
export const POSE_PRESETS: PosePreset[] = [
  {
    id: "stowed",
    label: "Tư thế Cất (R01)",
    shortLabel: "Cất R01",
    armLengthMm: 185,
    armTiltDeg: 0,
    gripperOpen: 0,
    gateOpen: 0,
    hasFlagInGripper: true,
    hasBallInGripper: "none",
    tipTargetMm: { y: 50, z: 210 },
    briefComparison: "LỆNH 04 (đo mesh): dài thực 278,0 mm (worst 281,0 ≤ 300), cao thực 258,9 mm (đỉnh pinion S1)",
    description:
      "Tay thụt hết L=185 mm, kẹp S3 đóng khít ôm cột cờ Ø10, lá cờ quay vào trong khung (X≤240). Đạt R01 ≤300×300×850 mm với biên đo thật từ 3D.",
    scoreNote: "Xuất phát hợp lệ R01 (đo bounding box thật)",
  },
  {
    id: "flag",
    label: "Cắm Cờ Đỉnh Núi (V-29)",
    shortLabel: "Cắm cờ",
    armLengthMm: 431.0, // Tâm cờ = L + 12 mm = 443 mm -> Y_cờ = 235 - 4.47 - 443*cos(10.3°) = -205.3 mm (lệch 0,8 mm tâm lỗ CAD!)
    armTiltDeg: 10.3,
    gripperOpen: 0,
    gateOpen: 0,
    hasFlagInGripper: true,
    hasBallInGripper: "none",
    tipTargetMm: { y: -189.1, z: 287 }, // Đầu tay (gốc kẹp) ở L=431, +10,3°: Y=235-431·cos10,3°=-189,1; Z=210+431·sin10,3°=287,1. Tâm cờ (-205,3 / 264,6) là điểm suy ra, không phải tipTarget.
    briefComparison: "Hiệu chỉnh §4.6 CAD: L_gốc=431 (+12 tâm cờ=443), S2=+10,3° (chờ V-29)",
    description:
      "Mặt trước xe căn vuông góc chân núi (gap=0). Gốc kẹp L=431 mm + 12 mm tâm rãnh V đưa ĐẾ CỜ Ø30 đúng tâm lỗ (Y=−205,3 vs −204,5, Z_đế=180 thả rơi vào lỗ Z=160). Góc má kẹp cho tổng dài thực 495,5 mm (worst 498,5 ≤ 500 mm, biên worst 1,5 mm) — đo mesh Lệnh 04!",
    scoreNote: "20đ → 40đ khi cả R1+R2+R3 có bóng xanh (CÓ ĐIỀU KIỆN V-29)",
  },
  {
    id: "pickup",
    label: "Gắp Bóng Trạm Chờ",
    shortLabel: "Trạm chờ",
    armLengthMm: 204.6,
    armTiltDeg: -30,
    gripperOpen: 0, // LỆNH 04: tư thế này ĐANG giữ bóng (hasBallInGripper "green") -> kẹp ở open giữ 0,0 (tiếp tuyến bóng Ø40); cũ 0,12 là giá trị hiển thị không khớp sim.
    gateOpen: 0, // S4 KHÔNG BAO GIỜ mở khi tay đang ở trạm (P1-09)!
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: 58, z: 108 }, // Gốc cổ tay tại L=204,6, -30°: Y=57,9, Z=107,7. Điểm kẹp (tâm bóng) = (60, 80).
    briefComparison: "LỆNH 03 (N-P1-03): L=204,6, S2=−30,0° — điểm kẹp đúng tâm bóng trạm (60, 80); S4 ĐÓNG giữ hàng đợi sau",
    description:
      "S4 đã đóng giữ hàng đợi phía sau. Kẹp rộng 41,7 mm (vừa khe trạm 44 mm, hở 0,65/1,65 mm — LỆNH 04) với ngón 28 mm hạ vào trạm chờ (170, 60, tâm bóng Z=80) gắp quả đầu tiên.",
    scoreNote: "Cần đạt thử V-C4: gắp 10/10 lần với ngón ≤30 mm",
  },
  {
    id: "fire_zone",
    label: "Thả Bóng Cam (Chữa Cháy)",
    shortLabel: "Chữa cháy",
    armLengthMm: 225,
    armTiltDeg: -28,
    gripperOpen: 0.85,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "orange",
    tipTargetMm: { y: 36, z: 104 },
    briefComparison: "L=185–250 mm, S2=−28°, thả sát sàn không nảy",
    description:
      "Tay thụt ngắn L=225 mm, góc −28°, hạ sát sàn Khu Chữa Cháy trước khi mở S3 thả bóng cam.",
    scoreNote: "5đ / bóng cam (5 bóng lượt 1 = 25đ)",
  },
  {
    id: "r1",
    label: "Đặt Bóng Xanh Rãnh R1 (CAD)",
    shortLabel: "Rãnh R1",
    armLengthMm: 308.2,
    armTiltDeg: -30.7,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -30, z: 53 }, // Gốc cổ tay tại L=308,2, -30,7°: Y=-30,0, Z=52,6. Điểm kẹp (tâm bóng) = (-27,5, 25).
    briefComparison: "LỆNH 03 (N-P1-03): L=308,2, S2=−30,7° — điểm kẹp đúng tâm bóng R1 (-27,5, 25); biên 4,3° tới −35°",
    description:
      "Đặt sát đáy rãnh R1 (Z=5 → tâm bóng 25, thả đúng tâm rãnh, gờ R1 hở bóng 3,7 mm). Biên 4,3° tới giới hạn −35°.",
    scoreNote: "5đ / bóng xanh rãnh thấp R1",
  },
  {
    id: "r2",
    label: "Đặt Bóng Xanh Rãnh R2 (CAD)",
    shortLabel: "Rãnh R2",
    armLengthMm: 319.8,
    armTiltDeg: -15,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -74, z: 127 }, // Gốc cổ tay tại L=319,8, -15,0°: Y=-73,9, Z=127,3. Điểm kẹp (tâm bóng) = (-79, 100).
    briefComparison: "LỆNH 03 (N-P1-03): L=319,8, S2=−15,0° — điểm kẹp đúng tâm bóng R2 (-79, 100); gờ R2 đã dời +2 mm, hở bóng 0,6 mm",
    description:
      "Đặt sát đáy rãnh R2 (Z=80 → tâm bóng 100, thả đúng tâm rãnh) trước khi mở kẹp S3.",
    scoreNote: "10đ / bóng xanh rãnh trung R2",
  },
  {
    id: "r3",
    label: "Đặt Bóng Xanh Rãnh R3 (CAD)",
    shortLabel: "Rãnh R3",
    armLengthMm: 356.4,
    armTiltDeg: -8.6,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -117, z: 157 }, // Gốc cổ tay tại L=356,4, -8,6°: Y=-117,4, Z=156,5. Điểm kẹp (tâm bóng) = (-125,5, 130).
    briefComparison: "LỆNH 03 (N-P1-03): L=356,4, S2=−8,6° — điểm kẹp đúng tâm bóng R3 (-125,5, 130); gờ R3 đã dời +3,5 mm, hở bóng 0,6 mm",
    description:
      "Đặt sát đáy rãnh R3 (Z=110 → tâm bóng 130, thả đúng tâm rãnh, yêu cầu võng ≤5 mm đo tại V-C6), mở khóa nhân đôi điểm cờ 20đ → 40đ.",
    scoreNote: "15đ / bóng xanh rãnh cao R3",
  },
];

/**
 * 14 MÔ-ĐUN CHÍNH C01–C14
 * dimensionsMm & massG được đồng bộ trực tiếp từ kiểm đo hình học 3D (cadAudit.ts — sai số ≤ 1 mm,
 * massG = thể tích hình học × khối lượng riêng vật liệu: Formex 0.55, Mica 1.19, PETG 1.27*infill).
 * LỆNH 03 (I, P1-13): dimensionsMm đồng bộ theo audit_cad.ts §1 đo từ mesh (module-level, ngày 02/12/2026):
 * C02 dài 152->150; C06 rộng 77->75; C07 73×133->72×125; C08 57×94×93->67×93×83 (sau dời tuyến S2 +6Y
 * và cắt bích servo 52->40 mm); C09 rộng 53->65 (dời S1); C12 36×39->31×38; C13 30×78×140->45×78×141
 * (45 = lá cờ, spec cũ chỉ tính đế Ø30); C14 rộng 76->73. C01/C03/C05/C10/C11 giữ nguyên (lệch ≤0,5 mm).
 * C04 KHÔNG đổi (đo module lệch 0,3 mm; số "dài lệch 2" vòng trước là đo mảnh con, không phải module).
 * P2-13: tổng khối lượng khai 2 384 g vs vòng 1 ghi 2 367 g (lệch 17 g) CHƯA giải thích được — audit tính
 * theo thể tích×density cho 1 911 g nên KHÔNG dùng để đối chiếu; massG KHÔNG sửa theo audit.
 */
export const MODEL_C_MODULES: RobotModuleSpec[] = [
  {
    id: "c01_chassis",
    code: "C01",
    name: "Khung gầm & Sàn bụng vát 30° (C01-1..5)",
    shortName: "Khung gầm 46 mm",
    category: "formex10",
    material: "Formex 10 mm cắt laser (lỗ puli + lỗ Ø6,4 + lỗ M3 thật)",
    thicknessMm: "10 mm (sàn bụng, tường sau, 2 má trước, dầm vát)",
    fabrication: "Cắt laser CNC (dung sai ±0,5 mm; kerf chờ đo trên máy thật)",
    dimensionsMm: { length: 260, width: 240, height: 88 },
    massG: 505,
    massNote: "Tính từ thể tích Formex 10 mm (ρ=0,55 g/cm³) + 24 ốc M3",
    joint: {
      name: "Mộng tab-and-slot + lỗ khoan M3 Ø3,2 mm khớp 2 mặt",
      tolerance: "±0,5 mm (kerf laser: CHƯA ĐO trên máy thật)",
      fasteners: "20× vít M3×16 + ecu cài M3",
    },
    assemblyStage: 1,
    explodeOffset: [0, 0, 0], // C01 làm chuẩn gốc trên sàn, KHÔNG hạ dưới Z=0 (P2-14!)
    specRef: "§C.3 — X 0–240, Y 0–260, gầm Z=46; C01-1..5",
    verificationDeps: ["V-C1", "V-C9"],
    notes:
      "Đã khoét 4 ô cho puli Ø20 trên sàn bụng, dời dầm trước lên Z=72–82 (khỏi vùng quét Ø44 của con lăn), khoét lỗ ổ trục Ø6,4 thật trên 2 má trước và giữ tường sau không xuyên tháp C07.",
  },
  {
    id: "c02_drivetrain",
    code: "C02",
    name: "Cụm lái M1/M2 & Bánh Ø65 ngoài khung (C02-1..3)",
    shortName: "Cụm lái M1/M2",
    category: "actuator",
    material: "2× TT 1:48 + 2× bánh cao su Ø65×26 + gá rãnh PETG + bi đỡ sau",
    thicknessMm: "Bánh Ø65×26 mm; gá chữ U PETG 4 mm (rãnh chờ V-3)",
    fabrication: "Linh kiện TT + gá chữ U in 3D PETG (không khoan lỗ cố định trước V-3)",
    dimensionsMm: { length: 150, width: 292, height: 65 },
    massG: 198,
    massNote: "2× TT (64 g) + 2× bánh Ø65 (72 g) + gá PETG & trục bi (62 g) — chờ cân thật V-3",
    portRef: "M1 (Trái) / M2 (Phải)",
    joint: {
      name: "Gá rãnh điều chỉnh dưới sàn Z≤45,5 mm (không đội sàn C01)",
      tolerance: "Rộng phủ bì 292 mm (biên worst 5 mm); vị trí Y bánh CHƯA ĐO thật",
      fasteners: "4× M3×30 xuyên thân TT + 4× M3×12 vào sàn",
    },
    assemblyStage: 2,
    explodeOffset: [0, 0, 195],
    specRef: "§C.3 — Tâm bánh X=−13 / 253 → rộng tổng 292 mm; C02-1..3",
    verificationDeps: ["V-2", "V-3", "V-12"],
    notes:
      "Gá TT đặt dưới mặt sàn Z=46 nên không đội sàn. Không được nới bánh ra ngoài thêm (biên worst chỉ 5 mm). Kích thước TT thật và tọa độ trục Y phải đo kiểm trước khi cắt chốt (V-3).",
  },
  {
    id: "c03_intake_roller",
    code: "C03",
    name: "Con lăn hút gầm M3 bọc cao su Ø44×196 (C03-1..6)",
    shortName: "Con lăn hút M3",
    category: "actuator",
    material: "Lõi PETG Ø34 + bọc cao su 5 mm/bên (=Ø44) + trục thép Ø6 + TT M3",
    thicknessMm: "Lõi Ø34 + lớp bọc cao su 5 mm = Ø44 tổng (cánh gạt ≤Ø44)",
    fabrication: "In 3D lõi & gối PETG + dán ống cao su + cắt trục Ø6×224",
    dimensionsMm: { length: 133, width: 224, height: 51 },
    massG: 152,
    massNote: "Lõi PETG + cao su 5 mm (74 g) + trục Ø6 (46 g) + TT M3 (32 g)",
    portRef: "M3 (Ngắt tự động khi kẹt >3 s)",
    joint: {
      name: "Gối trục PETG đặt đúng X=10–20 / 220–230 (không lấn cửa hút X 20–220)",
      tolerance: "Quét tối đa Ø44 (đỉnh Z=68); chiều dài đai M3 CHƯA ĐO thật",
      fasteners: "4× M3×12 + 2× bạc đạn 606ZZ",
    },
    assemblyStage: 2,
    explodeOffset: [0, 0, -170],
    specRef: "§C.3 — Con lăn bọc cao su Ø44×196 (X 22–218), trục Y=15 Z=46; C03-1..6",
    verificationDeps: ["V-C1", "V-35"],
    notes:
      "Đã chốt một số duy nhất: lõi Ø34 + bọc cao su 5 mm/bên = Ø44 (cánh gạt không vượt Ø44), quay tự do dưới dầm trước C01-3. Gối trục đặt đúng mép X=20/220 không lấn cửa hút.",
  },
  {
    id: "c04_ramp_sensor",
    code: "C04",
    name: "Dốc cấp 30° & TCS3200 đọc ngang 15±2 mm (C04-1..6)",
    shortName: "Dốc 30° & TCS3200",
    category: "mica5",
    material: "Formex 10 mm (dốc/tường/phễu) + module GY-31 + chụp che sáng PETG",
    thicknessMm: "Tấm dốc/tường 5–10 mm; rãnh đơn 44 mm; mắt TCS3200 cách mặt bóng 15 mm",
    fabrication: "Cắt laser Formex + in 3D chụp che sáng PETG (đo GY-31 thật V-10)",
    dimensionsMm: { length: 118, width: 158, height: 96 },
    massG: 146,
    massNote: "Tấm dốc + tường + cánh phễu Formex (114 g) + GY-31 & chụp PETG (32 g)",
    portRef: "IO0 / IO1 + IO4 (TCS3200 GY-31)",
    joint: {
      name: "Mép dốc đặt đúng Z=0, tường & phễu lùi sau con lăn (Y≥40)",
      tolerance: "Mắt cảm biến X=85 nhìn NGANG (+X) tới mặt bóng X=100 → đúng 15,0 mm",
      fasteners: "6× M3×12 + 4× ốc M2,5 gắn GY-31",
    },
    assemblyStage: 3,
    explodeOffset: [-260, 35, 0],
    specRef: "§C.2(d), §C.3, §4.5 — Dốc Z 0→60; TCS3200 đọc ngang 15±2 mm; C04-1..6",
    verificationDeps: ["V-10", "V-C1", "V-C2", "V-34"],
    notes:
      "Đã dời cụm TCS3200 sang bên trái rãnh nhìn NGANG xuyên cửa sổ vách (khoảng cách mắt–bóng chính xác 15,0 mm, không còn khe 4 mm nhìn xuống). Khía chống lăn ngược để dạng tham số chờ thử V-C1.",
  },
  {
    id: "c05_racetrack_belt",
    code: "C05",
    name: "Băng tải Racetrack Z=60 & Cua U R=25 ĐÃ CHỐT (C05-1..7)",
    shortName: "Băng Racetrack M4",
    category: "mica5",
    material: "Formex 10 mm / Mica 5 mm (vách ≥45 mm) + đai PVC + 4 puli Ø20 + TT M4",
    thicknessMm: "Vách cua cao 48 mm (≥45 mm); nắp Mica 5 mm; 4 puli PETG Ø20",
    fabrication: "Cắt laser Formex/Mica + in 3D 4 puli Ø20 (cua U ĐÃ CHỐT R=25, 02/12/2026)",
    dimensionsMm: { length: 204, width: 135, height: 73 },
    massG: 288,
    massNote: "Vách/sàn/nắp Mica & Formex (186 g) + 4 puli + đai + TT M4 (102 g)",
    portRef: "M4 (Tốc độ băng 35 mm/s — ~12,6 s/vòng cho đường bóng 441,71 mm)",
    joint: {
      name: "Sàn cua và vách cua cùng chiều về sau (Y≤260), không chắn làn, cách C14 6 mm",
      tolerance: "ĐÃ CHỐT (02/12/2026): R=25, tâm Y=210 — đường bóng con lăn→trạm 441,71 mm, ~12,6 s/vòng ở 35 mm/s",
      fasteners: "10× M3×16 + 4× trục inox Ø4 cho puli",
    },
    assemblyStage: 3,
    explodeOffset: [210, 55, 0],
    specRef: "§C.3, §5 — Cua U R=25 ĐÃ CHỐT (02/12/2026); C05-1..7",
    verificationDeps: ["V-C3", "V-18", "V-3"],
    notes:
      "Đã sửa lỗi đảo dấu xoay của tường cua (không còn chắn ngang làn) và không vượt Y=260; dời M4 ra trước trụ phải C07; chừa 1 ô trống ở cua U trong bố cục hàng đợi. Bán kính R=25 (tâm Y=210) ĐÃ CHỐT 02/12/2026 — bắt buộc thử V-C3 (20 bóng, 0 kẹt).",
  },
  {
    id: "c06_waiting_station",
    code: "C06",
    name: "Trạm chờ (170, 60, Z=80) & Ngón chặn S4 (C06-1..4)",
    shortName: "Trạm chờ & S4",
    category: "petg3d",
    material: "Formex 10 mm (đế có lỗ puli) + vách 5 mm + ngón chặn PETG + SG90",
    thicknessMm: "Đế 10 mm; rãnh 44 mm; cần chặn PETG 4 mm",
    fabrication: "Cắt laser đế/vách + in 3D ngón chặn & gá S4 (đo SG90 thật V-9)",
    dimensionsMm: { length: 70, width: 75, height: 36 },
    massG: 64,
    massNote: "Đế/vách Formex (38 g) + ngón chặn PETG (12 g) + SG90 (14 g)",
    portRef: "S4 (SG90 180° — Khóa khi tay trong trạm)",
    joint: {
      name: "Khóa liên động: S4 KHÔNG bao giờ mở khi tay đang ở trạm (chỉ mở ~1 s nhả 1 bóng)",
      tolerance: "Tâm bóng dừng (170, 60, 80) ±1 mm; khe khoét puli không xuyên",
      fasteners: "4× M3×12 + 2× vít M2 servo",
    },
    assemblyStage: 4,
    explodeOffset: [195, 55, -135],
    specRef: "§C.2(e), §C.3 — Trạm chờ (170, 60, Z=80) & S4; C06-1..4",
    verificationDeps: ["V-C4", "V-9"],
    notes:
      "Đế trạm đã khoét lỗ tránh puli làn 2 trước. Liên động phần mềm bảo đảm S4 đóng kín suốt thời gian tay hạ xuống gắp tại trạm.",
  },
  {
    id: "c07_rear_tower",
    code: "C07",
    name: "Tháp trụ sau & Đế tay (170, 235, 210) (C07-1..3)",
    shortName: "Tháp trụ sau",
    category: "formex10",
    material: "Formex 10 mm (2 trụ khe 58 mm + dầm bắc cầu + giằng chéo)",
    thicknessMm: "10 mm; khe giữa 2 trụ đúng 58 mm (X 141–199)",
    fabrication: "Cắt laser Formex 10 mm (không xuyên tường sau C01, không cắt nắp Mica)",
    dimensionsMm: { length: 72, width: 125, height: 189 },
    massG: 176,
    massNote: "Tính từ thể tích Formex 10 mm (ρ=0,55 g/cm³) + 2 bạc đạn 606ZZ",
    joint: {
      name: "Bắc cầu trên cao vượt qua cua U (Z>112), giữ toàn bộ trong Y≤256",
      tolerance: "Tâm trục xoay (170, 235, 210) ±0,5 mm",
      fasteners: "12× M3×20 + 2× bạc đạn 606ZZ",
    },
    assemblyStage: 4,
    explodeOffset: [0, 150, 95],
    specRef: "§C.3 — Đế tay (170, 235, 210), khe 58 mm trong Y≤260; C07-1..3",
    verificationDeps: ["V-C6", "V-C9"],
    notes:
      "Đã lùi 2 trụ gọn trong Y 210–256 (không chìa Y=261, không xuyên tường sau), đặt thanh giằng chéo bên trái trên cao ngoài mép nắp Mica C05.",
  },
  {
    id: "c08_tilt_gearbox_s2",
    code: "C08",
    name: "Khớp nghiêng S2 + Hộp giảm tốc 4:1 THẬT Z48/Z12 (C08-1..4)",
    shortName: "Khớp nghiêng S2 (4:1)",
    category: "actuator",
    material: "1× MG996R + bánh bị động PETG Z48 + pinion Z12 (m=1,25) + trục Ø6",
    thicknessMm: "Bánh răng dày 8 mm (mô-đun 1,25, r₁=7,5 / r₂=30,0 mm, tâm cách 37,5 mm)",
    fabrication: "In 3D PETG infill 60% (độ rơ ≤0,3 mm chờ đo mẫu in thật; gá chờ V-9)",
    dimensionsMm: { length: 67, width: 93, height: 83 },
    massG: 138,
    massNote: "MG996R (55 g) + Z48/Z12 PETG (44 g) + trục Ø6 & vỏ hộp (39 g) — chờ cân V-9",
    portRef: "S2 (MG996R 180° — Tỉ số thực 4,0:1)",
    joint: {
      name: "Bánh chủ động Z12 → bánh bị động Z48 (tỉ số thực 4,0:1), nằm gọn trong Y≤258",
      tolerance: "Góc −35°…+15°; độ rơ ăn khớp ≤0,3 mm (CHƯA ĐO trên mẫu in thật)",
      fasteners: "4× M3×16 + chốt khóa trục M3",
    },
    assemblyStage: 5,
    explodeOffset: [175, 150, 95],
    specRef: "§C.3, §4.4 — Z48/Z12 tỉ số thực 4:1; kiểm tra stall V-9 & cân V-C8; C08-1..4",
    verificationDeps: ["V-9", "V-C8"],
    notes:
      "Đã sửa bánh bị động Z36→Z48 cho tỉ số truyền ĐÚNG 4,0:1. Đặt S2 gọn dưới trục trong khe trụ không chạm trụ phải và nắp hộp nằm trong Y≤258. Cảnh báo §4.4: biên S2 rất mỏng khi mang cờ 80 g (4,29 > 3,76 kg·cm) — bắt buộc đo stall thật V-9 và cân thật V-C8 (dự phòng nâng 5:1 nếu cần).",
  },
  {
    id: "c09_arm_stage1",
    code: "C09",
    name: "Tay thò thụt Đoạn 1 (180 mm, 44×38) + S1 tâm X=170 (C09-1..4)",
    shortName: "Tay Đoạn 1 + S1",
    category: "petg3d",
    material: "Ống hộp PETG 44×38 thành 2,5 mm (lòng 39×33) + MG996R S1 + pinion r=14",
    thicknessMm: "Chốt 1 bộ số duy nhất: 44×38 mm, thành 2,5 mm, dài 180 mm",
    fabrication: "In 3D PETG nằm dọc thớ (khổ máy tối thiểu ≥200×200 mm); rãnh khoét rack & cáp",
    dimensionsMm: { length: 180, width: 65, height: 68 },
    massG: 204,
    massNote: "Ống PETG (105 g) + MG996R S1 (55 g) + pinion r=14 & puli cáp 2:1 (44 g)",
    portRef: "S1 (MG996R 180° — Pinion r=14 mm)",
    joint: {
      name: "Rãnh trên khoét 10 mm cho thanh răng Đoạn 2; cáp 2:1 đi rãnh ngoài không xuyên vách",
      tolerance: "Khe trượt với Đoạn 2 đúng 0,50 mm/bên; S1 đặt đúng tâm X=170 (vừa khe 58 mm)",
      fasteners: "6× M3×12 + 2× puli đồng bộ cáp 2:1",
    },
    assemblyStage: 6,
    explodeOffset: [0, 240, 0],
    specRef: "§C.3, §4.7, §4.11 — Ống hộp 44×38/2,5; pinion r=14 mm; S1 X=170; C09-1..4",
    verificationDeps: ["V-9", "V-C6", "V-C8"],
    notes:
      "Đã chốt 1 bộ kích thước duy nhất (44×38, thành 2,5 mm), tăng pinion S1 lên r=14 mm (mô-men ~1,3 kg·cm), khoét rãnh trên cho rack và dời S1 về đúng tâm X=170 không chạm trụ trái.",
  },
  {
    id: "c10_arm_stage2",
    code: "C10",
    name: "Tay thò thụt Đoạn 2 (180 mm, 38×32) + Thanh răng (C10-1..2)",
    shortName: "Tay Đoạn 2 (180 mm)",
    category: "petg3d",
    material: "Ống hộp PETG 38×32 thành 2,5 mm (lòng 33×27) + thanh răng + đệm PTFE",
    thicknessMm: "38×32 mm, thành 2,5 mm (khe trượt đúng 0,50 mm/bên với Đoạn 1 & 3)",
    fabrication: "In 3D PETG nằm dọc thớ (khổ máy tối thiểu ≥200×200 mm)",
    dimensionsMm: { length: 180, width: 38, height: 36 },
    massG: 112,
    massNote: "Tính từ thể tích ống hộp PETG 38×32/2,5 (92 g) + thanh răng & 2 puli (20 g)",
    joint: {
      name: "Thanh răng chạy trong rãnh trên của Đoạn 1 (quét va chạm = 0 ở mọi mức duỗi)",
      tolerance: "Khe trượt ≤0,50 mm/bên; chồng lấn ≥40 mm/khớp khi L=460 mm",
      fasteners: "2× chốt cữ M3 + dây cáp đồng bộ 2:1",
    },
    assemblyStage: 7,
    explodeOffset: [0, 240, -195],
    specRef: "§C.3, §4.11 — Khe trượt 0,50 mm/bên, chồng lấn ≥40 mm/khớp; C10-1..2",
    verificationDeps: ["V-C6", "V-C8"],
    notes:
      "Khe trượt giảm từ 1,8 mm/bên xuống đúng 0,50 mm/bên để khống chế độ võng đầu tay ≤5 mm tại R3 (cần thử mẫu in thật độ trượt/kẹt).",
  },
  {
    id: "c11_arm_stage3",
    code: "C11",
    name: "Tay thò thụt Đoạn 3 PETG (180 mm, 32×26) + Cổ hạ 25 mm (C11-1..2)",
    shortName: "Tay Đoạn 3 PETG",
    category: "petg3d",
    material: "Ống hộp PETG 32×26 thành 2,2 mm (KHÔNG dùng Formex) + cổ hạ 25 mm",
    thicknessMm: "32×26 mm, thành 2,2 mm (khe trượt 0,50 mm/bên với Đoạn 2)",
    fabrication: "In 3D PETG (khổ máy tối thiểu ≥200×200 mm)",
    dimensionsMm: { length: 185, width: 32, height: 43 },
    massG: 86,
    massNote: "Tính từ thể tích ống hộp PETG 32×26/2,2 (72 g) + cổ tay hạ 25 mm (14 g)",
    joint: {
      name: "Cổ tay hạ 25 mm gắn ở mặt đầu z=−185 mm (luôn nằm ngoài đầu Đoạn 1/2 khi cất)",
      tolerance: "Khe trượt 0,50 mm/bên; độ võng đầu tay yêu cầu ≤5 mm (V-C6)",
      fasteners: "4× M3×10 bắt cụm kẹp S3",
    },
    assemblyStage: 8,
    explodeOffset: [0, 240, -390],
    specRef: "§C.3, §4.11, P2-07 — Vật liệu PETG, cổ hạ 25 mm không xuyên đáy; C11-1..2",
    verificationDeps: ["V-C6", "V-C8"],
    notes:
      "Đã đổi vật liệu hiển thị sang PETG đồng bộ dữ liệu, tăng tiết diện lên 32×26 mm (khe 0,50 mm/bên) và gắn cổ hạ 25 mm ra ngoài mặt đầu để tuyệt đối không xuyên đáy Đoạn 1–2 khi thu gọn.",
  },
  {
    id: "c12_gripper_s3",
    code: "C12",
    name: "Kẹp 2 ngón rãnh V kép S3 (Ngón 28 mm, Rộng 41,7 mm) (C12-1..4)",
    shortName: "Kẹp V kép S3 (28 mm)",
    category: "actuator",
    material: "1× SG90 + 2 ngón PETG dài 28 mm (≤30 mm) + đệm cao su bám bóng",
    thicknessMm: "Dài ngón Lf=28 mm (≤30 mm khuyến nghị, ≤36 mm cứng); rộng phủ bì 41,7 mm (vừa khe trạm 44 mm, hở 0,65/1,65 mm — LỆNH 04)",
    fabrication: "In 3D PETG (độ sâu rãnh V chờ thử V-C4; gá SG90 chờ đo V-9)",
    dimensionsMm: { length: 31, width: 42, height: 37 },
    massG: 54,
    massNote: "SG90 (14 g) + 2 ngón rãnh V PETG & bánh răng đồng bộ (40 g) — CHƯA CÂN THẬT V-C8",
    portRef: "S3 (SG90 180° — Lực ~12 N trực tiếp)",
    joint: {
      name: "Cặp bánh răng đồng bộ 2 ngón, rãnh V lớn Ø40 + rãnh V nhỏ Ø10 chạm khít cột cờ",
      tolerance: "Rộng 40 mm < 44 mm lọt trạm chờ; Lf=28 mm giữ R01 cờ ≤ 489 mm",
      fasteners: "2× M3×14 trục ngón + 2× vít M2 servo",
    },
    assemblyStage: 9,
    explodeOffset: [0, 240, -485],
    specRef: "§4.1, §4.9, S-P0-01 — Lf≤30 mm, rộng <44 mm, thử V-C4 10/10; C12-1..4",
    verificationDeps: ["V-C4", "V-C5", "V-C7", "V-C8", "V-30", "V-9"],
    notes:
      "Tổng dự toán Tay (C09+C10+C11) + Kẹp (C12) tính từ thể tích PETG + 2 servo (CHƯA CÂN THẬT — bắt buộc cân thật V-C8!). Rút ngắn ngón từ 60 mm xuống 28 mm để đạt R01 cắm cờ; BẮT BUỘC chứng minh gắp bóng Ø40 10/10 tại V-C4.",
  },
  {
    id: "c13_flag_assembly",
    code: "C13",
    name: "Cột Cờ thi đấu (Ø10×140, Đế Ø30, Lá cờ trong khung) (C13-1..3)",
    shortName: "Cờ thi đấu FANROC",
    category: "flag",
    material: "Cột nhựa/gỗ Ø10×140 + đế Ø30×12 (lọt lỗ Ø45) + lá cờ xoay vào trong",
    thicknessMm: "Cột Ø10×140 mm; đế Ø30 mm; lá cờ 58×38 mm (nằm gọn X≤170<240)",
    fabrication: "Đạo cụ chuẩn luật FANROC V4 (cắm lỗ Ø45 sâu 30 mm CAD / 45 mm luật)",
    dimensionsMm: { length: 45, width: 78, height: 141 },
    massG: 65,
    massNote: "50–80 g theo §C.6 (dùng 65 g trung bình; kiểm mô-men S2 ở cả mức 80 g)",
    joint: {
      name: "Cột Ø10 chạm khít cả 2 má kẹp S3 ở tư thế cất (không hở 10 mm)",
      tolerance: "Đế Ø30 vào lỗ Ø45 sâu 30 mm → nghiêng tối đa 26,6° ≤ 45° luật",
      fasteners: "Giữ ma sát ~3 N (lực S3 ~12 N); thả rơi trọng lực khi S3 mở",
    },
    assemblyStage: 10,
    explodeOffset: [0, 240, -565],
    specRef: "§C.3, §4.6, C13-1..3 — Đế vào lỗ; lá cờ X≤240; chạm khít má kẹp",
    verificationDeps: ["V-29", "V-C7", "V-30"],
    notes:
      "Đã xoay lá cờ vào phía trong khung (không còn chìa X=244) và căn lại góc rãnh V cờ để ở tư thế cắm cờ, cột cờ thẳng đứng, đế cờ nằm ĐÚNG tâm lỗ CAD (Y=−204,5, Z=180) và rơi thẳng đứng vào lỗ khi S3 mở.",
  },
  {
    id: "c14_electronics",
    code: "C14",
    name: "Mạch ThingBot, Pin 2S 18650 & Khay rãnh trượt 30 mm (C14-1..3)",
    shortName: "ThingBot + Pin 2S",
    category: "electronics",
    material: "Mạch ThingBot + khay Mica 5 mm có 4 rãnh trượt 30 mm (±15) + 2× 18650 + Còi",
    thicknessMm: "Khay Mica 5 mm; 4 rãnh trượt cắt xuyên 30×3,4 mm (không khoan lỗ cố định)",
    fabrication: "Cắt laser khay rãnh trượt ±15 mm chờ đo thật mạch ThingBot (V-1)",
    dimensionsMm: { length: 108, width: 73, height: 79 },
    massG: 196,
    massNote: "2 cell 18650 + khay (108 g) + ThingBot ước tính (52 g) + khay Mica & trụ (36 g)",
    portRef: "M1–M4, S1–S4, S5 (Dự phòng), IO0/IO1+IO4, Buzzer, PS2",
    joint: {
      name: "4 rãnh trượt 30 mm (±15 mm) cắt xuyên thật trên 3D & DXF; cách nắp Mica C05 6 mm",
      tolerance: "Pin đặt thấp tại (X=44, Y=206, Z=68) giữ CoG Z ≤170 mm (kiểm V-C9)",
      fasteners: "4× trụ đồng M3×10 trượt rãnh + dây rút giữ pin 2S",
    },
    assemblyStage: 10,
    explodeOffset: [-190, 145, 95],
    specRef: "§7.2, §C.4, C14-1..3 — Rãnh trượt 30 mm thật; nút PS2 đồng bộ FIFO & nhả cờ",
    verificationDeps: ["V-1", "V-2", "V-C9"],
    notes:
      "Đã thu mép phải khay về X=85 (cách nắp Mica C05 9 mm, hết chạm 1 mm), cắt xuyên 4 rãnh trượt 30 mm thật trên mô hình 3D & DXF, và ghi rõ tọa độ pin/mạch để tính CoG Z.",
  },
];

/**
 * BẢNG ĐẦY ĐỦ 56 MẢNH GHÉP (C01-1 .. C14-3) THEO ĐÚNG §3 LỆNH CẢI TIẾN 02
 * 42 CHỐT · 14 CHƯA ĐO · 0 CHỜ QUYẾT (LỆNH 04: 3 mục Cua U C05-1..3 đã CHỐT R=25 ngày 02/12/2026)
 */
export const SUB_PARTS_56: SubPartSpec[] = [
  // C01 (5)
  { code: "C01-1", moduleId: "c01_chassis", name: "Sàn bụng", shape: "Tấm phẳng có 4 ô khoét puli + lỗ M3", material: "Formex 10 mm", dimensionsText: "240(X)×222(Y)×10, mặt dưới Z=46", changeNote: "Cũ: 4 puli xuyên sàn → Đúng: khoét 4 ô puli Ø20 + lỗ M3 thật", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C01-2", moduleId: "c01_chassis", name: "Tường sau", shape: "Tấm phẳng tách cánh quanh cua U", material: "Formex 10 mm", dimensionsText: "Y 250–260, Z 46–112 (2 cánh trái/phải)", changeNote: "Cũ: trụ C07 xuyên tường → Đúng: ghép mộng, không xuyên", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C01-3", moduleId: "c01_chassis", name: "Dầm vát trước", shape: "Dầm phẳng trên vùng quét con lăn", material: "Formex 10 mm", dimensionsText: "220(X)×22(Y)×10, đặt Z=72–82", changeNote: "Cũ: Z=56–66 chắn con lăn → Đúng: nâng Z=72–82 (hở 4 mm trên đỉnh Ø44)", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C01-4", moduleId: "c01_chassis", name: "Hai má trước + lỗ ổ trục", shape: "2 tấm phẳng có lỗ Ø6,4 thật", material: "Formex 10 mm", dimensionsText: "X 0–10/230–240, Y 0–36, Z 24–72, lỗ Ø6,4 (Y=15,Z=46)", changeNote: "Cũ: vách đặc không lỗ → Đúng: khoét lỗ ổ trục Ø6,4 thật trên 3D & DXF", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C01-5", moduleId: "c01_chassis", name: "Mép vát bụng trước 30°", shape: "Mép vát lưỡi ủi 30°", material: "Formex 10 mm", dimensionsText: "Vát 30° tại mép bụng Y=39–54, Z=46–56", changeNote: "Cũ: thiếu góc vát chuẩn → Đúng: vát 30° dẫn bóng lọt khe gầm 46 mm", status: "CHỐT", unmetGates: ["CG-3", "CG-7"], fabricationType: "laser" },
  // C02 (3)
  { code: "C02-1", moduleId: "c02_drivetrain", name: "Bánh xe Ø65 ×2", shape: "Bánh tròn mua sẵn", material: "Cao su / nhựa (KIT TT)", dimensionsText: "Ø65×26; tâm X=−13/253 → rộng 292 (tâm Y=128 tạm)", changeNote: "Vị trí trục Y CHƯA ĐO thật trên khung lắp; biên worst 5 mm không nới", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-8"], fabricationType: "purchased" },
  { code: "C02-2", moduleId: "c02_drivetrain", name: "Gá động cơ TT ×2", shape: "Gá chữ U rãnh điều chỉnh", material: "PETG / Formex 10 mm", dimensionsText: "Đặt dưới sàn Z≤45,5 mm; theo kích thước TT thật", changeNote: "Cũ: đội lên sàn Z 46–51,5 → Đúng: hạ dưới sàn, chờ đo V-3", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-3", "CG-6"], fabricationType: "stl" },
  { code: "C02-3", moduleId: "c02_drivetrain", name: "Trục bánh + khớp nối ×2", shape: "Trục D đôi + khớp nối", material: "Thép (theo TT)", dimensionsText: "Theo trục TT thật (tham khảo Ø5,4/3,7)", changeNote: "CHƯA ĐO thật (V-3); ghi vào BOM sau khi đo động cơ thật", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-5"], fabricationType: "purchased" },
  // C03 (6)
  { code: "C03-1", moduleId: "c03_intake_roller", name: "Lõi con lăn", shape: "Ống trụ tròn có lỗ trục Ø6", material: "PETG in 3D", dimensionsText: "Ø34 × dài 196 (X 22–218), trục Y=15 Z=46", changeNote: "Cũ: lõi Ø40 mâu thuẫn → Đúng: chốt 1 số duy nhất Ø34", status: "CHỐT", unmetGates: ["CG-4"], fabricationType: "stl" },
  { code: "C03-2", moduleId: "c03_intake_roller", name: "Lớp bọc cao su con lăn", shape: "Ống cao su bọc kín mặt lăn", material: "Cao su dày 5 mm/bên", dimensionsText: "Ø34 → Ø44, dài 196", changeNote: "Cũ: chưa ghi vật liệu → Đúng: bọc cao su toàn mặt lăn (F-C4)", status: "CHỐT", unmetGates: ["CG-4", "CG-7"], fabricationType: "purchased" },
  { code: "C03-3", moduleId: "c03_intake_roller", name: "Cánh gạt con lăn ×8", shape: "8 gờ khía dọc trục", material: "Cao su / PETG", dimensionsText: "Quét tối đa Ø44 (đỉnh Z=68), dài 192", changeNote: "Cũ: quét Ø48 giao dầm → Đúng: nằm gọn trong Ø44", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C03-4", moduleId: "c03_intake_roller", name: "Trục thép con lăn", shape: "Trục tròn Ø6", material: "Thép Ø6", dimensionsText: "Ø6 × dài 224 (X 8–232)", changeNote: "Đi xuyên qua lỗ thật Ø6,4 trên má C01-4", status: "CHỐT", unmetGates: ["CG-5", "CG-6"], fabricationType: "purchased" },
  { code: "C03-5", moduleId: "c03_intake_roller", name: "Gối trục con lăn ×2", shape: "Khối gối ổ bi 606ZZ", material: "PETG in 3D", dimensionsText: "Dày 10 mm, đặt tại X 10–20 / 220–230", changeNote: "Cũ: X=16/224 lấn cửa hút 2 mm → Đúng: mép trong đúng X=20/220", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C03-6", moduleId: "c03_intake_roller", name: "Dây đai M3", shape: "Dây đai truyền động", material: "Cao su", dimensionsText: "Chạy khe trái ngoài dầm (chiều dài CHƯA ĐO thật)", changeNote: "Cũ: xuyên dầm C01 → Đúng: ngoài dầm, đo dài thực sau lắp", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-5", "CG-6"], fabricationType: "purchased" },
  // C04 (6)
  { code: "C04-1", moduleId: "c04_ramp_sensor", name: "Tấm dốc", shape: "Tấm phẳng nghiêng ~33°", material: "Formex 10 mm", dimensionsText: "Y 40–132, Z 0→60, rộng rãnh 44", changeNote: "Cũ: đầu chìm Z=−3, cắt sàn sau → Đúng: đầu đúng Z=0, không cắt sàn", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C04-2", moduleId: "c04_ramp_sensor", name: "Hai tường dốc", shape: "2 tấm phẳng đứng dọc dốc", material: "Formex 10 mm", dimensionsText: "Cao 38 mm trên dốc, bắt đầu Y=42 (sau con lăn)", changeNote: "Cũ: cắt trụ con lăn → Đúng: lùi sau con lăn, quét va chạm = 0", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C04-3", moduleId: "c04_ramp_sensor", name: "Hai cánh phễu dẫn", shape: "2 tấm phẳng chéo gom bóng", material: "Formex 10 mm", dimensionsText: "Gom X 20–220 về 98–142 tại Y 40–72", changeNote: "Cũ: cắt trụ con lăn → Đúng: đặt sau con lăn Y≥40", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C04-4", moduleId: "c04_ramp_sensor", name: "Khía chống lăn ngược", shape: "Rãnh khía tham số trên dốc", material: "Formex (khía mặt dốc)", dimensionsText: "Tham số (tạm 1,5 mm) — CHƯA ĐO, chốt sau V-C1", changeNote: "Bóng lăn ngược a=3,5 m/s² khi dừng; chốt sau thử bóng thật V-C1", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-7"], fabricationType: "laser" },
  { code: "C04-5", moduleId: "c04_ramp_sensor", name: "Cụm TCS3200 + gá", shape: "Module GY-31 nhìn ngang", material: "GY-31 + gá PETG", dimensionsText: "Mắt tại X=85, Y=146, Z=80 → cách mặt bóng đúng 15,0 mm", changeNote: "Cũ: khe ~4 mm nhìn xuống → Đúng: nhìn NGANG 15±2 mm qua rãnh 44", status: "CHỐT", unmetGates: ["CG-6", "CG-7"], fabricationType: "stl" },
  { code: "C04-6", moduleId: "c04_ramp_sensor", name: "Chụp che sáng cảm biến", shape: "Hộp chắn sáng PETG đen", material: "PETG đen in 3D", dimensionsText: "Bao quanh GY-31, không chạm bóng (đo GY-31 thật V-10)", changeNote: "Bổ sung mới theo §3; chốt kích thước sau đo GY-31 thật (V-10)", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-4"], fabricationType: "stl" },
  // C05 (7)
  { code: "C05-1", moduleId: "c05_racetrack_belt", name: "Băng tải racetrack", shape: "Dây đai vòng kín 2 làn", material: "Dây đai PVC gân", dimensionsText: "Z=60, rãnh 44; Cua U ĐÃ CHỐT R=25, tâm Y=210 (02/12/2026) — đường bóng con lăn→trạm 441,71 mm, vòng đai kín ~946 mm (chờ V-C3)", changeNote: "LỆNH 04: R=25 ĐÃ CHỐT (ông chủ quyết 02/12/2026); đường bóng 441,71 mm đo thật hình học (dốc 33,7°); tốc độ 35 mm/s (~12,6 s/vòng)", status: "CHỐT", unmetGates: ["CG-1", "CG-2"], fabricationType: "purchased" },
  { code: "C05-2", moduleId: "c05_racetrack_belt", name: "Sàn cua U", shape: "Tấm phẳng cong hình chữ U", material: "Formex 10 mm", dimensionsText: "ĐÃ CHỐT R=25 (02/12/2026): R_tâm=25, R_ngoài=47, tâm Y=210 (Y≤257)", changeNote: "LỆNH 04: R=25 ĐÃ CHỐT — Cũ: chìa Y=278 xuyên tường → Đúng: nằm trong Y≤260", status: "CHỐT", unmetGates: ["CG-1", "CG-3"], fabricationType: "laser" },
  { code: "C05-3", moduleId: "c05_racetrack_belt", name: "Vách cua U", shape: "Tấm cong đứng cao 48 mm", material: "Formex 10 mm / PETG", dimensionsText: "Cao 48 mm (≥45 mm), R_ngoài=47–50, cùng chiều về sau — R=25 ĐÃ CHỐT (02/12/2026)", changeNote: "LỆNH 04: R=25 ĐÃ CHỐT — Cũ: xoay ngược dấu chắn ngang 2 làn → Đúng: cùng chiều; còn chờ V-C3", status: "CHỐT", unmetGates: ["CG-1", "CG-3", "CG-7"], fabricationType: "laser" },
  { code: "C05-4", moduleId: "c05_racetrack_belt", name: "Vách rãnh làn 1/2", shape: "Tấm phẳng đứng dẫn hướng", material: "Formex 5 mm / Mica 5 mm", dimensionsText: "Rãnh rộng 44 mm liên tục; vách cao 48 mm (≥45 mm)", changeNote: "Đủ chiều cao ≥45 mm ngăn bóng văng khỏi rãnh", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C05-5", moduleId: "c05_racetrack_belt", name: "Puli dẫn động ×4", shape: "4 bánh puli trụ Ø20", material: "PETG in 3D", dimensionsText: "Ø20×40, tâm Z=50 tại (120,132)/(120,208)/(170,208)/(170,66)", changeNote: "Cũ: xuyên sàn/dốc/trạm → Đúng: lọt 4 ô khoét thật trên sàn C01-1", status: "CHỐT", unmetGates: ["CG-3", "CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C05-6", moduleId: "c05_racetrack_belt", name: "Nắp khay mica trong", shape: "Tấm phẳng trong suốt soi màu", material: "Mica 5 mm", dimensionsText: "X 96–196, Y 96–210, Z 109–114 (cách C14 6 mm)", changeNote: "Cũ: chạm C14 1 mm → Đúng: hở 6 mm, lái nhìn màu thật kiểm FIFO", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C05-7", moduleId: "c05_racetrack_belt", name: "Motor M4 + gá", shape: "Động cơ TT + gá PETG", material: "TT 1:48 + gá PETG", dimensionsText: "Dời về X=206–228, Y=114–180 (trước trụ phải C07)", changeNote: "Cũ: xuyên trụ phải C07 → Đúng: hết xuyên, kích thước TT chờ đo V-3", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-3", "CG-6"], fabricationType: "stl" },
  // C06 (4)
  { code: "C06-1", moduleId: "c06_waiting_station", name: "Đế trạm chờ", shape: "Tấm phẳng có lỗ puli", material: "Formex 10 mm", dimensionsText: "Tâm trạm (170, 60), bóng tâm Z=80, khoét lỗ puli", changeNote: "Cũ: puli xuyên đế → Đúng: khoét rãnh puli, không xuyên", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C06-2", moduleId: "c06_waiting_station", name: "Vách trạm chờ", shape: "2 tấm đứng giữ rãnh 44", material: "Formex 5 mm / Mica 5 mm", dimensionsText: "Rãnh 44 mm tại (170, 60), miệng thoáng cho kẹp 40 mm", changeNote: "Giữ bóng đầu hàng đợi ổn định cho kẹp S3 gắp", status: "CHỐT", unmetGates: ["CG-3"], fabricationType: "laser" },
  { code: "C06-3", moduleId: "c06_waiting_station", name: "Ngón chặn S4", shape: "Cần gạt xoay trước trạm", material: "PETG in 3D", dimensionsText: "Chặn tại Y=86 trước trạm chờ (X=170)", changeNote: "Cũ: mở khi tay đang trong trạm → Đúng: khóa cứng S4 khi tay vào trạm", status: "CHỐT", unmetGates: ["CG-6", "CG-7"], fabricationType: "stl" },
  { code: "C06-4", moduleId: "c06_waiting_station", name: "Gá servo S4", shape: "Gá chữ U giữ SG90", material: "PETG in 3D", dimensionsText: "Theo kích thước SG90 thật (CHƯA ĐO V-9)", changeNote: "Đo kích thước thật SG90 + kiểm 180°/360° trước khi chốt STL", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-4"], fabricationType: "stl" },
  // C07 (3)
  { code: "C07-1", moduleId: "c07_rear_tower", name: "Hai trụ tháp", shape: "2 trụ đứng khe giữa 58 mm", material: "Formex 10 mm", dimensionsText: "X 131–141 / 199–209, Y 216–256 (≤260), Z 113–246", changeNote: "Cũ: chìa Y=261 xuyên tường sau → Đúng: trong khung Y≤256, không xuyên", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C07-2", moduleId: "c07_rear_tower", name: "Đế tay / gối ổ trục", shape: "Gối ổ bi 606ZZ trên đỉnh trụ", material: "Formex 10 mm / PETG", dimensionsText: "Tâm xoay (X=170, Y=235, Z=210)", changeNote: "Gốc chuẩn tính mọi tầm với §C.3 và §4.6", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "stl" },
  { code: "C07-3", moduleId: "c07_rear_tower", name: "Thanh giằng chéo", shape: "Tấm giằng chống xoắn", material: "Formex 10 mm", dimensionsText: "Đặt bên phải X=210–220, Y=178–224 (ngoài nắp Mica)", changeNote: "Cũ: cắt nắp Mica C05 → Đúng: ngoài mép Mica X=196, quét = 0", status: "CHỐT", unmetGates: ["CG-3", "CG-6"], fabricationType: "laser" },
  // C08 (4)
  { code: "C08-1", moduleId: "c08_tilt_gearbox_s2", name: "Bánh bị động Z48", shape: "Bánh răng thẳng 48 răng", material: "PETG in 3D (infill 60%)", dimensionsText: "Z48, m=1,25, pitch R=30,0 mm, dày 8 mm (tỉ số 4:1)", changeNote: "Cũ: dựng Z36 (tỉ số 3:1 sai!) → Đúng: Z48 tỉ số thực 4,0:1", status: "CHỐT", unmetGates: ["CG-4", "CG-7"], fabricationType: "stl" },
  { code: "C08-2", moduleId: "c08_tilt_gearbox_s2", name: "Pinion S2 Z12", shape: "Bánh răng chủ động 12 răng", material: "PETG in 3D (infill 60%)", dimensionsText: "Z12, m=1,25, pitch R=7,5 mm, tâm cách 37,5 mm, rơ ≤0,3", changeNote: "Chốt Z12 m=1,25; đo độ rơ ăn khớp ≤0,3 mm trên mẫu in thật", status: "CHỐT", unmetGates: ["CG-4"], fabricationType: "stl" },
  { code: "C08-3", moduleId: "c08_tilt_gearbox_s2", name: "Hộp số + nắp hộp số", shape: "Vỏ che cặp bánh Z12/Z48", material: "PETG / Mica 5 mm", dimensionsText: "X 210–228, Y 202–258 (≤260), Z 158–244", changeNote: "Cũ: nắp chìa Y=263 → Đúng: gọn trong khung Y≤258", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C08-4", moduleId: "c08_tilt_gearbox_s2", name: "Gá servo S2 (MG996R)", shape: "Gá chữ U trong khe trụ", material: "PETG in 3D", dimensionsText: "X 156–196, Y 218–256, Z 152–192 (gá chờ đo V-9)", changeNote: "Cũ: xuyên trụ phải & chìa Y=268 → Đúng: gọn trong khe trụ, chờ đo V-9", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-4", "CG-6"], fabricationType: "stl" },
  // C09 (4)
  { code: "C09-1", moduleId: "c09_arm_stage1", name: "Ống đoạn 1", shape: "Ống hộp có rãnh trên & rãnh cáp", material: "PETG in 3D", dimensionsText: "Dài 180, ngoài 44×38, thành 2,5 (lòng 39×33)", changeNote: "Cũ: 3 bộ số vênh nhau → Đúng: chốt 1 bộ số duy nhất, khe 0,50 mm/bên", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C09-2", moduleId: "c09_arm_stage1", name: "Pinion S1 + khớp thanh răng", shape: "Bánh răng r=14 mm", material: "PETG in 3D", dimensionsText: "Pinion r=14 mm (m=1,25, Z22) kéo đủ hành trình 275 mm", changeNote: "Cũ: r=10 mm thiếu hành trình → Đúng: r=14 mm (1,3 kg·cm), có rãnh khoét", status: "CHỐT", unmetGates: ["CG-4", "CG-6", "CG-7"], fabricationType: "stl" },
  { code: "C09-3", moduleId: "c09_arm_stage1", name: "Cáp đồng bộ 2:1 + 2 puli", shape: "Puli ngoài vách + cáp đồng bộ", material: "Cáp thép/PE + PETG", dimensionsText: "Đặt tại X=196 (ngoài vách phải Đoạn 1 X=192)", changeNote: "Cũ: xuyên vách phải Đoạn 1 → Đúng: đi ngoài vách, quét = 0", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C09-4", moduleId: "c09_arm_stage1", name: "Servo S1 (MG996R) + gá", shape: "MG996R tại tâm X=170", material: "MG996R + gá PETG", dimensionsText: "Tâm X=170 (chiếm X 160–180 trong khe 58 mm); gá chờ V-9", changeNote: "Cũ: tâm X=148 xuyên trụ trái → Đúng: tâm X=170, gá chờ đo V-9", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-4", "CG-6"], fabricationType: "stl" },
  // C10 (2)
  { code: "C10-1", moduleId: "c10_arm_stage2", name: "Ống đoạn 2", shape: "Ống hộp trượt giữa + băng PTFE", material: "PETG in 3D", dimensionsText: "Dài 180, ngoài 38×32, thành 2,5 (lòng 33×27)", changeNote: "Cũ: hở 1,8 mm/bên → Đúng: khe trượt 0,50 mm/bên (≤0,5 mm)", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C10-2", moduleId: "c10_arm_stage2", name: "Thanh răng đoạn 2", shape: "Thanh răng ăn khớp pinion S1", material: "PETG in 3D", dimensionsText: "Rộng 7 mm dọc mặt trên Đoạn 2, chạy trong rãnh 10 mm Đoạn 1", changeNote: "Cũ: xuyên tấm trên Đoạn 1 → Đúng: chạy gọn trong rãnh khoét", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  // C11 (2)
  { code: "C11-1", moduleId: "c11_arm_stage3", name: "Ống đoạn 3", shape: "Ống hộp đầu tay PETG", material: "PETG (không dùng Formex)", dimensionsText: "Dài 180, ngoài 32×26, thành 2,2 (lòng 27,6×21,6)", changeNote: "Cũ: vẽ Formex, hở 2,4 mm → Đúng: PETG, khe trượt 0,50 mm/bên", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  { code: "C11-2", moduleId: "c11_arm_stage3", name: "Cổ tay hạ 25 mm", shape: "Cổ hạ gắn mặt đầu ống 3", material: "PETG in 3D", dimensionsText: "Hạ tâm 25 mm tại z=−180..−186 (ngoài đầu Đoạn 1/2 khi cất)", changeNote: "Cũ: xuyên đáy Đoạn 1+2 khi cất → Đúng: ngoài mặt đầu, không xuyên", status: "CHỐT", unmetGates: ["CG-4", "CG-6"], fabricationType: "stl" },
  // C12 (4)
  { code: "C12-1", moduleId: "c12_gripper_s3", name: "Ngón kẹp trái/phải ×2", shape: "2 ngón cong ngắn ≤30 mm", material: "PETG in 3D + đệm cao su", dimensionsText: "Dài Lf=28 mm (≤30 khuyến nghị, ≤36 cứng)", changeNote: "Cũ: dài 60 mm làm R01 cờ 517,8 mm → Đúng: 28 mm, bắt buộc thử V-C4 10/10", status: "CHỐT", unmetGates: ["CG-7", "CG-8"], fabricationType: "stl" },
  { code: "C12-2", moduleId: "c12_gripper_s3", name: "Rãnh V kép (Ø40 / Ø10)", shape: "Rãnh V lớn bóng + rãnh V nhỏ cờ", material: "PETG (trên ngón kẹp)", dimensionsText: "Ôm dưới xích đạo bóng Ø40 & kẹp khít Ø10 (độ sâu chờ V-C4)", changeNote: "Đo độ sâu rãnh V & chứng minh gắp 10/10 qua thử thật V-C4", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-7"], fabricationType: "stl" },
  { code: "C12-3", moduleId: "c12_gripper_s3", name: "Chiều rộng toàn cụm kẹp", shape: "Yoke kẹp đồng bộ", material: "PETG in 3D", dimensionsText: "Rộng phủ bì 41,7 mm (vừa khe trạm 44 mm, hở 0,65/1,65 mm — má bóng mỏng 2,5 mm, Lệnh 04)", changeNote: "LỆNH 04: 40 mm cũ → 41,7 mm (má bóng dời ra để tiếp tuyến bóng Ø40); vẫn vừa rãnh 44 mm nhờ má mỏng; kẹp phải đóng trong khe", status: "CHỐT", unmetGates: ["CG-6", "CG-7"], fabricationType: "stl" },
  { code: "C12-4", moduleId: "c12_gripper_s3", name: "Servo S3 (SG90) + gá", shape: "SG90 trực tiếp tay đòn 15 mm", material: "SG90 + gá PETG", dimensionsText: "Lực kẹp ~12 N trực tiếp (gá chờ đo SG90 thật V-9)", changeNote: "KHÔNG Bowden/cam thụ động; đo SG90 thật trước khi chốt STL gá", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-4"], fabricationType: "stl" },
  // C13 (3)
  { code: "C13-1", moduleId: "c13_flag_assembly", name: "Cột cờ", shape: "Trụ tròn Ø10×140", material: "Nhựa/gỗ (cờ thi đấu)", dimensionsText: "Ø10 × 140 mm, chạm khít cả 2 má kẹp S3 khi cất", changeNote: "Cũ: hở 10 mm mỗi bên má kẹp → Đúng: má kẹp ôm khít Ø10", status: "CHỐT", unmetGates: ["CG-6", "CG-7"], fabricationType: "purchased" },
  { code: "C13-2", moduleId: "c13_flag_assembly", name: "Đế cờ", shape: "Đĩa tròn Ø30×12", material: "Nhựa (cờ thi đấu)", dimensionsText: "Ø30 mm (lọt lỗ Ø45 sâu 30 mm → nghiêng tối đa 26,6° ≤ 45°)", changeNote: "Cũ: lệch lỗ 45,6 mm → Đúng: tâm đế trùng tâm lỗ CAD (Y=−204,5), rơi thẳng vào lỗ", status: "CHỐT", unmetGates: ["CG-7"], fabricationType: "purchased" },
  { code: "C13-3", moduleId: "c13_flag_assembly", name: "Lá cờ", shape: "Tấm cờ quay vào trong khung", material: "Vải/nhựa mỏng", dimensionsText: "62×42 mm hướng −X (X 108–170 ≤ 240)", changeNote: "Cũ: chìa X=244 → Đúng: nằm gọn trong khung X≤240", status: "CHỐT", unmetGates: ["CG-6", "CG-8"], fabricationType: "purchased" },
  // C14 (3)
  { code: "C14-1", moduleId: "c14_electronics", name: "Khay mạch + rãnh trượt ±15 mm", shape: "Tấm Mica có 4 rãnh 30 mm cắt xuyên", material: "Mica 5 mm", dimensionsText: "76×110×5, 4 rãnh trượt 30×3,4 mm (X 14–90, cách C05 6 mm)", changeNote: "Cũ: chạm C05 1 mm, rãnh chưa xuyên → Đúng: rãnh xuyên 30 mm thật; chờ V-1", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-3", "CG-6"], fabricationType: "laser" },
  { code: "C14-2", moduleId: "c14_electronics", name: "Pin 2 cell 18650 + khay pin", shape: "Hộp pin 2S đặt thấp", material: "Khay PETG + 2× 18650", dimensionsText: "Tâm (X=52, Y=194, Z=68) giữ CoG Z ≤170 mm", changeNote: "Ghi rõ tọa độ pin/mạch; kiểm CoG Z thực tế tại V-C9", status: "CHƯA ĐO", unmetGates: ["CG-2", "CG-7", "CG-8"], fabricationType: "purchased" },
  { code: "C14-3", moduleId: "c14_electronics", name: "Dây/cổng IO + buzzer + PS2", shape: "Cổng đấu nối + còi + nút PS2", material: "Dây + Buzzer + Tay PS2", dimensionsText: "4 TT + 5 servo (S5 trống), TCS3200, nút đồng bộ FIFO & nhả cờ riêng", changeNote: "Đã bổ sung nút PS2 đồng bộ hàng đợi & nút nhả cờ riêng trên dock", status: "CHỐT", unmetGates: ["CG-8"], fabricationType: "purchased" },
];

export const PORT_BUDGET = [
  { port: "M1 / M2", mechanism: "Bánh lái trái / phải", hardware: "2× TT 1:48, bánh Ø65", role: "Lái vi sai (phanh êm ≥0,3 s, ≤2 m/s² khi tay duỗi)", status: "Đang dùng" },
  { port: "M3", mechanism: "Con lăn hút gầm", hardware: "1× TT 1:48, lõi Ø34 bọc cao su = Ø44", role: "Cuốn bóng qua khe 46 mm; tự ngắt + báo còi khi kẹt >3 s", status: "Đang dùng" },
  { port: "M4", mechanism: "Băng tải Racetrack", hardware: "1× TT 1:48 + 4 puli Ø20", role: "Băng ~0,2 m/s đưa bóng tới trạm chờ (~2,1 s/vòng nếu R=25)", status: "Đang dùng" },
  { port: "S1", mechanism: "Duỗi / thụt tay 3 đoạn", hardware: "MG996R 180° + pinion r=14 + cáp 2:1", role: "Thò thụt 185→460 mm (khóa cứng L-theo-góc: ≤440 @+11°, ≤366 @−35°)", status: "Đang dùng" },
  { port: "S2", mechanism: "Nghiêng tay (4:1 THẬT)", hardware: "MG996R 180° + Z12→Z48 (m=1,25)", role: "Góc −35°…+15°; kiểm stall thật V-9 (dự phòng 5:1 nếu cần)", status: "Đang dùng" },
  { port: "S3", mechanism: "Kẹp 2 ngón rãnh V kép", hardware: "SG90 180° (ngón 28 mm, rộng 40 mm)", role: "Gắp Ø40 & cờ Ø10 (~12 N); khóa nhả cờ chỉ mở khi L≥430 & +11°±3°", status: "Đang dùng" },
  { port: "S4", mechanism: "Ngón chặn trạm chờ", hardware: "SG90 180°", role: "KHÔNG mở khi tay trong trạm; mở ~1 s nhả đúng 1 bóng vào trạm", status: "Đang dùng" },
  { port: "S5", mechanism: "DỰ PHÒNG (để trống)", hardware: "SG90 dự phòng", role: "Chưa giao việc; KHÔNG tự thêm cảm biến/công tắc khi chưa họp", status: "Dự phòng" },
  { port: "IO0/IO1 + IO4", mechanism: "Cảm biến màu cửa hút", hardware: "TCS3200 (GY-31) đọc ngang 15±2 mm", role: "Đọc 2 lần/bóng đồng ý mới ghi FIFO; lệch → 'không rõ' + còi dài", status: "Đang dùng" },
  { port: "Buzzer / PS2", mechanism: "Còi báo & 2 nút PS2 riêng", hardware: "Buzzer + nút Sync FIFO + nút Nhả cờ", role: "Cam 1 bíp / xanh 2 bíp / lỗi dài; nút nhả cờ tách khỏi nút thả bóng", status: "Đang dùng" },
];

/** Bảng bản vẽ cắt laser DXF/SVG (CG-3, P0-02, P0-11) */
export const LASER_SHEETS: LaserSheetSpec[] = [
  {
    id: "sheet_c01_1",
    partCode: "C01-1",
    name: "Sàn bụng chính (có 4 ô khoét puli & rãnh dốc)",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 240,
    heightMm: 222,
    quantity: 1,
    toleranceText: "±0,5 mm",
    kerfStatus: "Kerf laser: CHƯA ĐO trên máy thật (cắt mẫu thử 20×20 mm trước)",
    holes: [
      { label: "M3-FL", xMm: 15, yMm: 15, diameterMm: 3.2 },
      { label: "M3-FR", xMm: 225, yMm: 15, diameterMm: 3.2 },
      { label: "M3-ML", xMm: 15, yMm: 110, diameterMm: 3.2 },
      { label: "M3-MR", xMm: 225, yMm: 110, diameterMm: 3.2 },
      { label: "M3-RL", xMm: 15, yMm: 205, diameterMm: 3.2 },
      { label: "M3-RR", xMm: 225, yMm: 205, diameterMm: 3.2 },
      { label: "Puli-L1F", xMm: 120, yMm: 104, diameterMm: 0, rectW: 44, rectH: 24 },
      { label: "Puli-L1R", xMm: 120, yMm: 180, diameterMm: 0, rectW: 44, rectH: 24 },
      { label: "Puli-L2R", xMm: 170, yMm: 180, diameterMm: 0, rectW: 44, rectH: 24 },
      { label: "Puli-L2F", xMm: 170, yMm: 38, diameterMm: 0, rectW: 44, rectH: 24 },
    ],
    assemblyNote: "Mặt dưới sàn đặt Z=46 mm; cạnh trước vát 30° nối C01-5.",
    status: "CHỐT",
  },
  {
    id: "sheet_c01_4",
    partCode: "C01-4",
    name: "Hai má hông trước + lỗ ổ trục Ø6,4",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 260,
    heightMm: 62,
    quantity: 2,
    toleranceText: "±0,5 mm",
    kerfStatus: "Kerf laser: CHƯA ĐO trên máy thật",
    holes: [
      { label: "Truc-M3", xMm: 15, yMm: 22, diameterMm: 6.4 },
      { label: "M3-1", xMm: 50, yMm: 27, diameterMm: 3.2 },
      { label: "M3-2", xMm: 128, yMm: 27, diameterMm: 3.2 },
      { label: "M3-3", xMm: 210, yMm: 27, diameterMm: 3.2 },
      { label: "M3-4", xMm: 248, yMm: 27, diameterMm: 3.2 },
    ],
    assemblyNote: "Lỗ Ø6,4 tại (Y=15, Z=46) lắp trục thép con lăn Ø6×224.",
    status: "CHỐT",
  },
  {
    id: "sheet_c01_3",
    partCode: "C01-3",
    name: "Dầm vát trước (đặt Z=72–82) & Cánh tường sau C01-2",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 220,
    heightMm: 66,
    quantity: 1,
    toleranceText: "±0,5 mm",
    kerfStatus: "Kerf laser: CHƯA ĐO trên máy thật",
    holes: [
      { label: "M3-L1", xMm: 12, yMm: 11, diameterMm: 3.2 },
      { label: "M3-R1", xMm: 208, yMm: 11, diameterMm: 3.2 },
      { label: "M3-L2", xMm: 25, yMm: 52, diameterMm: 3.2 },
      { label: "M3-R2", xMm: 195, yMm: 52, diameterMm: 3.2 },
    ],
    assemblyNote: "Dầm đặt Z=72–82 hở 4 mm trên đỉnh con lăn Ø44.",
    status: "CHỐT",
  },
  {
    id: "sheet_c04_1",
    partCode: "C04-1..3",
    name: "Tấm dốc 30°, 2 tường dốc & 2 cánh phễu gom bóng",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 110,
    heightMm: 140,
    quantity: 1,
    toleranceText: "±0,5 mm",
    kerfStatus: "Khía chống lăn ngược C04-4 để tham số chờ V-C1",
    holes: [
      { label: "M3-D1", xMm: 12, yMm: 20, diameterMm: 3.2 },
      { label: "M3-D2", xMm: 98, yMm: 20, diameterMm: 3.2 },
      { label: "M3-D3", xMm: 12, yMm: 115, diameterMm: 3.2 },
      { label: "M3-D4", xMm: 98, yMm: 115, diameterMm: 3.2 },
    ],
    assemblyNote: "Đầu dốc ngang sàn Z=0 tại Y=40; phễu & tường lùi sau con lăn.",
    status: "CHỐT",
  },
  {
    id: "sheet_c05_u",
    partCode: "C05-2..4/6",
    name: "Vách rãnh Làn 1/2, Nắp Mica trong & Sàn cua U [R=25 ĐÃ CHỐT]",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 196,
    heightMm: 170,
    quantity: 1,
    toleranceText: "±0,5 mm",
    kerfStatus: "Sàn/vách cua U dùng R=25, Y=210 ĐÃ CHỐT (02/12/2026)",
    holes: [
      { label: "TCS-Win", xMm: 28, yMm: 54, diameterMm: 0, rectW: 28, rectH: 28 },
      { label: "M3-N1", xMm: 10, yMm: 12, diameterMm: 3.2 },
      { label: "M3-N2", xMm: 186, yMm: 12, diameterMm: 3.2 },
      { label: "M3-N3", xMm: 10, yMm: 155, diameterMm: 3.2 },
      { label: "M3-N4", xMm: 186, yMm: 155, diameterMm: 3.2 },
    ],
    assemblyNote: "Cửa sổ TCS-Win tại Y=146, Z=80 để TCS3200 đọc ngang 15±2 mm. Nắp cách C14 6 mm. R=25 ĐÃ CHỐT (02/12/2026).",
    status: "CHỐT",
  },
  {
    id: "sheet_c07_1",
    partCode: "C07-1/3",
    name: "Hai trụ tháp sau (khe 58 mm) & Thanh giằng chéo",
    material: "Formex 10 mm",
    thicknessMm: 10,
    widthMm: 140,
    heightMm: 192,
    quantity: 2,
    toleranceText: "±0,5 mm",
    kerfStatus: "Kerf laser: CHƯA ĐO trên máy thật",
    holes: [
      { label: "O-Truc-S2", xMm: 20, yMm: 154, diameterMm: 16.0 },
      { label: "M3-B1", xMm: 10, yMm: 14, diameterMm: 3.2 },
      { label: "M3-B2", xMm: 32, yMm: 14, diameterMm: 3.2 },
      { label: "M3-G1", xMm: 95, yMm: 25, diameterMm: 3.2 },
      { label: "M3-G2", xMm: 95, yMm: 140, diameterMm: 3.2 },
    ],
    assemblyNote: "Lỗ Ø16 lắp bạc đạn 606ZZ tại tâm (Y=235, Z=210); toàn bộ trụ nằm trong Y≤256.",
    status: "CHỐT",
  },
  {
    id: "sheet_c14_1",
    partCode: "C14-1",
    name: "Khay mạch ThingBot — 4 rãnh trượt 30 mm (±15 mm, chờ V-1)",
    material: "Mica 5 mm",
    thicknessMm: 5,
    widthMm: 76,
    heightMm: 110,
    quantity: 1,
    toleranceText: "±0,5 mm",
    kerfStatus: "KHÔNG khoan lỗ cố định trước khi đo thật mạch ThingBot (V-1)",
    holes: [
      { label: "Slot-FL", xMm: 14, yMm: 22, diameterMm: 3.4, slotLengthMm: 30 },
      { label: "Slot-FR", xMm: 62, yMm: 22, diameterMm: 3.4, slotLengthMm: 30 },
      { label: "Slot-RL", xMm: 14, yMm: 88, diameterMm: 3.4, slotLengthMm: 30 },
      { label: "Slot-RR", xMm: 62, yMm: 88, diameterMm: 3.4, slotLengthMm: 30 },
    ],
    assemblyNote: "4 rãnh trượt dài 30 mm rộng 3,4 mm cho phép xê dịch ±15 mm theo mạch thật V-1.",
    status: "CHƯA ĐO",
  },
];

/** Danh sách chi tiết PETG in 3D & xuất STL (CG-4, P0-03, P2-09) */
export const PETG_STL_LIST: PetgStlSpec[] = [
  { id: "stl_c03_1", partCode: "C03-1/3", moduleId: "c03_intake_roller", name: "Lõi con lăn Ø34×196 & rãnh định vị cao su", quantity: 1, dimensionsMm: "Ø34 × 196 mm", infillPct: 30, orientation: "Đứng dọc trục Z (brim 6 mm)", support: "Không cần", minBedMm: "200×200×210 mm", note: "Bọc thêm ống cao su 5 mm/bên để đạt Ø44 tổng", status: "CHỐT" },
  { id: "stl_c03_5", partCode: "C03-5", moduleId: "c03_intake_roller", name: "Gối trục con lăn X=20/220 (lắp bạc đạn 606ZZ)", quantity: 2, dimensionsMm: "10 × 28 × 28 mm", infillPct: 45, orientation: "Nằm phẳng theo lỗ trục", support: "Không cần", minBedMm: "150×150 mm", note: "Mép trong đúng X=20/220 không lấn cửa hút", status: "CHỐT" },
  { id: "stl_c04_6", partCode: "C04-5/6", moduleId: "c04_ramp_sensor", name: "Gá & chụp che sáng TCS3200 đọc ngang 15 mm", quantity: 1, dimensionsMm: "26 × 40 × 38 mm", infillPct: 30, orientation: "Miệng chụp hướng lên", support: "Không cần", minBedMm: "150×150 mm", note: "In PETG đen mờ; chốt sau khi đo GY-31 thật (V-10)", status: "CHƯA ĐO" },
  { id: "stl_c05_5", partCode: "C05-5", moduleId: "c05_racetrack_belt", name: "Puli dẫn động băng tải Ø20×40 (lỗ trục Ø4)", quantity: 4, dimensionsMm: "Ø20 × 40 mm", infillPct: 40, orientation: "Đứng dọc trục", support: "Không cần", minBedMm: "150×150 mm", note: "Đủ 4 puli lọt 4 ô khoét sàn C01-1", status: "CHỐT" },
  { id: "stl_c06_3", partCode: "C06-3/4", moduleId: "c06_waiting_station", name: "Ngón chặn S4 & gá servo SG90 trạm chờ", quantity: 1, dimensionsMm: "44 × 24 × 16 mm", infillPct: 35, orientation: "Nằm phẳng", support: "Không cần", minBedMm: "150×150 mm", note: "Gá SG90 kiểm tra lại sau đo V-9", status: "CHƯA ĐO" },
  { id: "stl_c08_1", partCode: "C08-1", moduleId: "c08_tilt_gearbox_s2", name: "Bánh răng bị động S2 Z48 (mô-đun 1,25, tỉ số 4:1)", quantity: 1, dimensionsMm: "Ø62,5 × 8 mm", infillPct: 60, orientation: "Nằm phẳng mặt răng (4 wall)", support: "Không cần", minBedMm: "150×150 mm", note: "Đo độ rơ ăn khớp ≤0,3 mm trên mẫu in thật", status: "CHỐT" },
  { id: "stl_c08_2", partCode: "C08-2", moduleId: "c08_tilt_gearbox_s2", name: "Pinion chủ động S2 Z12 (mô-đun 1,25)", quantity: 1, dimensionsMm: "Ø17,5 × 8 mm", infillPct: 80, orientation: "Nằm phẳng (4 wall)", support: "Không cần", minBedMm: "150×150 mm", note: "Ăn khớp Z48 tâm cách 37,5 mm", status: "CHỐT" },
  { id: "stl_c09_1", partCode: "C09-1/2", moduleId: "c09_arm_stage1", name: "Ống hộp tay Đoạn 1 (44×38, dài 180) + Pinion S1 r=14", quantity: 1, dimensionsMm: "180 × 44 × 38 mm", infillPct: 35, orientation: "Nằm ngang dọc thớ chống uốn (3 wall)", support: "Hỗ trợ nhẹ khe rãnh trên", minBedMm: "200×200 mm (máy 180×180 không vừa!)", note: "Chốt 1 bộ số 44×38 thành 2,5 mm (lòng 39×33)", status: "CHỐT" },
  { id: "stl_c10_1", partCode: "C10-1/2", moduleId: "c10_arm_stage2", name: "Ống hộp tay Đoạn 2 (38×32, dài 180) + Thanh răng", quantity: 1, dimensionsMm: "180 × 38 × 32 mm", infillPct: 35, orientation: "Nằm ngang dọc thớ (3 wall)", support: "Không cần", minBedMm: "200×200 mm", note: "Khe trượt 0,50 mm/bên; thử độ trượt mẫu in thật", status: "CHỐT" },
  { id: "stl_c11_1", partCode: "C11-1/2", moduleId: "c11_arm_stage3", name: "Ống hộp tay Đoạn 3 PETG (32×26, dài 180) + Cổ hạ 25", quantity: 1, dimensionsMm: "186 × 32 × 42 mm", infillPct: 35, orientation: "Nằm ngang dọc thớ (3 wall)", support: "Hỗ trợ dưới cổ hạ 25 mm", minBedMm: "200×200 mm", note: "Khe trượt 0,50 mm/bên; cân thật V-C8", status: "CHỐT" },
  { id: "stl_c12_1", partCode: "C12-1..3", moduleId: "c12_gripper_s3", name: "Cụm kẹp 2 ngón rãnh V kép S3 (ngón 28 mm, rộng 40 mm)", quantity: 1, dimensionsMm: "42 × 40 × 44 mm", infillPct: 45, orientation: "Nằm phẳng mặt bánh răng", support: "Không cần", minBedMm: "150×150 mm", note: "Bắt buộc thử V-C4 gắp bóng Ø40 10/10 lần", status: "CHỐT" },
];

/** BOM GIÁ THẬT TỪNG MÓN (VND — theo R-C10, món chưa có giá ghi null / "chưa có giá") */
export const BOM_ITEMS: BomItem[] = [
  { id: "b01", code: "C01/C04/C07", name: "Tấm Formex 10 mm khổ 600×800 mm (cắt laser khung, dốc, tháp)", category: "Khung cắt laser", material: "Formex 10 mm", dimensions: "600×800×10 mm", qty: 1, unit: "tấm", unitPriceVnd: 115000, priceNote: "Giá vật tư tham khảo VN 2026" },
  { id: "b02", code: "C05/C14", name: "Tấm Mica trong 5 mm khổ 400×600 mm (vách, nắp soi màu, khay trượt)", category: "Khung cắt laser", material: "Mica 5 mm", dimensions: "400×600×5 mm", qty: 1, unit: "tấm", unitPriceVnd: 145000, priceNote: "Giá vật tư tham khảo VN 2026" },
  { id: "b03", code: "LASER", name: "Công cắt laser CNC tấm Formex 10 mm + Mica 5 mm", category: "Khung cắt laser", material: "Dịch vụ CNC", dimensions: "7 tấm DXF", qty: 1, unit: "gói", unitPriceVnd: null, priceNote: "Chưa có giá — báo giá theo xưởng địa phương" },
  { id: "b04", code: "PETG", name: "Nhựa in 3D PETG (cuộn 1 kg — in 3 ống tay, Z48/Z12, kẹp, puli, lõi)", category: "In 3D PETG", material: "PETG 1,75 mm", dimensions: "~480 g dùng thực", qty: 1, unit: "cuộn 1 kg", unitPriceVnd: 260000, priceNote: "Giá thị trường VN 2026" },
  { id: "b05", code: "M1..M4", name: "Động cơ giảm tốc TT 1:48 (trục D đôi) + 2 bánh Ø65×26", category: "Động cơ & Servo", material: "Thing Edges / TT", dimensions: "4 động cơ + 2 bánh", qty: 4, unit: "cái", unitPriceVnd: 32000, priceNote: "Đủ ngân sách 4/4 TT" },
  { id: "b06", code: "S1/S2", name: "Servo MG996R 180° bánh răng kim loại (duỗi S1 & nghiêng S2)", category: "Động cơ & Servo", material: "MG996R", dimensions: "40,5×20×40,7 mm", qty: 2, unit: "cái", unitPriceVnd: 85000, priceNote: "Bắt buộc kiểm stall & 180° tại V-9" },
  { id: "b07", code: "S3/S4/S5", name: "Servo SG90 180° (kẹp S3, chặn S4, S5 dự phòng)", category: "Động cơ & Servo", material: "SG90", dimensions: "22,5×12,2×22,8 mm", qty: 3, unit: "cái", unitPriceVnd: 28000, priceNote: "S5 để trống dự phòng theo §C.4" },
  { id: "b08", code: "C14-TB", name: "Mạch điều khiển ThingBot (Core ESP32-C3 + Shield + tay PS2)", category: "Điện tử & Pin", material: "Thing Edges", dimensions: "Đo thật tại V-1", qty: 1, unit: "bộ", unitPriceVnd: null, priceNote: "Chưa có giá — mua bắt buộc từ Thing Edges" },
  { id: "b09", code: "C04-TCS", name: "Cảm biến màu TCS3200 (module GY-31)", category: "Điện tử & Pin", material: "GY-31", dimensions: "31×31 mm", qty: 1, unit: "cái", unitPriceVnd: 65000, priceNote: "Đọc ngang 15±2 mm" },
  { id: "b10", code: "C14-BAT", name: "Pin Li-ion 18650 (2 cell 2S 7,4V/8,4V) + hộp pin + công tắc + còi", category: "Điện tử & Pin", material: "18650 + phụ kiện", dimensions: "2 cell + đế 2S", qty: 1, unit: "bộ", unitPriceVnd: 155000, priceNote: "Đúng luật 2 cell 18650" },
  { id: "b11", code: "C03-RUB", name: "Ống/tấm cao su bọc con lăn dày 5 mm + dây đai PVC băng tải + dây đai M3", category: "Vật tư cơ khí & Ốc M3", material: "Cao su + PVC + PTFE", dimensions: "Bọc Ø34→Ø44 + đai vòng kín ~946 mm (LỆNH 04: 2×441,71 + π×20, ước tính chờ V-C3; số cũ 'đai 450 mm' không rõ là đại lượng nào — 441,71 mm là đường bóng, không phải chu vi đai)", qty: 1, unit: "bộ", unitPriceVnd: 95000, priceNote: "Gồm băng trượt PTFE 0,3 mm cho tay" },
  { id: "b12", code: "HW-M3", name: "Trục thép Ø6 (2 đoạn), trục Ø4 (4 đoạn), bạc đạn 606ZZ ×4, bộ ốc vít M3×10/12/16/20/30 + ecu cài (60 bộ) + bi đỡ sau ×2", category: "Vật tư cơ khí & Ốc M3", material: "Inox 304 / Thép", dimensions: "Đủ 56 mảnh", qty: 1, unit: "bộ", unitPriceVnd: 120000, priceNote: "Bổ sung đủ ốc M3 theo tọa độ DXF" },
];

export const SCORING_TABLE = [
  { task: "Cắm cờ đỉnh núi (làm đầu tiên)", method: "L_gốc=431 (+12 tâm cờ=443), +10,3° → S3 mở rơi vào lỗ Ø45", points: "20đ → 40đ" },
  { task: "5 bóng cam → Khu Chữa Cháy", method: "Tay thụt ngắn 185–250, thả Z thấp", points: "25đ (5×5đ)" },
  { task: "1 bóng xanh → Rãnh R1 (CAD Z=5)", method: "L=308,2, S2=−30,7° (điểm kẹp = tâm bóng, thả đúng tâm rãnh)", points: "5đ" },
  { task: "1 bóng xanh → Rãnh R2 (CAD Z=80)", method: "L=319,8, S2=−15,0° (điểm kẹp = tâm bóng, thả đúng tâm rãnh)", points: "10đ" },
  { task: "1 bóng xanh → Rãnh R3 (CAD Z=110)", method: "L=356,4, S2=−8,6° (điểm kẹp = tâm bóng, võng ≤5 mm)", points: "15đ" },
  { task: "Tổng Robot Mẫu C (Lượt 1 đầy)", method: "Hệ số ×1,00 (hoãn leo theo §C.6)", points: "95đ" },
  { task: "Tổng Trận (Liên minh 2 lượt × 60đ)", method: "95đ + 120đ = 215đ (Upside lượt 2: 235–255đ)", points: "215đ" },
];

export const TIMELINE_180S = [
  { step: "Đặt cờ đỉnh núi", durationS: 20, color: "#0284c7" },
  { step: "Hút lượt 1 (8 bóng)", durationS: 30, color: "#f97316" },
  { step: "Đặt 8 bóng lượt 1", durationS: 25, color: "#16a34a" },
  { step: "Chạy về đống bóng", durationS: 10, color: "#64748b" },
  { step: "Hút lượt 2", durationS: 30, color: "#fb923c" },
  { step: "Đặt bóng lượt 2", durationS: 25, color: "#22c55e" },
  { step: "Đệm / xử lý sự cố", durationS: 40, color: "#94a3b8" },
];

export const VERIFICATION_GATES: VerificationGateItem[] = [
  { code: "V-29", priority: "P0", title: "Đo vị trí lỗ cờ thật trên cả 4 núi (9 hạng)", toolAndMethod: "Thước cuộn + thước kẹp đo 4 hướng chân núi, Ø lỗ, sâu lỗ, Z đỉnh", criteria: "Lỗ 195–214 mm vuông góc, Ø45, sâu ≥30 mm; nếu >237 mm PHẢI tính lại toàn bộ tay cờ.", blocksCutting: true, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-1", priority: "P0", title: "Đo kích thước thật mạch ThingBot", toolAndMethod: "Thước kẹp đo L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng", criteria: "Hiện giữ khay rãnh trượt 30 mm (±15 mm); KHÔNG khoan lỗ cố định trước khi đo xong.", blocksCutting: true, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C1", priority: "P0", title: "Thử hút gầm thực tế với đống 20 bóng (con lăn bọc cao su)", toolAndMethod: "Mockup khe gầm 46 mm + con lăn cao su Ø44 ăn mép đống 1 & 2 lớp", criteria: "20/20 bóng vào rãnh, kẹt 0, không lăn ngược (chốt khía C04-4), xe không bênh bánh >10 mm.", blocksCutting: true, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C2", priority: "P0", title: "Thử đọc màu FIFO trên 20 bóng lăn liên tục", toolAndMethod: "10 cam + 10 xanh lăn qua TCS3200 đọc ngang 15±2 mm ở ~0,2 m/s (sau chuẩn V-10)", criteria: "≥19/20 đúng mỗi màu, 2 lần đọc đồng ý ≥19/20; trượt → dừng-đọc 0,5 s/bóng.", blocksCutting: true, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-2 / V-3", priority: "P0", title: "Đo điện áp cổng TT ở 8,4 V & kích thước động cơ TT thật", toolAndMethod: "Đồng hồ VOM + thước kẹp đo thân, trục, mẫu lỗ TT & vị trí Y trục bánh", criteria: "Chốt nhánh tốc độ A (0,58 m/s) hay B (0,44 m/s) và chốt lỗ gá TT C02-2 / C05-7.", blocksCutting: true, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-9", priority: "P1", title: "Đo kích thước & mô-men stall thật MG996R / SG90", toolAndMethod: "Cân treo kéo tay đòn đo stall thật @6V + kiểm tra 180°/360°", criteria: "Nếu stall MG996R <9,4 kg·cm → BẮT BUỘC tăng giảm tốc S2 lên 5:1 (3,43 kg·cm).", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C3", priority: "P1", title: "Thử mockup cua U băng tải (CHỜ DUYỆT R=25, Y=210)", toolAndMethod: "Cắt mockup cua U Formex rãnh 44 mm, chạy 20 bóng qua toàn tuyến", criteria: "0/20 bóng kẹt/văng ở cua (lưu ý mép trong r=3 mm); trượt → đổi băng thẳng 5–6 bóng.", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C4", priority: "P1", title: "Thử gắp bóng Ø40 ở trạm chờ bằng ngón ngắn ≤30 mm", toolAndMethod: "Lắp kẹp ngón 28 mm (rộng 40 mm) gắp 10 quả liên tiếp có S4 chặn", criteria: "10/10 lần gắp chắc không làm lệch hàng đợi; KHÔNG kéo dài ngón quá 36 mm.", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C6", priority: "P1", title: "Đo độ võng đầu tay & độ trượt mẫu in PETG (0,5 mm/bên)", toolAndMethod: "Thước đo võng tại R3 (L=356,4) và cắm cờ (L=431, điểm kẹp) mang tải thật", criteria: "Võng ≤5 mm ở R3; lệch ngang ≤7,5 mm ở cờ; trượt êm không kẹt ở khe 0,50 mm/bên.", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-C8 / V-C9", priority: "P1", title: "Cân điện tử tay+kẹp (V-C8) & đo CoG Z + phanh êm (V-C9)", toolAndMethod: "Cân điện tử từng cụm + thử chạy cán 1 bóng & phanh êm ≥0,3 s", criteria: "Tay+kẹp ≤0,70 kg (khuyến nghị ≤0,60 kg), CoG Z ≤170 mm, không lật khi phanh ≤2 m/s².", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
  { code: "V-30", priority: "P0", title: "Thử cắm cờ 5/5 trên núi thật (đế Ø30 vào lỗ Ø45)", toolAndMethod: "Căn vuông góc chân núi, chạy S2=+10,3°, duỗi tay, bấm nút nhả cờ S3 riêng", criteria: "5/5 lần đế Ø30 lọt lỗ Ø45, cột nghiêng ≤26,6° (đạt ≤45° luật).", blocksCutting: false, measuredStatus: "CHƯA ĐO THẬT" },
];

/** Trình tự lắp ráp 10 bước — đã tách riêng C09, C10, C11, C12 + dụng cụ & ốc từng bước (§6.4, P1-06) */
export const ASSEMBLY_STAGES = [
  {
    stage: 1,
    title: "Bước 1: Ghép khung gầm & sàn bụng Z=46 mm (C01)",
    moduleIds: ["c01_chassis"],
    tools: "Tua vít lục giác M3, thước kẹp, keo dán Formex (tùy chọn)",
    fasteners: "20× vít M3×16 + 20× ecu cài vào đúng tọa độ lỗ DXF C01-1/2/3/4",
    instructions:
      "Ghép sàn bụng C01-1 (có sẵn 4 ô khoét puli), 2 má hông C01-4 (có lỗ Ø6,4), cánh tường sau C01-2 và dầm vát trước C01-3 tại Z=72–82. Vát mép bụng trước C01-5 đúng 30°.",
    checkTip: "Đặt bóng Ø40 dưới sàn bụng: phải lăn tự do với khe hở trên đỉnh bóng đúng 6 mm.",
  },
  {
    stage: 2,
    title: "Bước 2: Lắp cụm lái M1/M2 & con lăn cao su M3 (C02, C03)",
    moduleIds: ["c02_drivetrain", "c03_intake_roller"],
    tools: "Tua vít M3, cờ lê 5,5 mm, thước đo phủ bì 300 mm",
    fasteners: "4× M3×30 (gá TT lái), 4× M3×12 (gối C03-5), 2× bạc đạn 606ZZ",
    instructions:
      "Gắn 2 TT lái M1/M2 dưới sàn (Z≤45,5 mm) và 2 bánh Ø65 ngoài khung (rộng 292 mm). Luồn trục Ø6×224 qua lỗ Ø6,4 trên má C01-4, lắp lõi Ø34 bọc cao su 5 mm (=Ø44) và gối tại X=20/220, lắp M3 + dây đai bên trái ngoài dầm.",
    checkTip: "Quay con lăn bằng tay: quét đúng Ø44 không chạm dầm C01-3; phủ bì bánh đúng 292 mm (≤295 worst).",
  },
  {
    stage: 3,
    title: "Bước 3: Dốc 30°, TCS3200 đọc ngang 15 mm & Racetrack M4 (C04, C05)",
    moduleIds: ["c04_ramp_sensor", "c05_racetrack_belt"],
    tools: "Tua vít M3, tua vít M2,5, thước đo 15 mm",
    fasteners: "16× M3×12/16, 4× M2,5 (GY-31), 4× trục Ø4 (puli Ø20)",
    instructions:
      "Lắp tấm dốc C04-1 (mép trước đúng Z=0 tại Y=40), 2 tường & phễu lùi sau con lăn. Gắn hộp TCS3200 nhìn NGANG qua cửa sổ vách trái cách mặt bóng 15±2 mm. Lắp 4 puli Ø20 vào 4 ô khoét sàn, vách làn cao 48 mm, nắp Mica 5 mm và M4 trước trụ phải.",
    checkTip: "Kiểm cua U (đề xuất R=25, Y=210 chờ duyệt) không chạm tường sau; kiểm khoảng cách mắt TCS3200–bóng = 15 mm.",
  },
  {
    stage: 4,
    title: "Bước 4: Trạm chờ S4 & Tháp trụ sau khe 58 mm (C06, C07)",
    moduleIds: ["c06_waiting_station", "c07_rear_tower"],
    tools: "Tua vít M3, tua vít M2, ê-ke vuông 90°",
    fasteners: "16× M3×12/20, 2× M2 (SG90 S4), 2× bạc đạn 606ZZ",
    instructions:
      "Lắp đế/vách trạm chờ tại (170, 60) và servo SG90 S4. Dựng 2 trụ tháp sau C07-1 (trong Y≤256, khe giữa đúng 58 mm X=141–199) bắc cầu trên cao vượt qua cua U, lắp thanh giằng chéo C07-3 bên phải ngoài nắp Mica.",
    checkTip: "Đo tâm ổ bi 606ZZ đạt đúng (170, 235, 210) ±0,5 mm và thanh giằng không chạm nắp Mica.",
  },
  {
    stage: 5,
    title: "Bước 5: Hộp giảm tốc S2 4:1 Z12→Z48 (C08)",
    moduleIds: ["c08_tilt_gearbox_s2"],
    tools: "Tua vít M3, chốt khóa trục, thước lá kiểm khe răng",
    fasteners: "4× M3×16, 1× chốt ngang M3, trục thép Ø6",
    instructions:
      "Lắp MG996R S2 vào gá trong khe trụ (Y≤256), gắn pinion Z12 (r=7,5 mm) và bánh bị động Z48 (r=30,0 mm, tâm cách 37,5 mm, tỉ số thực 4,0:1), đóng nắp hộp số gọn trong Y≤258.",
    checkTip: "Kiểm độ rơ ăn khớp ≤0,3 mm, không bó răng; xác nhận góc quay không tải đạt −35°…+15°.",
  },
  {
    stage: 6,
    title: "Bước 6: Lắp Tay Đoạn 1 (44×38) & Servo S1 tâm X=170 (C09)",
    moduleIds: ["c09_arm_stage1"],
    tools: "Tua vít M3, giũa mịn dọn ba-via PETG",
    fasteners: "6× M3×12, 2× puli cáp 2:1 ngoài vách phải",
    instructions:
      "Gắn ống hộp Đoạn 1 (44×38, thành 2,5 mm) lên trục bánh bị động Z48. Lắp servo MG996R S1 đúng tâm X=170 (nằm gọn trong khe 58 mm) kèm pinion r=14 mm ăn khớp qua rãnh khoét mặt trên.",
    checkTip: "Nghiêng thử toàn dải −35°…+15°: S1 tuyệt đối không chạm trụ trái/phải C07.",
  },
  {
    stage: 7,
    title: "Bước 7: Lồng Tay Đoạn 2 (38×32) & Thanh răng (C10)",
    moduleIds: ["c10_arm_stage2"],
    tools: "Dao cắt băng PTFE 0,3 mm, thước lá 0,5 mm",
    fasteners: "2× chốt cữ hành trình M3, dây cáp PE đồng bộ 2:1",
    instructions:
      "Dán dải PTFE 0,3 mm giảm ma sát, luồn ống hộp Đoạn 2 (38×32) vào lòng Đoạn 1 (39×33 → khe đúng 0,50 mm/bên). Căn thanh răng nằm gọn trong rãnh trên của Đoạn 1 và xỏ cáp đồng bộ 2:1 ra 2 puli ngoài vách.",
    checkTip: "Đẩy tay kéo ra/vào suốt hành trình: trượt mượt không kẹt, không chạm vách.",
  },
  {
    stage: 8,
    title: "Bước 8: Lồng Tay Đoạn 3 PETG (32×26) & Cổ hạ 25 mm (C11)",
    moduleIds: ["c11_arm_stage3"],
    tools: "Thước kẹp kiểm chồng lấn ≥40 mm, tua vít M3",
    fasteners: "4× M3×10 bắt mặt bích cổ tay",
    instructions:
      "Luồn ống hộp Đoạn 3 PETG (32×26) vào lòng Đoạn 2 (33×27 → khe 0,50 mm/bên), nối đầu cáp đồng bộ 2:1. Cổ tay hạ 25 mm gắn ở mặt đầu z=−185 mm nằm ngoài đầu Đoạn 1/2 khi cất.",
    checkTip: "Duỗi hết L=460 mm đo chồng lấn ≥40 mm mỗi khớp; thu về L=185 cổ tay không chạm đáy.",
  },
  {
    stage: 9,
    title: "Bước 9: Lắp Kẹp S3 ngón ngắn 28 mm, rộng 40 mm (C12)",
    moduleIds: ["c12_gripper_s3"],
    tools: "Tua vít M3, tua vít M2, cân điện tử kiểm V-C8",
    fasteners: "2× M3×14 trục 2 ngón, 2× vít M2 servo SG90",
    instructions:
      "Lắp servo SG90 S3 trực tiếp vào yoke rộng 40 mm (<44 mm), ăn khớp cặp bánh răng đồng bộ của 2 ngón rãnh V kép dài 28 mm (dán đệm cao su). Bắt cụm kẹp vào cổ tay hạ 25 mm.",
    checkTip: "Cân thật cụm C09–C12 (V-C8 ≤0,70 kg) và thử gắp bóng Ø40 tại trạm chờ 10/10 lần (V-C4).",
  },
  {
    stage: 10,
    title: "Bước 10: Mạch ThingBot rãnh ±15 mm, Pin 2S & Cờ (C14, C13)",
    moduleIds: ["c14_electronics", "c13_flag_assembly"],
    tools: "Tua vít M3, đồng hồ VOM kiểm nguồn 8,4 V, dây rút",
    fasteners: "4× trụ đồng M3×10 trên 4 rãnh 30 mm, dây rút pin 2S",
    instructions:
      "Gắn hộp pin 2S 18650 thấp tại (X=52, Y=194, Z=68) và khay Mica rãnh trượt 30 mm (cách nắp Mica C05 6 mm). Đấu đúng 4 TT + 4 servo (để trống S5) + TCS3200 + còi. Kẹp cột cờ Ø10 khít giữa 2 má kẹp S3, lá cờ quay vào trong khung.",
    checkTip: "Chạy kiểm tra bounding box R01 (cất & cắm cờ), liên động L-theo-góc, liên động S3 nhả cờ & S4 trạm chờ.",
  },
];

/**
 * TÍNH R01 TRỰC TIẾP TỪ HÌNH HỌC THẬT (KỂ CẢ NGÓN KẸP 28 MM, BÁNH XE, CON LĂN, CỜ)
 * Thống nhất 1 nguồn duy nhất giữa Live HUD và Bảng Audit (§4.3, P0-08, P1-03).
 */
export function computeLiveR01(
  requestedArmLengthMm: number,
  armTiltDeg: number,
  flagHoleDistanceMm: number = 204.5,
  hasFlagInGripper: boolean = true
): LiveR01Report {
  const { clampedL: armLengthMm, maxL, wasClamped } = clampSafeArmLength(
    requestedArmLengthMm,
    armTiltDeg
  );

  const rad = (armTiltDeg * Math.PI) / 180;
  const cosT = Math.cos(rad);
  const sinT = Math.sin(rad);

  // Đầu gốc cổ tay tại (Y, Z)
  const tipYMm = SPEC_C.armPivotY - armLengthMm * cosT;
  const tipZMm = SPEC_C.armPivotZ + armLengthMm * sinT;

  // Mặt trước nhất thật — LỆNH 04 (N-P0-03): lấy min của 3 điểm, KHÔNG chỉ mũi ngón.
  // - Góc má kẹp arm-local (y=−33, z=−(L+30)) — điểm trước nhất thật ở góc dương:
  //   jawFrontY = 235 − 33·sinθ − (L+30)·cosθ (ở +11° nó vươn xa hơn mũi ngón 8,3 mm).
  // - Góc thân servo S3 arm-local (y=0, z=−(L+25)) — điểm trước nhất thật ở góc âm
  //   (mũi ngón thật ở y=−32 nên KHÔNG bao giờ vươn xa nhất; công thức cũ dùng mũi ngón
  //   với y=0 đo thừa 2,6–3,0 mm ở R1/R2/R3): servoFrontY = 235 − (L+25)·cosθ.
  // - Con lăn hút Ø44 tại Y=15 -> mặt trước con lăn Y = 15 − 22 = −7 mm.
  // Khi có vươn tới cờ theo tham số V-29 lệch khỏi 204,5 mm:
  const v29ExtraMm =
    armLengthMm >= 420 ? Math.max(0, flagHoleDistanceMm - 204.5) : 0;
  const jawCornerFrontYMm =
    SPEC_C.armPivotY -
    33 * sinT -
    (armLengthMm + 30 + v29ExtraMm) * cosT;
  const servoCornerFrontYMm =
    SPEC_C.armPivotY - (armLengthMm + 25 + v29ExtraMm) * cosT;
  const rollerFrontYMm = SPEC_C.rollerY - SPEC_C.rollerDiameter / 2; // -7 mm
  const frontmostYMm = Math.min(0, rollerFrontYMm, jawCornerFrontYMm, servoCornerFrontYMm);
  // Mép sau nhất thật = max(khung 260, thân/bích servo S2 271) — N-P1-08, đo mesh.
  const rearmostYMm = Math.max(SPEC_C.chassisYMax, SPEC_C.s2RearmostY); // 271 mm

  const lengthNominalMm = Math.round((rearmostYMm - frontmostYMm) * 10) / 10;
  const lengthWorstMm =
    Math.round((lengthNominalMm + SPEC_C.worstCaseToleranceMm) * 10) / 10;

  const widthNominalMm = SPEC_C.totalWidthNominal; // 292 mm
  const widthWorstMm = widthNominalMm + SPEC_C.worstCaseToleranceMm; // 295 mm

  // Chiều cao thật — LỆNH 04: công thức cũ tipZ+74 đo thừa 25–41 mm so với mesh
  // (cất 284 vs mesh 258,9; cờ 361 vs mesh 319,6 — sai theo hướng an toàn nhưng sai bảng).
  // Công thức đúng = max 3 đỉnh thật (đã đối chiếu mesh: cất 258,9; cờ 319,6; khóa ~325):
  // - Đỉnh cột cờ khi đang kẹp: đếm từ gốc cờ (điểm kẹp) lên đỉnh cột +55 mm,
  //   cột nghiêng −10,3° so với tay: Z = 210 + 29,1·cosθ + (L+21,8)·sinθ.
  // - Đỉnh pinion S1 (tâm arm-local (0,34,−74), ngoài Ø30): Z = 210 + 34·cosθ + 74·sinθ + 15.
  // - Đỉnh tháp trụ sau C07: Z = 246 mm.
  // (Lá cờ không bao giờ cao hơn đỉnh cột; R3 còn lệch −2,2 mm do chi tiết chưa mô hình —
  //  không ảnh hưởng verdict vì giới hạn cao là 850 mm, biên >480 mm.)
  const flagTopZ = hasFlagInGripper
    ? SPEC_C.armPivotZ + 29.1 * cosT + (armLengthMm + 21.8) * sinT
    : -Infinity;
  const pinionTopZ = SPEC_C.armPivotZ + 34 * cosT + 74 * sinT + 15;
  const armTopZ = Math.max(246, pinionTopZ, flagTopZ);
  const heightNominalMm = Math.round(armTopZ);
  const heightWorstMm = heightNominalMm + SPEC_C.worstCaseToleranceMm;

  const isStowedPose = armLengthMm <= 192 && Math.abs(armTiltDeg) <= 3;

  const overlapPerJointMm = Math.round(
    (SPEC_C.armSegmentCount * SPEC_C.armSegmentLength - armLengthMm) / 2
  );
  const overlapOk = overlapPerJointMm >= SPEC_C.minOverlapPerJoint;

  const withinStowedR01 =
    widthWorstMm <= SPEC_C.r01StowedLimit.width &&
    lengthWorstMm <= SPEC_C.r01StowedLimit.length &&
    heightWorstMm <= SPEC_C.r01StowedLimit.height;

  const withinExtendedR01 =
    widthWorstMm <= SPEC_C.r01StowedLimit.width &&
    lengthWorstMm <= SPEC_C.r01ExtendedMaxSingleAxis &&
    heightWorstMm <= SPEC_C.r01StowedLimit.height;

  const r01Pass = isStowedPose ? withinStowedR01 : withinExtendedR01;

  // Khối lượng tay + kẹp (C09+C10+C11+C12) tính từ hình học
  const armIds = new Set([
    "c09_arm_stage1",
    "c10_arm_stage2",
    "c11_arm_stage3",
    "c12_gripper_s3",
  ]);
  const armAndGripperMassG = MODEL_C_MODULES.filter((m) => armIds.has(m.id)).reduce(
    (sum, m) => sum + m.massG,
    0
  );

  // Mô-men giữ tĩnh S2 theo tỉ số THỰC (Z48/Z12 = 4.0) — §4.4 Lệnh 02
  // Công thức thẩm định môi trường: dùng ngân sách worst-case 0,70 kg (CoG 45% L) + cờ 50g/80g tại đầu tay L
  const lM = (armLengthMm + SPEC_C.gripperPoleCenterAheadMm) / 1000;
  const cogArmM = 0.45 * lM * Math.max(0.25, cosT);
  const tipArmM = lM * Math.max(0.25, cosT);
  // Tải danh nghĩa theo ngân sách 0,70 kg để kiểm worst-case an toàn (không giấu biên mỏng!)
  const mBudgetKg = Math.max(armAndGripperMassG / 1000, 0.7);
  const tauNoFlagKgCm = (mBudgetKg * 9.81 * cogArmM) / 0.0981 / SPEC_C.s2GearRatioActual;
  const tauFlag50KgCm =
    ((mBudgetKg * 9.81 * cogArmM + 0.05 * 9.81 * tipArmM) / 0.0981) /
    SPEC_C.s2GearRatioActual;
  const tauFlag80KgCm =
    ((mBudgetKg * 9.81 * cogArmM + 0.08 * 9.81 * tipArmM) / 0.0981) /
    SPEC_C.s2GearRatioActual;

  const flagInterlock = checkFlagReleaseInterlock(armLengthMm, armTiltDeg);

  return {
    widthNominalMm,
    widthWorstMm,
    lengthNominalMm,
    lengthWorstMm,
    heightNominalMm,
    heightWorstMm,
    frontmostYMm: Math.round(frontmostYMm * 10) / 10,
    tipYMm: Math.round(tipYMm * 10) / 10,
    tipZMm: Math.round(tipZMm * 10) / 10,
    maxAllowedLMm: maxL,
    interlockClamped: wasClamped,
    overlapPerJointMm,
    overlapOk,
    isStowedPose,
    withinStowedR01,
    withinExtendedR01,
    r01Pass,
    widthMarginWorstMm: Math.round((SPEC_C.r01StowedLimit.width - widthWorstMm) * 10) / 10,
    lengthMarginWorstMm:
      Math.round(
        ((isStowedPose
          ? SPEC_C.r01StowedLimit.length
          : SPEC_C.r01ExtendedMaxSingleAxis) -
          lengthWorstMm) *
          10
      ) / 10,
    heightMarginWorstMm: Math.round((SPEC_C.r01StowedLimit.height - heightWorstMm) * 10) / 10,
    armAndGripperMassG,
    armMassBudgetOk: armAndGripperMassG <= SPEC_C.armMassBudgetG,
    s2GearRatioActual: SPEC_C.s2GearRatioActual,
    s2TorqueNoFlagKgCm: Number(tauNoFlagKgCm.toFixed(2)),
    s2TorqueWithFlag50KgCm: Number(tauFlag50KgCm.toFixed(2)),
    s2TorqueWithFlag80KgCm: Number(tauFlag80KgCm.toFixed(2)),
    s2TorqueOk: tauNoFlagKgCm <= SPEC_C.s2WorkingLimitKgCm,
    flagReleaseAllowed: flagInterlock.allowed,
    flagReleaseReason: flagInterlock.reason,
    cogZMm: 118, // Ước tính từ bố trí pin 2S thấp (Z=68); BẮT BUỘC kiểm thật V-C9 (≤170 mm)
  };
}

/**
 * Bảng kiểm R01 thống nhất cho TẤT CẢ 7 tư thế + tư thế khóa góc dương (L=440, +11°)
 * Tính bằng chính hàm computeLiveR01 (đo tới mặt trước nhất thật kể cả ngón kẹp 28 mm & con lăn)
 */
export function buildAllPosesR01Table(flagHoleDistanceMm: number = 204.5): MeasuredPoseR01[] {
  const rows: MeasuredPoseR01[] = POSE_PRESETS.map((p) => {
    const rep = computeLiveR01(
      p.armLengthMm,
      p.armTiltDeg,
      flagHoleDistanceMm,
      p.hasFlagInGripper
    );
    return {
      poseId: p.id,
      label: p.label,
      armLengthMm: p.armLengthMm,
      armTiltDeg: p.armTiltDeg,
      widthNominalMm: rep.widthNominalMm,
      lengthNominalMm: rep.lengthNominalMm,
      heightNominalMm: rep.heightNominalMm,
      widthWorstMm: rep.widthWorstMm,
      lengthWorstMm: rep.lengthWorstMm,
      heightWorstMm: rep.heightWorstMm,
      frontmostYMm: rep.frontmostYMm,
      rearmostYMm: Math.max(SPEC_C.chassisYMax, SPEC_C.s2RearmostY), // 271 mm (N-P1-08)
      limitText: rep.isStowedPose ? "≤ 300×300×850 mm" : "Mở rộng 1 chiều ≤ 500 mm",
      marginWorstMm: `${rep.widthMarginWorstMm} / ${rep.lengthMarginWorstMm} / ${rep.heightMarginWorstMm} mm`,
      pass: rep.r01Pass,
      note: p.briefComparison,
    };
  });

  // Bổ sung tư thế khóa góc dương (P0-09: L=433 @ +11° — khóa cứng Lệnh 04, N-P0-03.
  // L=440 cũ FAIL R01 thật (mesh 503,7/worst 506,7 > 500); L_max thật ở +11° là 433,2 mm.)
  const posLock = computeLiveR01(433, 11, flagHoleDistanceMm, true);
  rows.push({
    poseId: "positive_lock_test",
    label: "Khóa góc dương (L_max=433, S2=+11°)",
    armLengthMm: 433,
    armTiltDeg: 11,
    widthNominalMm: posLock.widthNominalMm,
    lengthNominalMm: posLock.lengthNominalMm,
    heightNominalMm: posLock.heightNominalMm,
    widthWorstMm: posLock.widthWorstMm,
    lengthWorstMm: posLock.lengthWorstMm,
    heightWorstMm: posLock.heightWorstMm,
    frontmostYMm: posLock.frontmostYMm,
    rearmostYMm: Math.max(SPEC_C.chassisYMax, SPEC_C.s2RearmostY),
    limitText: "Mở rộng 1 chiều ≤ 500 mm",
    marginWorstMm: `${posLock.widthMarginWorstMm} / ${posLock.lengthMarginWorstMm} / ${posLock.heightMarginWorstMm} mm`,
    pass: posLock.r01Pass,
    note: "Liên động cứng khóa L≤433 khi S2≥+11° (L_max thật 433,2 mm ở +11°); L=440 cũ FAIL mesh 503,7 mm.",
  });

  return rows;
}

export const TOTAL_ROBOT_MASS_G = MODEL_C_MODULES.reduce(
  (sum, m) => sum + m.massG,
  0
);

/**
 * BẢNG KIỂM R01 Ở 3 TƯ THẾ (SpecsAndCalibrationDrawer tab "R01 & Tay" dùng trực tiếp).
 * Nguồn số: buildAllPosesR01Table() → computeLiveR01() — đo từ ĐIỂM TRƯỚC NHẤT THẬT
 * (góc má kẹp arm-local y=−33 / mũi ngón Lf=28 mm, con lăn Ø44 tới Y=−7, bánh xe rộng
 * 292 mm; mép sau nhất max(260, 271) — thân/bích servo S2), worst-case ±3 mm.
 * 3 tư thế đúng tiêu đề bảng: (1) Cất R01, (2) Cắm cờ, (3) Khóa góc dương L=433 @ +11°
 * (tư thế khóa chứng minh liên động L-theo-góc: L=440 cũ FAIL mesh thật 503,7/worst 506,7).
 * Số đã kiểm chứng lại bằng đo mesh thật độc lập 02/12/2026 (LỆNH 04, xem BUILD_NOTES §11):
 * - Cất: danh nghĩa 292×278,0×259, worst 295×281,0×262, biên 5 / 19,0 / 588 mm — ĐẠT.
 * - Cắm cờ (L=431, +10,3°): danh nghĩa 292×495,5×320, worst 295×498,5×323, biên 5 / 1,5 / 527 mm — ĐẠT.
 * - Khóa góc dương (L=433, +11°): danh nghĩa 292×496,8×325, worst 295×499,8×328, biên 5 / 0,2 / 522 mm — ĐẠT.
 * Mọi kích thước cắm cờ đều CÓ ĐIỀU KIỆN theo V-29 (lỗ CAD danh nghĩa 204,5 mm, CHỜ ĐO thật).
 */
export interface R01PoseAuditRow {
  pose: string;
  result: string;
  nominal: string;
  worstCase: string;
  margin: string;
  note: string;
}

export const R01_POSE_AUDIT: R01PoseAuditRow[] = (() => {
  const table = buildAllPosesR01Table();
  const pick = (poseId: string) => {
    const row = table.find((r) => r.poseId === poseId);
    if (!row) throw new Error(`R01_POSE_AUDIT: thiếu tư thế ${poseId} trong buildAllPosesR01Table()`);
    return row;
  };
  const toRow = (row: MeasuredPoseR01): R01PoseAuditRow => ({
    pose: row.label,
    result: row.pass ? "ĐẠT" : "CHƯA ĐẠT",
    nominal: `${row.widthNominalMm}×${row.lengthNominalMm}×${row.heightNominalMm} mm`,
    worstCase: `${row.widthWorstMm}×${row.lengthWorstMm}×${row.heightWorstMm} mm`,
    margin: row.marginWorstMm, // đã có dạng "rộng / dài / cao mm" từ buildAllPosesR01Table()
    note: `${row.limitText}. ${row.note}`,
  });
  return [
    toRow(pick("stowed")),
    toRow(pick("flag")),
    toRow(pick("positive_lock_test")),
  ];
})();
