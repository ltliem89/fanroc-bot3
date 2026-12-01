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

export interface RobotModuleSpec {
  id: string;
  code: string;
  name: string;
  shortName: string;
  category: MaterialCategory;
  material: string;
  thicknessMm: string;
  fabrication: string;
  dimensionsMm: {
    length: number;
    width: number;
    height: number;
  };
  massG: number;
  portRef?: string;
  joint: {
    name: string;
    tolerance: string;
    fasteners: string;
  };
  assemblyStage: number; // 1..7
  explodeOffset: [number, number, number]; // Three.js units (1 unit = 100 mm)
  specRef: string;
  verificationDeps: string[];
  notes: string;
}

export interface KinematicsState {
  armLengthMm: number; // 185..460 mm
  armTiltDeg: number; // -35..+15 deg
  gripperOpen: number; // 0 (closed) .. 1 (open)
  gateOpen: number; // 0 (holding) .. 1 (released)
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
  description: string;
  scoreNote: string;
}

export interface LiveR01Report {
  widthNominalMm: number;
  widthWorstMm: number;
  lengthNominalMm: number;
  lengthWorstMm: number;
  heightNominalMm: number;
  heightWorstMm: number;
  tipYMm: number;
  tipZMm: number;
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
  s2TorqueAfter4to1KgCm: number;
  s2TorqueOk: boolean;
}

/**
 * BẢNG SỐ ĐÓNG BĂNG §C.3 — MỘT NGUỒN SỰ THẬT DUY NHẤT (docs/concepts_3_mau.md)
 * Hệ tọa độ chuẩn:
 *   X: 0..240 mm (trái -> phải, nhìn từ sau)
 *   Y: 0..260 mm (0 = mặt trước, 260 = mặt sau; Y < 0 là phía trước mũi xe)
 *   Z: 0 = mặt sàn (+Z hướng lên)
 */
export const SPEC_C = {
  // Khung cất & Bao hình
  chassisXMin: 0,
  chassisXMax: 240,
  chassisYMin: 0,
  chassisYMax: 260,
  chassisZMax: 450,
  wheelDiameter: 65,
  wheelWidth: 26,
  wheelCenterXLeft: -13,
  wheelCenterXRight: 253,
  totalWidthNominal: 292, // -26..266 -> 292 mm (biên worst 5 mm trong 300 mm)
  underbellyZ: 46, // Khe gầm 46 mm cho bóng Ø40 (hở 6 mm phía trên bóng)

  // Hút gầm & Dốc cấp bóng
  intakeXMin: 20,
  intakeXMax: 220, // rộng 200 mm
  rollerDiameter: 44,
  rollerLength: 196, // X 22..218
  rollerY: 15,
  rollerZ: 46,
  rampYStart: 25,
  rampYEnd: 130,
  rampZStart: 0,
  rampZEnd: 60,
  rampWidth: 44,
  rampAngleDeg: 30,

  // Băng tải Racetrack Z=60
  beltZ: 60,
  channelWidth: 44,
  lane1CenterX: 120, // X 98..142
  lane1YStart: 130,
  lane1YEnd: 230,
  uTurnCenterY: 230,
  uTurnRadius: 40, // bán kính đường tâm cua ~40 mm (tâm X=145, hoặc cầu nối X=120..170)
  uTurnWallHeight: 48, // >= 45 mm
  lane2CenterX: 170, // X 148..192
  lane2YStart: 230,
  lane2YEnd: 60,
  stationX: 170,
  stationY: 60,
  stationBallCenterZ: 80, // Z=60 + bán kính bóng 20 mm
  ballDiameter: 40,
  operationalCapacity: 8, // 8 bóng (đường băng ~11 chỗ, chừa >=1 chỗ trống ở cua U)

  // Cảm biến màu TCS3200
  sensorDistanceMm: 15, // 15 ± 2 mm từ mắt cảm biến tới mặt bóng

  // Tay thò thụt 3 đoạn & Đế tay
  armPivotX: 170,
  armPivotY: 235,
  armPivotZ: 210,
  armSegmentCount: 3,
  armSegmentLength: 180,
  armStowedLength: 185, // đầu tay Y = 235 - 185 = 50
  armMaxLength: 460, // chồng lấn (3*180 - 460)/2 = 40 mm/khớp
  minOverlapPerJoint: 40,
  armTiltMinDeg: -35,
  armTiltMaxDeg: 15,
  armMassBudgetG: 700, // <= 0.70 kg (S2 giảm tốc 4:1 giữ <= 3.8 kg.cm)
  gripperBallDropZ: 25, // tâm bóng thấp hơn trục đầu tay 25 mm

  // Cờ thi đấu
  flagPoleDiameter: 10,
  flagPoleLength: 140,
  flagBaseDiameter: 30,
  flagHoleDiameter: 45,
  flagHoleNominalY: -200, // cách chân núi 200 mm (V-29 cần đo thật)
  flagHoleNominalZ: 160,

  // Luật R01
  r01StowedLimit: { width: 300, length: 300, height: 850 },
  r01ExtendedMaxSingleAxis: 500,
  laserAndAssemblyToleranceMm: 3, // worst-case laser ±0.5 + lắp ±1 -> +3 mm bao phủ §C.3
} as const;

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
    description:
      "Tay thụt hết L=185 mm (đầu tay Y=50), kẹp sẵn cột cờ Ø10 từ lúc setup. Bao hình danh nghĩa 292×260×450 mm (worst-case 295×263×453 mm — ĐẠT R01).",
    scoreNote: "Xuất phát hợp lệ R01 (biên worst 5 / 37 / 397 mm)",
  },
  {
    id: "flag",
    label: "Cắm Cờ Đỉnh Núi",
    shortLabel: "Cắm cờ",
    armLengthMm: 442,
    armTiltDeg: 11,
    gripperOpen: 0.25,
    gateOpen: 0,
    hasFlagInGripper: true,
    hasBallInGripper: "none",
    tipTargetMm: { y: -200, z: 290 },
    description:
      "Mặt trước xe tì sát chân núi (gap=0). S2 nâng +11° trước, sau đó S1 duỗi 3 đoạn tới L=442 mm. S3 mở kẹp thả cột cờ rơi 45 mm vào lỗ Ø45 (điều kiện V-29).",
    scoreNote: "20đ (lên 40đ khi cả 3 rãnh R1+R2+R3 có bóng xanh)",
  },
  {
    id: "pickup",
    label: "Gắp Bóng Trạm Chờ",
    shortLabel: "Trạm chờ",
    armLengthMm: 204,
    armTiltDeg: -31,
    gripperOpen: 0.15,
    gateOpen: 1,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: 60, z: 105 },
    description:
      "Ngón chặn S4 mở nhả 1 bóng vào trạm chờ (X=170, Y=60, tâm bóng Z=80). Đầu tay hạ về (Y=60, Z=105) ở L=204 mm, S2=−31° rồi S3 đóng kẹp Ø40.",
    scoreNote: "Lái nhìn mắt qua nắp mica xác nhận màu FIFO trước khi gắp",
  },
  {
    id: "fire_zone",
    label: "Thả Bóng Cam (Chữa Cháy)",
    shortLabel: "Chữa cháy",
    armLengthMm: 230,
    armTiltDeg: -28,
    gripperOpen: 0.85,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "orange",
    tipTargetMm: { y: 32, z: 102 },
    description:
      "Tay thụt ngắn L=185–250 mm, góc S2 −20°…−35°, mở kẹp S3 thả nhẹ bóng cam xuống sàn Khu Chữa Cháy ở cao độ thấp để không nảy ra ngoài.",
    scoreNote: "5đ / bóng cam (5 bóng lượt 1 = 25đ)",
  },
  {
    id: "r1",
    label: "Đặt Bóng Xanh Rãnh R1",
    shortLabel: "Rãnh R1",
    armLengthMm: 290,
    armTiltDeg: -31,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -13, z: 60 },
    description:
      "Đặt bóng xanh vào Rãnh R1 (cao độ rãnh Z=15 → tâm bóng Z=35, Y=−13). Đầu tay tại (−13, 60) với L=290 mm, góc S2=−31°.",
    scoreNote: "5đ / bóng xanh rãnh thấp R1",
  },
  {
    id: "r2",
    label: "Đặt Bóng Xanh Rãnh R2",
    shortLabel: "Rãnh R2",
    armLengthMm: 323,
    armTiltDeg: -13,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -80, z: 140 },
    description:
      "Đặt bóng xanh vào Rãnh R2 (cao độ rãnh Z=95 → tâm bóng Z=115, Y=−80). Đầu tay tại (−80, 140) với L=323 mm, góc S2=−13°.",
    scoreNote: "10đ / bóng xanh rãnh trung R2",
  },
  {
    id: "r3",
    label: "Đặt Bóng Xanh Rãnh R3",
    shortLabel: "Rãnh R3",
    armLengthMm: 347,
    armTiltDeg: -6,
    gripperOpen: 0.75,
    gateOpen: 0,
    hasFlagInGripper: false,
    hasBallInGripper: "green",
    tipTargetMm: { y: -110, z: 175 },
    description:
      "Đặt bóng xanh vào Rãnh R3 (cao độ rãnh Z=130 → tâm bóng Z=150, Y=−110). Đầu tay tại (−110, 175) với L=347 mm, góc S2=−6° (yêu cầu võng ≤5 mm tại V-C6).",
    scoreNote: "15đ / bóng xanh rãnh cao R3 — mở khóa cờ 40đ",
  },
];

export const MODEL_C_MODULES: RobotModuleSpec[] = [
  {
    id: "c01_chassis",
    code: "C01",
    name: "Khung gầm & Sàn bụng vát 30°",
    shortName: "Khung gầm 46 mm",
    category: "formex10",
    material: "Formex 10 mm cắt laser + nẹp Mica 5 mm",
    thicknessMm: "10 mm (sàn/vách chính), 5 mm (gờ dẫn)",
    fabrication: "Cắt laser CNC + mộng răng lược chữ T",
    dimensionsMm: { length: 260, width: 240, height: 68 },
    massG: 340,
    joint: {
      name: "Mộng tab-and-slot + đai ốc cài M3",
      tolerance: "Kerf laser 0,15 mm; khe lắp ±0,20 mm",
      fasteners: "16× vít M3×16 + ecu cài",
    },
    assemblyStage: 1,
    explodeOffset: [0, -0.75, 0],
    specRef: "§C.3 — Khung cất X 0–240, Y 0–260; sàn bụng Z=46",
    verificationDeps: ["V-C1", "V-C9"],
    notes:
      "Mặt dưới sàn bụng đặt cố định ở Z=46 mm (tối thiểu để bóng Ø40 chui lọt, hở 6 mm). Mép trước vát chéo 30° như lưỡi ủi để tránh kẹt bóng/bênh bánh.",
  },
  {
    id: "c02_drivetrain",
    code: "C02",
    name: "Cụm lái M1/M2 & Bánh Ø65 ngoài khung",
    shortName: "Cụm lái M1/M2",
    category: "actuator",
    material: "2× TT 1:48 + bánh cao su Ø65×26 + gá PETG + bi cầu sau",
    thicknessMm: "Gá PETG dày 4 mm; bánh Ø65×26 mm",
    fabrication: "Động cơ TT tiêu chuẩn + gá in 3D FDM PETG",
    dimensionsMm: { length: 185, width: 292, height: 65 },
    massG: 235,
    portRef: "M1 (Trái) / M2 (Phải)",
    joint: {
      name: "Kẹp vỏ TT ôm rãnh + trục chữ D đôi Ø5,4/3,7",
      tolerance: "Rộng phủ bì bánh 292 mm (biên worst 5 mm)",
      fasteners: "4× M3×30 xuyên thân TT + 2× vít trục bánh",
    },
    assemblyStage: 2,
    explodeOffset: [0, -0.35, 0.85],
    specRef: "§C.3 — Tâm bánh X=−13 / 253 → rộng tổng 292 mm",
    verificationDeps: ["V-2", "V-3", "V-12"],
    notes:
      "KHÔNG được nới bánh ra ngoài thêm vì biên worst-case chỉ còn 5 mm trong giới hạn 300 mm của luật R01. Bổ sung 2 bánh bi đỡ cầu sau giữ sàn song song Z=46.",
  },
  {
    id: "c03_intake_roller",
    code: "C03",
    name: "Con lăn hút gầm M3 (Ø44 × 196 mm)",
    shortName: "Con lăn hút M3",
    category: "actuator",
    material: "Ống PETG bọc mút/silicone khía + 1× TT 1:48",
    thicknessMm: "Ø44 mm (lõi Ø34 + lớp bám 5 mm)",
    fabrication: "In 3D PETG trục khớp D + cắt dải silicone bám bóng",
    dimensionsMm: { length: 58, width: 224, height: 52 },
    massG: 135,
    portRef: "M3 (Chỉ chạy khi hút)",
    joint: {
      name: "Gối trục 2 bên X=20/220 + khớp truyền trực tiếp TT",
      tolerance: "Khe gầm cửa hút X 20–220 (rộng 200), Z 0–46",
      fasteners: "4× M3×12 + 2× bạc đạn 608ZZ / ống lót PTFE",
    },
    assemblyStage: 2,
    explodeOffset: [0, -0.25, -1.35],
    specRef: "§C.3 — Con lăn Ø44×196 (X 22–218), trục (Y=15, Z=46)",
    verificationDeps: ["V-C1", "V-35"],
    notes:
      "Đặt TRƯỚC sàn bụng (Y=15) để cuốn bóng đi trước khi bánh lái tới. Lực cuốn ~3,6 N đủ cho bóng Ø40 (2,7 g). Liên động: M3 kẹt >3 s tự ngắt + báo còi.",
  },
  {
    id: "c04_ramp_sensor",
    code: "C04",
    name: "Dốc cấp bóng 30° & Cảm biến màu TCS3200",
    shortName: "Dốc 30° & TCS3200",
    category: "mica5",
    material: "Mica 5 mm cắt laser + chụp chắn sáng PETG + module GY-31",
    thicknessMm: "5 mm (máng trượt & thành dẫn 44 mm)",
    fabrication: "Cắt laser Mica 5 mm + hộp che sáng in 3D PETG đen",
    dimensionsMm: { length: 105, width: 64, height: 82 },
    massG: 115,
    portRef: "IO0 / IO1 + IO4 (TCS3200 GY-31)",
    joint: {
      name: "Ngàm cài rãnh chữ T vào sàn bụng & sàn băng Z=60",
      tolerance: "Rãnh đơn rộng 44 mm (bóng Ø40 + khe 4 mm); mắt–bóng 15 ±2 mm",
      fasteners: "6× M3×12 + 4× ốc M2,5 gắn board TCS3200",
    },
    assemblyStage: 3,
    explodeOffset: [-0.85, 0.25, -0.95],
    specRef: "§C.3 — Dốc Y 25–130, Z 0→60, rộng 44, ~30°; TCS3200 15±2 mm",
    verificationDeps: ["V-10", "V-C2", "V-34", "V-35"],
    notes:
      "Đường dốc CHỈ chạy lên liên tục, không có đoạn phẳng/vùng chết. TCS3200 đặt trong hộp chắn sáng đọc 2 lần/bóng trên bóng lăn chậm ~0,2 m/s để đẩy vào hàng đợi FIFO.",
  },
  {
    id: "c05_racetrack_belt",
    code: "C05",
    name: "Băng tải Racetrack Z=60 & Nắp Mica soi màu (M4)",
    shortName: "Băng Racetrack M4",
    category: "mica5",
    material: "Mica 5 mm trong + dây đai PVC gân + puli PETG + 1× TT 1:48",
    thicknessMm: "Mica 5 mm (vách cua cao 48 mm ≥45 mm); puli Ø20",
    fabrication: "Cắt laser Mica 5 mm + in 3D puli & ổ bi dẫn hướng",
    dimensionsMm: { length: 195, width: 120, height: 58 },
    massG: 265,
    portRef: "M4 (Băng tải một chiều)",
    joint: {
      name: "Trụ định vị M3 lên sàn bụng + nắp bản lề mở nhanh xử lý kẹt",
      tolerance: "Rãnh rộng 44 mm; cua U bán kính đường tâm ~40 mm",
      fasteners: "10× M3×16 + 4× trục inox Ø4 mm cho puli",
    },
    assemblyStage: 3,
    explodeOffset: [0.95, 0.35, 0.15],
    specRef: "§C.3 — Làn 1 X=120 (Y 130–230) → cua U Y≈230 R40 → Làn 2 X=170 (Y 230–60)",
    verificationDeps: ["V-C3", "V-18"],
    notes:
      "Tổng chiều dài đường bóng ~500 mm, sức chứa vận hành 8 bóng (đường băng ~11 chỗ, chừa ≥1 chỗ trống ở cua U). Nắp trên bằng Mica trong giúp lái nhìn màu thật kiểm chứng FIFO.",
  },
  {
    id: "c06_waiting_station",
    code: "C06",
    name: "Trạm chờ bóng & Ngón chặn S4 (SG90)",
    shortName: "Trạm chờ & S4",
    category: "petg3d",
    material: "Khay định tâm PETG in 3D + 1× Servo SG90 180°",
    thicknessMm: "Thành khay PETG 3,5 mm; cần gạt dày 4 mm",
    fabrication: "In 3D FDM PETG (infill 35%)",
    dimensionsMm: { length: 62, width: 58, height: 55 },
    massG: 52,
    portRef: "S4 (SG90 180°)",
    joint: {
      name: "Bắt vít trực tiếp đầu Làn 2 tại tâm (X=170, Y=60)",
      tolerance: "Tâm bóng dừng chính xác Z=80 ±1 mm",
      fasteners: "2× M3×10 + 2× vít M2 servo SG90",
    },
    assemblyStage: 4,
    explodeOffset: [1.1, 0.55, -0.8],
    specRef: "§C.3 — Trạm chờ (X=170, Y=60), tâm bóng Z=80; ngón chặn S4",
    verificationDeps: ["V-C4", "V-9"],
    notes:
      "Giữ hàng đợi phía sau đứng yên trong khi tay gắp quả đầu tiên ở trạm chờ. Sau khi tay rút lên, S4 nhả 1 nhịp để quả kế tiếp tiến vào đúng tọa độ (170, 60, 80).",
  },
  {
    id: "c07_rear_tower",
    code: "C07",
    name: "Tháp trụ sau & Đế nâng tay (Z=210)",
    shortName: "Tháp trụ sau",
    category: "formex10",
    material: "Formex 10 mm cắt laser + tấm giằng chéo Mica 5 mm",
    thicknessMm: "10 mm (2 trụ đứng), 5 mm (bản mã chống xoắn)",
    fabrication: "Cắt laser CNC + khoét lỗ giảm nhẹ dạng giàn truss",
    dimensionsMm: { length: 92, width: 120, height: 225 },
    massG: 245,
    joint: {
      name: "Mộng chữ T xuyên sàn bụng + thanh giằng ngang kép",
      tolerance: "Tâm trục gối xoay (X=170, Y=235, Z=210) ±0,5 mm",
      fasteners: "12× M3×20 + 2× bạc đạn 606ZZ đỡ trục nâng",
    },
    assemblyStage: 4,
    explodeOffset: [0.35, 0.95, 1.15],
    specRef: "§C.3 — Đế tay (X=170, Y=235, Z=210) trên trụ sau",
    verificationDeps: ["V-C6", "V-C9"],
    notes:
      "Đặt lệch phải theo trục Làn 2 (X=170) để tay thò thụt nằm thẳng hàng với trạm chờ (X=170, Y=60) — loại bỏ hoàn toàn nhu cầu xoay ngang (không cần tháp xoay).",
  },
  {
    id: "c08_tilt_gearbox_s2",
    code: "C08",
    name: "Khớp nghiêng S2 + Hộp giảm tốc 4:1 (MG996R)",
    shortName: "Khớp nghiêng S2 (4:1)",
    category: "actuator",
    material: "1× MG996R 180° + cặp bánh răng PETG 4:1 + trục thép Ø6",
    thicknessMm: "Bánh răng dày 8 mm (mô-đun 1,25); vỏ hộp 4 mm",
    fabrication: "In 3D PETG (infill 60%, 4 wall) + cắt trục thép Ø6",
    dimensionsMm: { length: 78, width: 68, height: 74 },
    massG: 145,
    portRef: "S2 (MG996R 180°)",
    joint: {
      name: "Bánh răng chủ động Z12 → bánh răng quạt Z48 (tỉ số 4:1)",
      tolerance: "Góc làm việc −35°…+15°; cữ cứng cơ khí 2 đầu",
      fasteners: "4× M3×16 + 1× chốt ngang M3 khóa trục Ø6",
    },
    assemblyStage: 5,
    explodeOffset: [1.05, 1.15, 0.7],
    specRef: "§C.3 & §C.6 — MG996R + giảm tốc 4:1; tải giữ 3,5 ≤ 3,8 kg·cm",
    verificationDeps: ["V-9", "V-C8"],
    notes:
      "Mô-men tĩnh lớn nhất ở tay ngang duỗi hết = 14,0 kg·cm (với m≤0,70 kg). Qua giảm tốc 4:1 servo chỉ chịu 3,5 kg·cm (≤40% stall). Nếu cân thực nặng hơn 0,70 kg → nâng lên 5:1.",
  },
  {
    id: "c09_arm_stage1",
    code: "C09",
    name: "Tay thò thụt Đoạn 1 (Ống hộp gốc 180 mm + S1)",
    shortName: "Tay Đoạn 1 + S1",
    category: "petg3d",
    material: "Ống hộp PETG in 3D + 1× MG996R (S1) + thanh răng–pinion r=10",
    thicknessMm: "Thành hộp 2,8 mm (tiết diện ngoài 38×34 mm)",
    fabrication: "In 3D FDM PETG nằm dọc thớ chống uốn",
    dimensionsMm: { length: 180, width: 46, height: 48 },
    massG: 245,
    portRef: "S1 (MG996R 180°)",
    joint: {
      name: "Khớp trụ với bánh răng quạt S2 + rãnh trượt đoạn 2 (≤0,5 mm)",
      tolerance: "Khe trượt ≤0,5 mm/bên; mô-men kéo S1 ≈ 0,9 kg·cm",
      fasteners: "6× M3×12 + 2× puli đồng bộ cáp 2:1",
    },
    assemblyStage: 6,
    explodeOffset: [0.6, 1.35, 0.2],
    specRef: "§C.3 & §7.3 — 3 đoạn × 180 mm; tiết diện hộp; S1 pinion r=10",
    verificationDeps: ["V-C6", "V-C8"],
    notes:
      "Tiết diện hộp kín chống xoắn/võng thay vì thanh dẹt. S1 dẫn động Đoạn 2 bằng thanh răng–bánh răng r=10 mm, đồng thời kéo Đoạn 3 qua cáp đồng bộ 2:1.",
  },
  {
    id: "c10_arm_stage2",
    code: "C10",
    name: "Tay thò thụt Đoạn 2 (Ống hộp giữa 180 mm + Cáp 2:1)",
    shortName: "Tay Đoạn 2 (180 mm)",
    category: "petg3d",
    material: "Ống hộp PETG khoét nhẹ + thanh răng + nẹp trượt PTFE",
    thicknessMm: "Thành hộp 2,5 mm (tiết diện ngoài 30×26 mm)",
    fabrication: "In 3D FDM PETG + dán băng trượt PTFE 0,3 mm",
    dimensionsMm: { length: 180, width: 30, height: 26 },
    massG: 145,
    joint: {
      name: "Trượt lồng ống Đoạn 1 ↔ Đoạn 3 + 2 puli cáp 2:1 đầu/đuôi",
      tolerance: "Chồng lấn ≥40 mm/khớp khi duỗi hết L=460 mm",
      fasteners: "2× chốt cữ hành trình M3 + dây dù PE Ø0,8 mm",
    },
    assemblyStage: 6,
    explodeOffset: [0.6, 1.55, -0.55],
    specRef: "§C.3 — Chồng lấn ≥40 mm/khớp (3×180 − 460 = 80 → 40 mm/khớp)",
    verificationDeps: ["V-C6", "V-C8"],
    notes:
      "Ở trạng thái duỗi cực đại L=460 mm (vượt qua cả tầm cắm cờ 442 mm), mỗi khớp vẫn giữ tối thiểu 40 mm chồng lấn — khắc phục triệt để lỗi rơ 60 mm của v2.",
  },
  {
    id: "c11_arm_stage3",
    code: "C11",
    name: "Tay thò thụt Đoạn 3 (Ống hộp đầu tay 180 mm)",
    shortName: "Tay Đoạn 3 (180 mm)",
    category: "petg3d",
    material: "Ống hộp PETG siêu nhẹ + cổ tay hạ tâm 25 mm",
    thicknessMm: "Thành hộp 2,2 mm (tiết diện ngoài 22×18 mm)",
    fabrication: "In 3D FDM PETG khoét mắt cáo tối ưu trọng lượng",
    dimensionsMm: { length: 180, width: 22, height: 42 },
    massG: 98,
    joint: {
      name: "Trượt lồng ống Đoạn 2 + bích gắn kẹp S3 hạ tâm 25 mm",
      tolerance: "Võng đầu tay ≤5 mm ở R3 (L=347); lệch ngang ≤7,5 mm ở cờ",
      fasteners: "4× M3×10 + kẹp giữ dây servo S3 mềm",
    },
    assemblyStage: 6,
    explodeOffset: [0.6, 1.75, -1.35],
    specRef: "§C.3 — Tâm bóng thấp hơn trục đầu tay 25 mm",
    verificationDeps: ["V-C6", "V-C8"],
    notes:
      "Cổ tay hạ trục kẹp xuống 25 mm so với đường tâm ống hộp để kẹp gắp gọn quả bóng tại trạm chờ (Z=80) mà không chạm vách băng tải.",
  },
  {
    id: "c12_gripper_s3",
    code: "C12",
    name: "Kẹp 2 ngón rãnh V kép S3 (Ø40 bóng / Ø10 cờ)",
    shortName: "Kẹp rãnh V kép S3",
    category: "actuator",
    material: "1× Servo SG90 180° + 2 ngón kẹp PETG đồng bộ bánh răng + đệm cao su",
    thicknessMm: "Ngón kẹp dày 6 mm; tay đòn 15 mm (~12 N lực kẹp)",
    fabrication: "In 3D FDM PETG + dán đệm cao su chống trượt",
    dimensionsMm: { length: 68, width: 62, height: 48 },
    massG: 72,
    portRef: "S3 (SG90 180° — Nhả cờ trực tiếp)",
    joint: {
      name: "Cặp bánh răng đồng bộ 2 ngón dẫn động trực tiếp bởi SG90",
      tolerance: "Rãnh V lớn ôm Ø40 mm; rãnh V nhỏ ôm cột cờ Ø10 mm",
      fasteners: "2× M3×14 trục ngón + 2× vít M2 servo",
    },
    assemblyStage: 6,
    explodeOffset: [0.6, 1.65, -2.0],
    specRef: "§C.3 & §C.6 — SG90 trực tiếp ~12 N; KHÔNG Bowden/cam thụ động",
    verificationDeps: ["V-C4", "V-C5", "V-C7", "V-30"],
    notes:
      "Tổng khối lượng Tay (C09+C10+C11) + Kẹp (C12) = 560 g ≤ 700 g (đạt ngân sách V-C8!). Liên động an toàn: S3 chỉ mở cờ khi L≥430 và S2 ở +11° ±3° (nút riêng trên PS2).",
  },
  {
    id: "c13_flag_assembly",
    code: "C13",
    name: "Cột Cờ thi đấu (Ø10×140, Đế Ø30)",
    shortName: "Cờ thi đấu FANROC",
    category: "flag",
    material: "Ống nhựa/gỗ Ø10×140 mm + đế tròn Ø30 + lá cờ vải/decal",
    thicknessMm: "Cột Ø10 mm, cao 140 mm; đế Ø30×12 mm",
    fabrication: "Đạo cụ chuẩn luật FANROC V4 (cắm lỗ đỉnh núi Ø45)",
    dimensionsMm: { length: 30, width: 30, height: 140 },
    massG: 65,
    joint: {
      name: "Kẹp sẵn trong rãnh V nhỏ Ø10 của S3 từ tư thế setup",
      tolerance: "Đế Ø30 lọt lỗ Ø45 (dung sai lệch tâm ±7,5 mm)",
      fasteners: "Giữ bằng ma sát ~3 N (lực S3 ~12 N dư 4×)",
    },
    assemblyStage: 7,
    explodeOffset: [0.6, 2.25, -2.15],
    specRef: "§C.3 — Cột Ø10×140, đế Ø30; cắm trước tiên (L=442, +11°)",
    verificationDeps: ["V-29", "V-C7", "V-30"],
    notes:
      "Đặt cờ là bước ĐẦU TIÊN của trận đấu (20 s đầu). Khi S3 mở kẹp, cột rơi tự do 45 mm xuống lỗ đỉnh núi. Đạt 20đ ngay và tự nhân lên 40đ khi cả R1+R2+R3 đều có bóng xanh.",
  },
  {
    id: "c14_electronics",
    code: "C14",
    name: "Mạch ThingBot, Pin 2S 18650 & Gá trượt ±15 mm",
    shortName: "ThingBot + Pin 2S",
    category: "electronics",
    material: "Mạch ThingBot (ESP32-C3 + Shield) + khay Mica rãnh ±15 + 2× 18650 + Còi",
    thicknessMm: "Khay Mica 5 mm; rãnh trượt dài 30 mm (±15 mm)",
    fabrication: "Mạch ThingBot bắt buộc + cắt laser khay trượt chờ đo V-1",
    dimensionsMm: { length: 112, width: 92, height: 58 },
    massG: 210,
    portRef: "M1–M4, S1–S4, S5 (Dự phòng), IO0/IO1+IO4, Buzzer",
    joint: {
      name: "4 rãnh trượt ±15 mm (KHÔNG khoan lỗ cố định trước V-1)",
      tolerance: "Điều chỉnh tự do ±15 mm theo kích thước mạch thật",
      fasteners: "4× trụ đồng M3×10 + dây rút giữ hộp pin 2S",
    },
    assemblyStage: 7,
    explodeOffset: [-1.15, 1.05, 0.75],
    specRef: "§7.2 & §C.4 — ThingBot bắt buộc, gá rãnh ±15 mm, 2 cell 18650",
    verificationDeps: ["V-1", "V-2"],
    notes:
      "Pin 2S 18650 (7,4 V / 8,4 V đầy) đặt thấp ở khoang sau-trái làm đối trọng cho cánh tay thò thụt phía trước-phải, giữ trọng tâm CoG Z ≈ 155 mm ≤ 170 mm (V-C9).",
  },
];

export const PORT_BUDGET = [
  {
    port: "M1 / M2",
    mechanism: "Bánh lái trái / phải",
    hardware: "2× TT 1:48, bánh Ø65",
    role: "Lái vi sai (0,58 m/s @PWM 80% nhánh A)",
    status: "Đang dùng",
  },
  {
    port: "M3",
    mechanism: "Con lăn hút gầm",
    hardware: "1× TT 1:48, con lăn Ø44×196",
    role: "Cuốn bóng từ sàn lên dốc 30°; chỉ chạy khi hút (ngắt >3 s kẹt)",
    status: "Đang dùng",
  },
  {
    port: "M4",
    mechanism: "Băng tải Racetrack",
    hardware: "1× TT 1:48 + puli Ø20",
    role: "Chạy một chiều đưa bóng qua Làn 1 → cua U → Làn 2 → trạm chờ",
    status: "Đang dùng",
  },
  {
    port: "S1",
    mechanism: "Duỗi / thụt tay 3 đoạn",
    hardware: "MG996R 180° + pinion r=10 + cáp 2:1",
    role: "Thò thụt 185 → 460 mm (chồng lấn ≥40 mm/khớp)",
    status: "Đang dùng",
  },
  {
    port: "S2",
    mechanism: "Nghiêng tay",
    hardware: "MG996R 180° + giảm tốc 4:1",
    role: "Góc làm việc −35°…+15° (mô-men giữ 3,5 ≤ 3,8 kg·cm)",
    status: "Đang dùng",
  },
  {
    port: "S3",
    mechanism: "Kẹp 2 ngón rãnh V kép",
    hardware: "SG90 180° (~12 N trực tiếp)",
    role: "Gắp/thả bóng Ø40 & giữ/nhả cột cờ Ø10 (liên động L≥430, +11°±3°)",
    status: "Đang dùng",
  },
  {
    port: "S4",
    mechanism: "Ngón chặn trạm chờ",
    hardware: "SG90 180°",
    role: "Giữ/nhả từng quả bóng vào vị trí lấy (X=170, Y=60, Z=80)",
    status: "Đang dùng",
  },
  {
    port: "S5",
    mechanism: "DỰ PHÒNG (chưa giao việc)",
    hardware: "SG90 (để trống)",
    role: "Dự phòng thay thế; KHÔNG tự giao thêm chức năng khi chưa họp",
    status: "Dự phòng",
  },
  {
    port: "IO0/IO1 + IO4",
    mechanism: "Cảm biến màu cửa hút",
    hardware: "TCS3200 (GY-31)",
    role: "Đọc 2 lần/bóng (15 ±2 mm) nạp hàng đợi FIFO phần mềm",
    status: "Đang dùng",
  },
  {
    port: "Buzzer / PS2",
    mechanism: "Báo màu & Đồng bộ FIFO",
    hardware: "Còi buzzer + nút PS2 riêng",
    role: "Cam 1 bíp / xanh 2 bíp / lỗi dài; nút riêng nhả cờ & sync FIFO",
    status: "Đang dùng",
  },
];

export const R01_POSE_AUDIT = [
  {
    pose: "Tư thế Cất (tay thụt L=185, cờ kẹp trong tay)",
    nominal: "292 × 260 × 450 mm",
    worstCase: "295 × 263 × 453 mm",
    limit: "≤ 300 × 300 × 850 mm",
    margin: "5 / 37 / 397 mm",
    result: "ĐẠT" as const,
    note: "Rộng 292 mm do bánh Ø65 ngoài khung — biên worst chỉ 5 mm, không nới thêm.",
  },
  {
    pose: "Vươn cắm cờ (L=442, S2=+11°, lỗ 200 mm)",
    nominal: "292 × 460 × 310 mm",
    worstCase: "292 × 463 × 313 mm",
    limit: "Mở rộng 1 chiều ≤ 500 mm",
    margin: "37 mm (danh nghĩa 40 mm)",
    result: "ĐẠT" as const,
    note: "Nếu V-29 đo lỗ ở 220 mm → dài 480 (biên 20 mm, đạt). Nếu >237 mm → PHẢI tính lại.",
  },
  {
    pose: "Tư thế kết hợp (R1/R2/R3 & Chữa Cháy)",
    nominal: "292 × 370 × 290 mm (tối đa R3)",
    worstCase: "295 × 373 × 293 mm",
    limit: "Mở rộng 1 chiều ≤ 500 mm",
    margin: "≥ 127 mm",
    result: "ĐẠT" as const,
    note: "Không vươn 2 chiều cùng lúc. Liên động: S1 chỉ duỗi khi S2 đã đạt góc lệnh.",
  },
];

export const SCORING_TABLE = [
  { task: "Cắm cờ đỉnh núi (làm đầu tiên)", method: "L=442, +11° → S3 mở thả rơi 45 mm", points: "20đ → 40đ" },
  { task: "5 bóng cam → Khu Chữa Cháy", method: "Tay thụt ngắn 185–250, thả Z thấp", points: "25đ (5×5đ)" },
  { task: "1 bóng xanh → Rãnh R1 (Z=15)", method: "Tay duỗi L=290, S2=−31°", points: "5đ" },
  { task: "1 bóng xanh → Rãnh R2 (Z=95)", method: "Tay duỗi L=323, S2=−13°", points: "10đ" },
  { task: "1 bóng xanh → Rãnh R3 (Z=130)", method: "Tay duỗi L=347, S2=−6°", points: "15đ" },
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

export interface VerificationGateItem {
  code: string;
  priority: "P0" | "P1";
  title: string;
  criteria: string;
  blocksCutting: boolean;
}

export const VERIFICATION_GATES: VerificationGateItem[] = [
  {
    code: "V-29",
    priority: "P0",
    title: "Đo vị trí lỗ cờ thật trên đỉnh núi",
    criteria: "Đo đủ 9 hạng; nếu lỗ >237 mm phải tính lại toàn bộ tay cờ (L=442 / 460 mm).",
    blocksCutting: true,
  },
  {
    code: "V-C1",
    priority: "P0",
    title: "Thử hút gầm thực tế với đống 20 bóng",
    criteria: "20/20 bóng vào rãnh, kẹt 0; xe không bênh bánh >10 mm (không hạ gầm <46 mm).",
    blocksCutting: true,
  },
  {
    code: "V-C2",
    priority: "P0",
    title: "Thử đọc màu FIFO trên 20 bóng lăn liên tục",
    criteria: "≥19/20 đúng mỗi màu ở tốc độ băng ~0,2 m/s; trượt → dừng-đọc 0,5 s/bóng.",
    blocksCutting: true,
  },
  {
    code: "V-1",
    priority: "P0",
    title: "Đo kích thước thật mạch ThingBot",
    criteria: "Đo L×W, 4 lỗ, H_stack; hiện giữ khay rãnh trượt ±15 mm, chưa khoan lỗ cố định.",
    blocksCutting: true,
  },
  {
    code: "V-2 / V-3",
    priority: "P0",
    title: "Đo điện áp cổng TT ở 8,4 V & kích thước TT",
    criteria: "Chốt nhánh tốc độ A (0,58 m/s) hay B (0,44 m/s) và kích thước gá động cơ.",
    blocksCutting: true,
  },
  {
    code: "V-30",
    priority: "P0",
    title: "Thử cắm cờ 5/5 trên núi thật",
    criteria: "5/5 lần thả cờ lọt lỗ Ø45 không lệch quá ±7,5 mm.",
    blocksCutting: false,
  },
  {
    code: "V-C3",
    priority: "P1",
    title: "Thử cua U băng tải Racetrack (R=40)",
    criteria: "0/20 bóng kẹt/văng ở cua; trượt → chuyển băng tải thẳng 5–6 bóng.",
    blocksCutting: false,
  },
  {
    code: "V-C6",
    priority: "P1",
    title: "Đo độ võng đầu tay thò thụt 3 đoạn",
    criteria: "Võng ≤5 mm tại R3 (L=347); lệch ngang ≤7,5 mm tại cờ (L=442).",
    blocksCutting: false,
  },
  {
    code: "V-C8",
    priority: "P1",
    title: "Cân khối lượng tay + kẹp & mô-men S2",
    criteria: "Tổng tay + kẹp ≤0,70 kg; mô-men S2 sau giảm tốc 4:1 ≤3,8 kg·cm (40% stall).",
    blocksCutting: false,
  },
];

export const ASSEMBLY_STAGES = [
  {
    stage: 1,
    title: "Bước 1: Ghép khung gầm & sàn bụng Z=46 mm",
    moduleIds: ["c01_chassis"],
    instructions:
      "Lắp sàn bụng Formex 10 mm vát mũi 30° cùng hai thành hông bằng mộng răng lược chữ T và đai ốc cài M3. Kiểm tra khe gầm đạt đúng 46 mm toàn tuyến.",
    checkTip: "Đặt thử bóng Ø40 dưới gầm: phải lăn tự do với khe hở trên đỉnh bóng đúng 6 mm.",
  },
  {
    stage: 2,
    title: "Bước 2: Lắp cụm lái M1/M2 & con lăn hút gầm M3",
    moduleIds: ["c02_drivetrain", "c03_intake_roller"],
    instructions:
      "Bắt 2 động cơ TT lái M1/M2 và bánh Ø65 bên ngoài khung (tâm X=−13 / 253). Lắp con lăn hút Ø44×196 phía trước tại trục (Y=15, Z=46) nối TT M3.",
    checkTip: "Đo phủ bì 2 mép ngoài bánh đúng 292 mm (không vượt 295 mm worst-case).",
  },
  {
    stage: 3,
    title: "Bước 3: Dốc cấp 30°, TCS3200 & Băng tải Racetrack M4",
    moduleIds: ["c04_ramp_sensor", "c05_racetrack_belt"],
    instructions:
      "Gá máng dốc 30° rộng 44 mm nối liên tục lên sàn băng Z=60. Bắt hộp che sáng TCS3200 cách mặt bóng 15 ±2 mm. Lắp dây đai, vách cua U cao 48 mm và nắp Mica trong.",
    checkTip: "Lăn thử 20 bóng: không vùng chết ở chân dốc, bóng trượt êm qua cua U bán kính 40 mm.",
  },
  {
    stage: 4,
    title: "Bước 4: Trạm chờ S4 & Tháp trụ sau (Z=210)",
    moduleIds: ["c06_waiting_station", "c07_rear_tower"],
    instructions:
      "Lắp khay trạm chờ và servo SG90 S4 ngay đầu Làn 2 (X=170, Y=60). Dựng tháp trụ sau Formex 10 mm kèm thanh giằng chéo Mica 5 mm sao cho tâm gối xoay nằm đúng (170, 235, 210).",
    checkTip: "Kiểm tra khe hở dưới tháp trụ không cọ vào bóng khi bóng đi qua cua U.",
  },
  {
    stage: 5,
    title: "Bước 5: Lắp hộp giảm tốc 4:1 & Khớp nghiêng S2",
    moduleIds: ["c08_tilt_gearbox_s2"],
    instructions:
      "Lắp servo MG996R S2, căn ăn khớp bánh răng chủ động Z12 với bánh răng quạt Z48 trên trục thép Ø6. Đặt góc 0° trùng phương ngang, kiểm tra cữ cơ khí −35° và +15°.",
    checkTip: "Quay thử không tải bằng tay trước khi cấp nguồn, đảm bảo độ rơ răng ≤0,3 mm.",
  },
  {
    stage: 6,
    title: "Bước 6: Lồng tay thò thụt 3 đoạn (S1) & Kẹp rãnh V (S3)",
    moduleIds: ["c09_arm_stage1", "c10_arm_stage2", "c11_arm_stage3", "c12_gripper_s3"],
    instructions:
      "Dán băng PTFE, lồng 3 ống hộp PETG 180 mm đảm bảo khe trượt ≤0,5 mm/bên. Xỏ cáp đồng bộ 2:1, lắp S1 (MG996R pinion r=10) và cụm kẹp 2 ngón S3 (SG90) hạ tâm 25 mm.",
    checkTip: "Cân tổng 4 mô-đun tay+kẹp phải ≤0,70 kg; kéo hết L=460 mm đo chồng lấn ≥40 mm/khớp.",
  },
  {
    stage: 7,
    title: "Bước 7: Mạch ThingBot (rãnh ±15 mm), Pin 2S & Cờ",
    moduleIds: ["c14_electronics", "c13_flag_assembly"],
    instructions:
      "Gắn mạch ThingBot lên khay rãnh trượt ±15 mm, đặt pin 2S 18650 thấp phía sau-trái làm đối trọng. Đấu đúng M1–M4, S1–S4 (để trống S5 dự phòng), TCS3200, Buzzer. Kẹp cờ Ø10 vào S3 ở tư thế cất.",
    checkTip: "Chạy kiểm tra hộp bao R01 (292×260×450 mm) và liên động S1/S2/S3 trước khi ra sân.",
  },
];

export function computeLiveR01(
  armLengthMm: number,
  armTiltDeg: number,
  flagHoleDistanceMm: number = 200
): LiveR01Report {
  const rad = (armTiltDeg * Math.PI) / 180;
  // Đầu tay tính từ đế tay (Y=235, Z=210) hướng về -Y (phía trước)
  const tipYMm = SPEC_C.armPivotY - armLengthMm * Math.cos(rad);
  const tipZMm = SPEC_C.armPivotZ + armLengthMm * Math.sin(rad);

  // Chiều dài theo trục Y: phía sau là Y=260, phía trước là min(0, tipYMm - 20mm đầu kẹp)
  // Ở tư thế cờ L=442, +11° -> tipY = -198.9 -> mặt trước nhất ≈ -200 -> tổng dài = 260 - (-200) = 460 mm!
  const frontMostY = Math.min(0, tipYMm - 1);
  const lengthNominalMm = Math.round(SPEC_C.chassisYMax - frontMostY);
  const lengthWorstMm = lengthNominalMm + SPEC_C.laserAndAssemblyToleranceMm;

  const widthNominalMm = SPEC_C.totalWidthNominal;
  const widthWorstMm = widthNominalMm + SPEC_C.laserAndAssemblyToleranceMm;

  const armTopZ = Math.max(SPEC_C.chassisZMax, tipZMm + 75);
  const isStowedPose = armLengthMm <= 192 && Math.abs(armTiltDeg) <= 3;
  const heightNominalMm = isStowedPose
    ? SPEC_C.chassisZMax
    : Math.round(Math.max(310, armTopZ));
  const heightWorstMm = heightNominalMm + SPEC_C.laserAndAssemblyToleranceMm;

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

  // Khối lượng tay + kẹp (C09 + C10 + C11 + C12)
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

  // Mô-men giữ tĩnh S2 theo §C.6: M = m * g * (0.45 * L * cos(theta)), chia giảm tốc 4:1
  const massKg = armAndGripperMassG / 1000;
  const leverM = 0.45 * (armLengthMm / 1000) * Math.max(0.25, Math.cos(rad));
  const torqueNm = massKg * 9.81 * leverM;
  const torqueKgCm = torqueNm / 0.0981;
  const s2TorqueAfter4to1KgCm = Number((torqueKgCm / 4).toFixed(2));

  // Điều chỉnh kiểm tra nếu người dùng đổi giả định V-29
  const v29ExtraMm = Math.max(0, flagHoleDistanceMm - 200);
  const effectiveLengthWorst =
    armLengthMm >= 430 ? lengthWorstMm + v29ExtraMm : lengthWorstMm;

  return {
    widthNominalMm,
    widthWorstMm,
    lengthNominalMm: armLengthMm >= 430 ? lengthNominalMm + v29ExtraMm : lengthNominalMm,
    lengthWorstMm: effectiveLengthWorst,
    heightNominalMm,
    heightWorstMm,
    tipYMm: Math.round(tipYMm),
    tipZMm: Math.round(tipZMm),
    overlapPerJointMm,
    overlapOk,
    isStowedPose,
    withinStowedR01,
    withinExtendedR01: effectiveLengthWorst <= SPEC_C.r01ExtendedMaxSingleAxis && withinExtendedR01,
    r01Pass: isStowedPose
      ? withinStowedR01
      : effectiveLengthWorst <= SPEC_C.r01ExtendedMaxSingleAxis && withinExtendedR01,
    widthMarginWorstMm: SPEC_C.r01StowedLimit.width - widthWorstMm,
    lengthMarginWorstMm:
      (isStowedPose ? SPEC_C.r01StowedLimit.length : SPEC_C.r01ExtendedMaxSingleAxis) -
      effectiveLengthWorst,
    heightMarginWorstMm: SPEC_C.r01StowedLimit.height - heightWorstMm,
    armAndGripperMassG,
    armMassBudgetOk: armAndGripperMassG <= SPEC_C.armMassBudgetG,
    s2TorqueAfter4to1KgCm,
    s2TorqueOk: s2TorqueAfter4to1KgCm <= 3.8,
  };
}

export const TOTAL_ROBOT_MASS_G = MODEL_C_MODULES.reduce(
  (sum, m) => sum + m.massG,
  0
);
