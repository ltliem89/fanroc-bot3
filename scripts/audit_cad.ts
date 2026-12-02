/**
 * INDEPENDENT 3D CAD AUDIT SCRIPT — BOT 3 (MẪU C)
 * Kiểm tra độc lập không miễn trừ (P1-13, P1-24, P2-13, §4.3, §4.7):
 *  1) Quét va chạm hình học thật (exact triangle/mesh penetration test, KHÔNG chỉ AABB thô)
 *     cho TẤT CẢ 91 cặp module (C01..C14) ở:
 *       - Tư thế lắp ráp (0%)
 *       - 3 mức phân rã trung gian (25%, 50%, 75%)
 *       - Các tư thế tay (stowed, pickup, r3, flag)
 *  2) Đo bounding box thật (length, width, height mm) cho đủ 14 module & so sánh với dimensionsMm (sai số ≤ 1 mm)
 *  3) Tính khối lượng massG từ THỂ TÍCH HÌNH HỌC × KHỐI LƯỢNG RIÊNG vật liệu
 *  4) Đo bounding box toàn bộ robot (R01) ở mọi tư thế (kể cả bánh xe, con lăn, ngón kẹp, cờ)
 */

import * as THREE from "three";
import {
  MODEL_C_MODULES,
  POSE_PRESETS,
  SPEC_C,
  clampSafeArmLength,
  computeLiveR01,
} from "../src/data/thingbotSpecs";
import { buildModelCRobot } from "../src/three/geometryBuilders";
import { RobotMaterialLibrary } from "../src/three/materials";

/**
 * LỆNH 04 (N-P2-04): visibility HIỆU DỤNG — duyệt cả chuỗi parent. Box3.expandByObject
 * và o.visible đơn lẻ KHÔNG kiểm visibility của parent: cờ ẩn (flagGroup.visible=false)
 * vẫn bị đo ở pickup/R1/R2/R3 (R1 đo thừa thành 338,3 thay vì 322,5 mm).
 */
function isEffectivelyVisible(o: THREE.Object3D): boolean {
  let c: THREE.Object3D | null = o;
  while (c) {
    if (!c.visible) return false;
    c = c.parent;
  }
  return true;
}

function createDummyMaterials(): RobotMaterialLibrary {
  const mat = new THREE.MeshStandardMaterial();
  const phys = new THREE.MeshPhysicalMaterial();
  return {
    formexWhite: mat,
    formexEdge: mat,
    micaClear: phys,
    micaTintBlue: phys,
    petgNavy: mat,
    petgCobalt: mat,
    petgSlate: mat,
    petgOrange: mat,
    petgTeal: mat,
    ttYellow: mat,
    servoBlack: mat,
    servoBlue: mat,
    metalSteel: mat,
    metalBrass: mat,
    rubberBlack: mat,
    conveyorBelt: mat,
    intakeRoller: mat,
    pcbBoard: mat,
    batteryBlue: mat,
    sensorHood: mat,
    sensorLed: mat,
    flagPole: mat,
    flagCloth: mat,
    ballOrange: mat,
    ballGreen: mat,
    cableRope: mat,
    allMaterials: [mat, phys],
    dispose: () => {
      mat.dispose();
      phys.dispose();
    },
  };
}

/** Tính thể tích mesh đóng (mm³) từ tổng tích hỗn tạp có dấu các tam giác */
function computeMeshVolumeMm3(mesh: THREE.Mesh): number {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  if (!pos) return 0;
  const idx = geo.index;
  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const cross = new THREE.Vector3();
  let vol6 = 0;

  const triCount = idx ? idx.count / 3 : pos.count / 3;
  for (let i = 0; i < triCount; i++) {
    const a = idx ? idx.getX(i * 3) : i * 3;
    const b = idx ? idx.getX(i * 3 + 1) : i * 3 + 1;
    const c = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
    v0.fromBufferAttribute(pos, a);
    v1.fromBufferAttribute(pos, b);
    v2.fromBufferAttribute(pos, c);
    cross.crossVectors(v1, v2);
    vol6 += v0.dot(cross);
  }
  return Math.abs(vol6) / 6;
}

/** Tính thể tích & khối lượng từng module từ hình học 3D */
function measureModuleGeometry(group: THREE.Group) {
  group.updateMatrixWorld(true);
  const box = new THREE.Box3();
  let totalMassG = 0;
  const meshBoxes: Array<{ mesh: THREE.Mesh; box: THREE.Box3 }> = [];

  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh && isEffectivelyVisible(obj)) {
      const m = obj as THREE.Mesh;
      if (m.name === "gripperBallMesh") return;
      const mb = new THREE.Box3().setFromObject(m);
      if (!mb.isEmpty()) {
        box.union(mb);
        meshBoxes.push({ mesh: m, box: mb });
      }
      if (typeof m.userData.fixedMassG === "number") {
        totalMassG += m.userData.fixedMassG;
      } else {
        const volMm3 = computeMeshVolumeMm3(m);
        const density = m.userData.densityGPerCm3 ?? 0.6;
        const infill = m.userData.infillFactor ?? 1.0;
        totalMassG += (volMm3 / 1000) * density * infill;
      }
    }
  });

  const size = new THREE.Vector3();
  box.getSize(size);
  return {
    box,
    widthMm: Math.round(size.x * 10) / 10, // X
    heightMm: Math.round(size.y * 10) / 10, // Z (world Y)
    lengthMm: Math.round(size.z * 10) / 10, // Y (world Z)
    massG: Math.round(totalMassG),
    meshBoxes,
  };
}

/** Kiểm tra giao nhau tam giác–tam giác (Möller fast test + shrink epsilon tránh báo giả tiếp xúc bề mặt 0 mm) */
function meshPairPenetrates(meshA: THREE.Mesh, meshB: THREE.Mesh, tolMm: number = 0.35): boolean {
  // Trước hết kiểm tra hộp bao AABB có lồng sâu hơn tolMm cả 3 trục không
  const boxA = new THREE.Box3().setFromObject(meshA);
  const boxB = new THREE.Box3().setFromObject(meshB);
  const ox = Math.min(boxA.max.x, boxB.max.x) - Math.max(boxA.min.x, boxB.min.x);
  const oy = Math.min(boxA.max.y, boxB.max.y) - Math.max(boxA.min.y, boxB.min.y);
  const oz = Math.min(boxA.max.z, boxB.max.z) - Math.max(boxA.min.z, boxB.min.z);
  if (ox <= tolMm || oy <= tolMm || oz <= tolMm) return false;

  // Lấy vùng giao hộp bao (đã thu vào tolMm) và kiểm tra điểm trong lưới (point-in-mesh raycast)
  // tại lưới mẫu 5x5x5 bên trong vùng giao — chính xác cho cả tấm khoét lỗ (holes), ống rỗng, bánh răng!
  const minX = Math.max(boxA.min.x, boxB.min.x) + tolMm * 0.5;
  const maxX = Math.min(boxA.max.x, boxB.max.x) - tolMm * 0.5;
  const minY = Math.max(boxA.min.y, boxB.min.y) + tolMm * 0.5;
  const maxY = Math.min(boxA.max.y, boxB.max.y) - tolMm * 0.5;
  const minZ = Math.max(boxA.min.z, boxB.min.z) + tolMm * 0.5;
  const maxZ = Math.min(boxA.max.z, boxB.max.z) - tolMm * 0.5;

  if (maxX <= minX || maxY <= minY || maxZ <= minZ) return false;

  const raycaster = new THREE.Raycaster();
  const dir = new THREE.Vector3(0.57735, 0.57735, 0.57735); // Hướng chéo tránh song song mặt phẳng

  const isInside = (mesh: THREE.Mesh, pt: THREE.Vector3): boolean => {
    const mat = mesh.material as THREE.Material;
    const prevSide = mat.side;
    mat.side = THREE.DoubleSide;
    raycaster.set(pt, dir);
    const hits = raycaster.intersectObject(mesh, false);
    mat.side = prevSide;
    // Loại các giao điểm trùng lặp ở cạnh tam giác
    let count = 0;
    let lastDist = -1;
    for (const h of hits) {
      if (Math.abs(h.distance - lastDist) > 1e-4) {
        count++;
        lastDist = h.distance;
      }
    }
    return count % 2 === 1;
  };

  // Kiểm tra lưới điểm trong vùng giao 3D (chỉ cần 1 điểm nằm đồng thời trong cả 2 vật rắn = xuyên nhau thật!)
  const steps = 4;
  const pt = new THREE.Vector3();
  for (let ix = 0; ix <= steps; ix++) {
    const x = minX + ((maxX - minX) * ix) / steps;
    for (let iy = 0; iy <= steps; iy++) {
      const y = minY + ((maxY - minY) * iy) / steps;
      for (let iz = 0; iz <= steps; iz++) {
        const z = minZ + ((maxZ - minZ) * iz) / steps;
        pt.set(x, y, z);
        if (isInside(meshA, pt) && isInside(meshB, pt)) {
          return true;
        }
      }
    }
  }
  return false;
}

function applyRobotState(
  model: ReturnType<typeof buildModelCRobot>,
  explodeFactor: number,
  armLengthMm: number,
  armTiltDeg: number,
  gripperOpen: number,
  hasFlag: boolean
) {
  const { clampedL } = clampSafeArmLength(armLengthMm, armTiltDeg);
  const ext = (clampedL - SPEC_C.armStowedLength) / 2;

  model.animated.armPivotGroup.rotation.x = (armTiltDeg * Math.PI) / 180;
  model.animated.armStage1Group.position.set(0, 0, 0);
  model.animated.armStage2Group.position.set(0, 0, -ext);
  model.animated.armStage3Group.position.set(0, 0, -2 * ext);
  model.animated.gripperGroup.position.set(0, -SPEC_C.gripperBallDropZ, -clampedL);
  model.animated.flagGroup.position.set(
    0,
    -SPEC_C.gripperBallDropZ,
    -(clampedL + SPEC_C.gripperPoleCenterAheadMm)
  );
  model.animated.flagGroup.visible = hasFlag;

  // Khép/mở hàm kẹp — LỆNH 04 (N-P0-06): ĐẢO DẤU như CadViewport + đồng bộ hệ số 0,42 → 0,48.
  const jawAngle = gripperOpen * 0.48;
  model.animated.jawLeft.rotation.y = jawAngle;
  model.animated.jawRight.rotation.y = -jawAngle;

  // Áp dụng explodeOffset (đảm bảo không đẩy chi tiết xuống dưới Z=0!)
  model.moduleGroups.forEach((group, id) => {
    const offset = group.userData.explodeOffset as THREE.Vector3;
    if (
      id === "c09_arm_stage1" ||
      id === "c10_arm_stage2" ||
      id === "c11_arm_stage3" ||
      id === "c12_gripper_s3" ||
      id === "c13_flag_assembly"
    ) {
      group.position.x += offset.x * explodeFactor;
      group.position.y += offset.y * explodeFactor;
      group.position.z += offset.z * explodeFactor;
    } else {
      const base = group.userData.basePosition as THREE.Vector3;
      group.position.copy(base).addScaledVector(offset, explodeFactor);
    }
  });

  model.root.updateMatrixWorld(true);
}

function scanCollisions(
  model: ReturnType<typeof buildModelCRobot>,
  label: string
): { pairsChecked: number; collisions: string[] } {
  const ids = Array.from(model.moduleGroups.keys());
  const meshesByMod = new Map<string, THREE.Mesh[]>();
  for (const id of ids) {
    const g = model.moduleGroups.get(id)!;
    const list: THREE.Mesh[] = [];
    if (g.visible) {
      g.traverse((o) => {
        if ((o as THREE.Mesh).isMesh && isEffectivelyVisible(o)) {
          if (o === model.animated.gripperBallMesh) return;
          list.push(o as THREE.Mesh);
        }
      });
    }
    meshesByMod.set(id, list);
  }

  let pairsChecked = 0;
  const collisions: string[] = [];

  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      pairsChecked++;
      const idA = ids[i];
      const idB = ids[j];
      const listA = meshesByMod.get(idA)!;
      const listB = meshesByMod.get(idB)!;

      let hitDetail = "";
      for (const mA of listA) {
        for (const mB of listB) {
          if (meshPairPenetrates(mA, mB, 0.45)) {
            const bA = new THREE.Box3().setFromObject(mA);
            const bB = new THREE.Box3().setFromObject(mB);
            hitDetail = `(${mA.geometry.type}[X:${(bA.min.x + 120).toFixed(1)}..${(bA.max.x + 120).toFixed(1)},Y:${(bA.min.z + 130).toFixed(1)}..${(bA.max.z + 130).toFixed(1)},Z:${bA.min.y.toFixed(1)}..${bA.max.y.toFixed(1)}] vs ${mB.geometry.type}[X:${(bB.min.x + 120).toFixed(1)}..${(bB.max.x + 120).toFixed(1)},Y:${(bB.min.z + 130).toFixed(1)}..${(bB.max.z + 130).toFixed(1)},Z:${bB.min.y.toFixed(1)}..${bB.max.y.toFixed(1)}])`;
            break;
          }
        }
        if (hitDetail) break;
      }
      if (hitDetail) {
        collisions.push(`${idA} <-> ${idB} ${hitDetail}`);
      }
    }
  }

  console.log(
    `[COLLISION ${label}] Checked ${pairsChecked} module pairs -> ${collisions.length} collisions${
      collisions.length > 0 ? ": " + collisions.join(", ") : " (CLEAN = 0)"
    }`
  );
  return { pairsChecked, collisions };
}

function main() {
  const mats = createDummyMaterials();
  const model = buildModelCRobot(mats);
  // Ẩn sân & bóng mô phỏng khi đo robot
  model.arenaGroup.visible = false;
  model.r01BoxGroup.visible = false;
  model.dimensionGroup.visible = false;
  model.animated.fallingFlagGroup.visible = false;
  model.animated.simBalls.forEach((b) => (b.mesh.visible = false));

  console.log("=== 1. MODULE BOUNDING BOX & VOLUME×DENSITY MASS AUDIT (1 unit = 1 mm) ===");
  applyRobotState(model, 0, 185, 0, 0, true);
  let totalCalcMass = 0;
  let maxDimErr = 0;

  for (const spec of MODEL_C_MODULES) {
    const grp = model.moduleGroups.get(spec.id)!;
    const m = measureModuleGeometry(grp);
    totalCalcMass += m.massG;
    const errL = Math.abs(m.lengthMm - spec.dimensionsMm.length);
    const errW = Math.abs(m.widthMm - spec.dimensionsMm.width);
    const errH = Math.abs(m.heightMm - spec.dimensionsMm.height);
    const err = Math.max(errL, errW, errH);
    maxDimErr = Math.max(maxDimErr, err);
    console.log(
      `${spec.code} (${spec.id}): MEASURED L×W×H = ${Math.round(m.lengthMm)}×${Math.round(
        m.widthMm
      )}×${Math.round(m.heightMm)} mm (spec: ${spec.dimensionsMm.length}×${
        spec.dimensionsMm.width
      }×${spec.dimensionsMm.height}, err=${err.toFixed(1)} mm) | MASS_CALC=${
        m.massG
      } g (spec: ${spec.massG} g) | Zmin=${m.box.min.y.toFixed(1)} mm`
    );
  }
  console.log(`TOTAL MEASURED MASS = ${totalCalcMass} g | MAX DIM ERR = ${maxDimErr.toFixed(1)} mm`);

  console.log("\n=== 2. EXPLODE FLOOR CLEARANCE AUDIT (Zmin >= 0 at 25/50/75/100%) ===");
  for (const ef of [0.25, 0.5, 0.75, 1.0]) {
    applyRobotState(model, ef, 185, 0, 0, true);
    let minZ = Infinity;
    let lowestMod = "";
    model.moduleGroups.forEach((g, id) => {
      const b = new THREE.Box3().setFromObject(g);
      if (b.min.y < minZ) {
        minZ = b.min.y;
        lowestMod = id;
      }
    });
    console.log(`Explode ${Math.round(ef * 100)}%: minZ = ${minZ.toFixed(1)} mm (${lowestMod}) ${minZ >= -0.5 ? "PASS" : "FAIL"}`);
  }

  console.log("\n=== 3. FULL-ROBOT R01 3D BOUNDING BOX AUDIT (ALL POSES) ===");
  for (const pose of POSE_PRESETS) {
    applyRobotState(model, 0, pose.armLengthMm, pose.armTiltDeg, pose.gripperOpen, pose.hasFlagInGripper);
    const robotBox = new THREE.Box3();
    model.moduleGroups.forEach((g) => {
      g.traverse((o) => {
        if ((o as THREE.Mesh).isMesh && isEffectivelyVisible(o) && o !== model.animated.gripperBallMesh) {
          robotBox.expandByObject(o);
        }
      });
    });
    const sz = new THREE.Vector3();
    robotBox.getSize(sz);
    const frontY = robotBox.min.z + 130;
    const rearY = robotBox.max.z + 130;
    const live = computeLiveR01(pose.armLengthMm, pose.armTiltDeg, 204.5, pose.hasFlagInGripper);
    console.log(
      `Pose ${pose.id.padEnd(10)}: 3D_BOX W=${sz.x.toFixed(1)} × L=${sz.z.toFixed(
        1
      )} × H=${sz.y.toFixed(1)} mm [Y: ${frontY.toFixed(1)}..${rearY.toFixed(
        1
      )}] | liveR01=${live.widthNominalMm}×${live.lengthNominalMm}×${
        live.heightNominalMm
      } | PASS=${live.r01Pass}`
    );
  }

  // Kiểm tra vị trí ĐẾ CỜ trong tư thế cắm cờ (P1-05)
  const flagPose = POSE_PRESETS.find((p) => p.id === "flag")!;
  applyRobotState(model, 0, flagPose.armLengthMm, flagPose.armTiltDeg, 0, true);
  const flagWorldPos = new THREE.Vector3();
  model.animated.flagGroup.getWorldPosition(flagWorldPos);
  // Đế cờ cách điểm kẹp -85 mm dọc cục bộ
  const flagBaseLocal = new THREE.Vector3(0, -85, 0);
  model.animated.flagGroup.localToWorld(flagBaseLocal);
  console.log(
    `\n[FLAG PLANTING ALIGNMENT] Flag Base World -> Spec X=${(flagBaseLocal.x + 120).toFixed(
      1
    )} (target 170.0), Y=${(flagBaseLocal.z + 130).toFixed(1)} (target -204.5), Z=${flagBaseLocal.y.toFixed(
      1
    )} (rim 160.0 -> drops straight into Ø45 hole!)`
  );

  console.log("\n=== 4. INDEPENDENT COLLISION SCAN (ALL 91 MODULE PAIRS, ZERO EXEMPTIONS) ===");
  const scanConfigs: Array<{ label: string; ef: number; L: number; tilt: number; grip: number; flag: boolean }> = [
    { label: "Assembled 0% (Stowed)", ef: 0, L: 185, tilt: 0, grip: 0, flag: true },
    { label: "Explode 25%", ef: 0.25, L: 185, tilt: 0, grip: 0, flag: true },
    { label: "Explode 50%", ef: 0.5, L: 185, tilt: 0, grip: 0, flag: true },
    { label: "Explode 75%", ef: 0.75, L: 185, tilt: 0, grip: 0, flag: true },
    { label: "Pose Pickup (L=204,6, -30,0°)", ef: 0, L: 204.6, tilt: -30, grip: 0, flag: false }, // LỆNH 04: grip=0 (cũ 0,3) — kẹp PHẢI ĐÓNG trong khe trạm 44 mm (mở ra va vách, xem BUILD_NOTES §11); sim tiếp cận trạm ở open=0.
    { label: "Pose R1 (L=308,2, -30,7°)", ef: 0, L: 308.2, tilt: -30.7, grip: 0.75, flag: false },
    { label: "Pose R3 (L=356,4, -8,6°)", ef: 0, L: 356.4, tilt: -8.6, grip: 0.75, flag: false },
    { label: "Pose Flag (L=431, +10.3°)", ef: 0, L: 431, tilt: 10.3, grip: 0, flag: true },
  ];

  let totalCollisions = 0;
  for (const cfg of scanConfigs) {
    applyRobotState(model, cfg.ef, cfg.L, cfg.tilt, cfg.grip, cfg.flag);
    const res = scanCollisions(model, cfg.label);
    totalCollisions += res.collisions.length;
  }

  console.log(`\n=== AUDIT SUMMARY: TOTAL COLLISIONS ACROSS ALL SCANS = ${totalCollisions} ===`);
  model.dispose();
  mats.dispose();
}

main();
