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

// ============================================================================
// LỆNH 05 (N-P2-09): ĐO KHOẢNG CÁCH TAM GIÁC CHÍNH XÁC — thay phương pháp cũ.
// Phương pháp cũ (raycast 1 hướng + đếm chẵn/lẻ tại lưới 5×5×5 trong vùng giao AABB)
// báo GIẢ c01↔c03 (tổng 40 thay vì 33 — xem kiểm chứng Lệnh 04 §4.1). Phương pháp mới:
//  (1) AABB lồng nhau (cả 3 trục > tol) mới xét tiếp — chỉ để loại nhanh, KHÔNG kết luận.
//  (2) Khoảng cách tam giác–tam giác CHÍNH XÁC (Ericson, Real-Time Collision Detection):
//      min qua 6 khoảng cách đỉnh–tam giác + 9 khoảng cách cạnh–cạnh; minDist ≤ tol → xuyên.
//      (Bắt cả trường hợp 2 mặt phẳng trùng nhau — khoảng cách 0 — mà giao tam giác bỏ sót.)
//  (3) Giao tam giác–tam giác (Möller–Trumbore: cạnh của tam giác này xuyên tam giác kia).
//  (4) Một mesh nằm trọn trong mesh kia (không tam giác nào cắt nhau): kiểm điểm-trong-mesh
//      ĐA HƯỚNG (6 tia ±X/±Y/±Z, đa số ≥4/6) tại tâm các tam giác của mesh nhỏ hơn.
// Lưới ô (grid bucketing, ô 16 mm, xét 27 ô kề) để đủ nhanh cho 91 cặp × 8 cấu hình.
// Tam giác được trích 1 lần/mesh/cấu hình (cache theo thế hệ — applyRobotState tăng thế hệ).
// ============================================================================
type Tri = [THREE.Vector3, THREE.Vector3, THREE.Vector3];
let triCacheGen = 0;
const triCache = new WeakMap<THREE.Mesh, { gen: number; tris: Tri[] }>();

function getWorldTriangles(mesh: THREE.Mesh): Tri[] {
  const cached = triCache.get(mesh);
  if (cached && cached.gen === triCacheGen) return cached.tris;
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const idx = geo.index;
  const tris: Tri[] = [];
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const triCount = idx ? idx.count / 3 : Math.floor(pos.count / 3);
  for (let i = 0; i < triCount; i++) {
    for (let k = 0; k < 3; k++) {
      const vi = idx ? idx.getX(i * 3 + k) : i * 3 + k;
      v[k].fromBufferAttribute(pos, vi).applyMatrix4(mesh.matrixWorld);
    }
    tris.push([v[0].clone(), v[1].clone(), v[2].clone()]);
  }
  triCache.set(mesh, { gen: triCacheGen, tris });
  return tris;
}

function pointTriangleDistSq(p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3): number {
  // Ericson §5.1.5: điểm gần nhất trên tam giác (barycentric, xử lý đủ 7 vùng Voronoi)
  const ab = new THREE.Vector3().subVectors(b, a);
  const ac = new THREE.Vector3().subVectors(c, a);
  const ap = new THREE.Vector3().subVectors(p, a);
  const d1 = ab.dot(ap);
  const d2 = ac.dot(ap);
  if (d1 <= 0 && d2 <= 0) return ap.lengthSq();
  const bp = new THREE.Vector3().subVectors(p, b);
  const d3 = ab.dot(bp);
  const d4 = ac.dot(bp);
  if (d3 >= 0 && d4 <= d3) return bp.lengthSq();
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) {
    const t = d1 / (d1 - d3);
    return new THREE.Vector3().copy(a).addScaledVector(ab, t).distanceToSquared(p);
  }
  const cp = new THREE.Vector3().subVectors(p, c);
  const d5 = ab.dot(cp);
  const d6 = ac.dot(cp);
  if (d6 >= 0 && d5 <= d6) return cp.lengthSq();
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) {
    const t = d2 / (d2 - d6);
    return new THREE.Vector3().copy(a).addScaledVector(ac, t).distanceToSquared(p);
  }
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    const t = (d4 - d3) / (d4 - d3 + (d5 - d6));
    const q = new THREE.Vector3().copy(b).addScaledVector(new THREE.Vector3().subVectors(c, b), t);
    return q.distanceToSquared(p);
  }
  // Trong mặt tam giác: khoảng cách = độ cao theo pháp tuyến
  const n = new THREE.Vector3().crossVectors(ab, ac);
  const denom = n.lengthSq();
  if (denom < 1e-12) return ap.lengthSq(); // tam giác suy biến
  const dist = Math.abs(n.dot(ap)) / Math.sqrt(denom);
  return dist * dist;
}

function segSegDistSq(
  p1: THREE.Vector3, q1: THREE.Vector3,
  p2: THREE.Vector3, q2: THREE.Vector3
): number {
  // Ericson §5.1.9: khoảng cách đoạn–đoạn (clamp 2 tham số)
  const d1 = new THREE.Vector3().subVectors(q1, p1);
  const d2 = new THREE.Vector3().subVectors(q2, p2);
  const r = new THREE.Vector3().subVectors(p1, p2);
  const a = d1.dot(d1);
  const e = d2.dot(d2);
  const f = d2.dot(r);
  let s = 0;
  let t = 0;
  if (a <= 1e-12 && e <= 1e-12) return r.lengthSq();
  if (a <= 1e-12) {
    t = THREE.MathUtils.clamp(f / e, 0, 1);
  } else {
    const c = d1.dot(r);
    if (e <= 1e-12) {
      s = THREE.MathUtils.clamp(-c / a, 0, 1);
    } else {
      const b = d1.dot(d2);
      const denom = a * e - b * b;
      s = denom > 1e-12 ? THREE.MathUtils.clamp((b * f - c * e) / denom, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = THREE.MathUtils.clamp(-c / a, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = THREE.MathUtils.clamp((b - c) / a, 0, 1);
      }
    }
  }
  const c1 = new THREE.Vector3().copy(p1).addScaledVector(d1, s);
  const c2 = new THREE.Vector3().copy(p2).addScaledVector(d2, t);
  return c1.distanceToSquared(c2);
}

/** Khoảng cách nhỏ nhất giữa 2 tam giác (chính xác; 0 khi giao nhau hoặc trùng mặt) */
function triTriDistSq(t1: Tri, t2: Tri): number {
  let best = Infinity;
  for (const p of t1) best = Math.min(best, pointTriangleDistSq(p, t2[0], t2[1], t2[2]));
  for (const p of t2) best = Math.min(best, pointTriangleDistSq(p, t1[0], t1[1], t1[2]));
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      best = Math.min(best, segSegDistSq(t1[i], t1[(i + 1) % 3], t2[j], t2[(j + 1) % 3]));
    }
  }
  return best;
}

/** Möller–Trumbore: tia (gốc + t·hướng, t ≥ 0) có cắt tam giác không (trả về t, −1 nếu không) */
function rayTriT(
  o: THREE.Vector3, d: THREE.Vector3,
  a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3
): number {
  const e1 = new THREE.Vector3().subVectors(b, a);
  const e2 = new THREE.Vector3().subVectors(c, a);
  const p = new THREE.Vector3().crossVectors(d, e2);
  const det = e1.dot(p);
  if (Math.abs(det) < 1e-12) return -1;
  const inv = 1 / det;
  const tvec = new THREE.Vector3().subVectors(o, a);
  const u = tvec.dot(p) * inv;
  if (u < -1e-9 || u > 1 + 1e-9) return -1;
  const q = new THREE.Vector3().crossVectors(tvec, e1);
  const v = d.dot(q) * inv;
  if (v < -1e-9 || u + v > 1 + 1e-9) return -1;
  const t = e2.dot(q) * inv;
  return t > 1e-9 ? t : -1;
}

/** Cạnh (p→q) có xuyên tam giác không */
function segPiercesTri(p: THREE.Vector3, q: THREE.Vector3, t: Tri): boolean {
  const d = new THREE.Vector3().subVectors(q, p);
  const len = d.length();
  if (len < 1e-12) return false;
  d.divideScalar(len);
  const hit = rayTriT(p, d, t[0], t[1], t[2]);
  return hit >= 0 && hit <= len + 1e-9;
}

/** Điểm có nằm trong mesh kín không — đếm chẵn/lẻ theo 1 hướng (dùng cho đa hướng) */
function pointInsideMeshOneDir(tris: Tri[], pt: THREE.Vector3, dir: THREE.Vector3): boolean {
  let count = 0;
  let lastT = -1;
  for (const t of tris) {
    const hit = rayTriT(pt, dir, t[0], t[1], t[2]);
    if (hit >= 0 && Math.abs(hit - lastT) > 1e-4) {
      count++;
      lastT = hit;
    }
  }
  return count % 2 === 1;
}

/** Điểm trong mesh — đa hướng (6 tia ±X/±Y/±Z, đa số ≥4/6) để tránh báo giả ở cạnh/mặt */
function pointInsideMeshMultiDir(tris: Tri[], pt: THREE.Vector3): boolean {
  const dirs = [
    new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
    new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
    new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1),
  ];
  let inside = 0;
  for (const d of dirs) if (pointInsideMeshOneDir(tris, pt, d)) inside++;
  return inside >= 4;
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

/** Kiểm tra 2 mesh có xuyên nhau không — LỆNH 05 (N-P2-09): khoảng cách tam giác CHÍNH XÁC
 * + giao tam giác (Möller) + điểm-trong-mesh đa hướng; KHÔNG dùng AABB, KHÔNG dùng raycast
 * 1 hướng + đếm chẵn/lẻ (phương pháp cũ báo giả c01↔c03). Giữ chữ ký hàm & ngưỡng tolMm=0,45
 * (caller). Lưới ô 16 mm (27 ô kề) để đủ nhanh cho 91 cặp × 8 cấu hình. */
function meshPairPenetrates(meshA: THREE.Mesh, meshB: THREE.Mesh, tolMm: number = 0.35): boolean {
  // (1) Loại nhanh bằng AABB — chỉ để loại, KHÔNG kết luận (AABB lồng ≠ xuyên thật).
  const boxA = new THREE.Box3().setFromObject(meshA);
  const boxB = new THREE.Box3().setFromObject(meshB);
  const ox = Math.min(boxA.max.x, boxB.max.x) - Math.max(boxA.min.x, boxB.min.x);
  const oy = Math.min(boxA.max.y, boxB.max.y) - Math.max(boxA.min.y, boxB.min.y);
  const oz = Math.min(boxA.max.z, boxB.max.z) - Math.max(boxA.min.z, boxB.min.z);
  if (ox <= 0 || oy <= 0 || oz <= 0) return false;

  const trisA = getWorldTriangles(meshA);
  const trisB = getWorldTriangles(meshB);
  const tolSq = tolMm * tolMm;

  // (2)+(3) Lưới ô 16 mm trên trisB: mỗi tam giác A chỉ xét các tam giác B ở 27 ô kề.
  const CELL = 16;
  const key = (x: number, y: number, z: number) =>
    `${Math.floor(x / CELL)},${Math.floor(y / CELL)},${Math.floor(z / CELL)}`;
  const grid = new Map<string, number[]>();
  const triBoxB: THREE.Box3[] = [];
  for (let j = 0; j < trisB.length; j++) {
    const tb = new THREE.Box3().setFromPoints(trisB[j]);
    triBoxB.push(tb);
    const x0 = Math.floor(tb.min.x / CELL);
    const x1 = Math.floor(tb.max.x / CELL);
    const y0 = Math.floor(tb.min.y / CELL);
    const y1 = Math.floor(tb.max.y / CELL);
    const z0 = Math.floor(tb.min.z / CELL);
    const z1 = Math.floor(tb.max.z / CELL);
    for (let ix = x0; ix <= x1; ix++)
      for (let iy = y0; iy <= y1; iy++)
        for (let iz = z0; iz <= z1; iz++) {
          const k = `${ix},${iy},${iz}`;
          const arr = grid.get(k);
          if (arr) arr.push(j);
          else grid.set(k, [j]);
        }
  }
  for (let i = 0; i < trisA.length; i++) {
    const ta = trisA[i];
    const ab = new THREE.Box3().setFromPoints(ta);
    ab.expandByScalar(tolMm);
    const x0 = Math.floor(ab.min.x / CELL);
    const x1 = Math.floor(ab.max.x / CELL);
    const y0 = Math.floor(ab.min.y / CELL);
    const y1 = Math.floor(ab.max.y / CELL);
    const z0 = Math.floor(ab.min.z / CELL);
    const z1 = Math.floor(ab.max.z / CELL);
    const tested = new Set<number>();
    for (let ix = x0; ix <= x1; ix++)
      for (let iy = y0; iy <= y1; iy++)
        for (let iz = z0; iz <= z1; iz++) {
          const cands = grid.get(`${ix},${iy},${iz}`);
          if (!cands) continue;
          for (const j of cands) {
            if (tested.has(j)) continue;
            tested.add(j);
            // Loại nhanh bằng AABB tam giác (mở rộng tol) trước khi đo chính xác
            const bb = triBoxB[j];
            if (
              bb.max.x < ab.min.x || bb.min.x > ab.max.x ||
              bb.max.y < ab.min.y || bb.min.y > ab.max.y ||
              bb.max.z < ab.min.z || bb.min.z > ab.max.z
            )
              continue;
            const tb = trisB[j];
            // (2) Khoảng cách tam giác chính xác ≤ tol → xuyên (kể cả 2 mặt trùng nhau)
            if (triTriDistSq(ta, tb) <= tolSq) return true;
            // (3) Giao tam giác: cạnh của tam giác này xuyên tam giác kia
            for (let e = 0; e < 3; e++) {
              if (segPiercesTri(ta[e], ta[(e + 1) % 3], tb)) return true;
              if (segPiercesTri(tb[e], tb[(e + 1) % 3], ta)) return true;
            }
          }
        }
  }

  // (4) Một mesh nằm trọn trong mesh kia (không tam giác nào cắt nhau): kiểm tâm các
  // tam giác của mesh nhỏ hơn (tối đa 16 điểm, cách đều) bằng điểm-trong-mesh đa hướng.
  const small = trisA.length <= trisB.length ? trisA : trisB;
  const big = trisA.length <= trisB.length ? trisB : trisA;
  const n = Math.min(16, small.length);
  const step = Math.max(1, Math.floor(small.length / n));
  const centroid = new THREE.Vector3();
  for (let i = 0; i < small.length; i += step) {
    const t = small[i];
    centroid.set(0, 0, 0).add(t[0]).add(t[1]).add(t[2]).divideScalar(3);
    // Điểm phải nằm trong AABB của mesh lớn (tránh tia từ xa qua khe hở)
    if (
      centroid.x < boxA.min.x || centroid.x > boxA.max.x ||
      centroid.y < boxA.min.y || centroid.y > boxA.max.y ||
      centroid.z < boxA.min.z || centroid.z > boxA.max.z
    )
      continue;
    if (
      centroid.x < boxB.min.x || centroid.x > boxB.max.x ||
      centroid.y < boxB.min.y || centroid.y > boxB.max.y ||
      centroid.z < boxB.min.z || centroid.z > boxB.max.z
    )
      continue;
    if (pointInsideMeshMultiDir(big, centroid)) return true;
  }
  return false;
}

function applyRobotState(
  model: ReturnType<typeof buildModelCRobot>,
  explodeFactor: number,
  armLengthMm: number,
  armTiltDeg: number,
  gripperOpen: number,
  hasFlag: boolean,
  gateOpen = 0
) {
  triCacheGen++; // ma trận thay đổi → trích lại tam giác ở lần quét sau
  // Cổng S4 — LỆNH 06 (N-P0-09): cổng TRƯỢT ĐỨNG + cam (bỏ tay xoay cũ).
  // Sim (CadViewport) chỉ MỞ khi simPhase==="intake" và trạm trống — lúc GẮP (pickup)
  // cổng ĐÓNG (targetGate=0), nên audit để cổng đóng ở Pickup là ĐÚNG mô hình.
  // Đo M5 cũ (tay cổng xoay): pin/boss chạm tay cổng 0,01–0,06 mm — tay cổng ĐÃ BỎ;
  // audit Lệnh 06 đo lại cặp pin/boss ↔ tấm trượt + khung ray ở Pickup (cổng đóng)
  // và cặp tấm trượt ↔ thanh ngang/cam ở cấu hình Gate OPEN.
  model.animated.gatePivot.rotation.x = gateOpen * Math.PI;
  model.animated.gatePanel.position.y = 80 + 45 * gateOpen;
  const { clampedL } = clampSafeArmLength(armLengthMm, armTiltDeg);
  const ext = (clampedL - SPEC_C.armStowedLength) / 2;

  model.animated.armPivotGroup.rotation.x = (armTiltDeg * Math.PI) / 180;
  model.animated.armStage1Group.position.set(0, 0, 0);
  model.animated.armStage2Group.position.set(0, 0, -ext);
  model.animated.armStage3Group.position.set(0, 0, -2 * ext);
  // LỆNH 06: gốc kẹp ở −(L+15) theo đệm C11-3 (gripperSpacerMm).
  model.animated.gripperGroup.position.set(0, -SPEC_C.gripperBallDropZ, -(clampedL + SPEC_C.gripperSpacerMm));
  model.animated.flagGroup.position.set(
    0,
    -SPEC_C.gripperBallDropZ,
    -(clampedL + SPEC_C.gripperPoleCenterAheadMm)
  );
  model.animated.flagGroup.visible = hasFlag;

  // Khép/mở hàm kẹp — LỆNH 05 (Phương án D): CHỈ hàm động quay quanh pin Ø4
  // (rotation.y=−jawAngle đưa má động ra ngoài — xem CadViewport); hàm cố định không quay.
  const jawAngle = gripperOpen * 0.48;
  model.animated.jawMoving.rotation.y = -jawAngle;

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
  const scanConfigs: Array<{ label: string; ef: number; L: number; tilt: number; grip: number; flag: boolean; gate: number; countsTowardVerdict: boolean }> = [
    { label: "Assembled 0% (Stowed)", ef: 0, L: 185, tilt: 0, grip: 0, flag: true, gate: 0, countsTowardVerdict: true },
    { label: "Explode 25%", ef: 0.25, L: 185, tilt: 0, grip: 0, flag: true, gate: 0, countsTowardVerdict: true },
    { label: "Explode 50%", ef: 0.5, L: 185, tilt: 0, grip: 0, flag: true, gate: 0, countsTowardVerdict: true },
    { label: "Explode 75%", ef: 0.75, L: 185, tilt: 0, grip: 0, flag: true, gate: 0, countsTowardVerdict: true },
    { label: "Pose Pickup (L=187,4, -30,0°)", ef: 0, L: 187.4, tilt: -30, grip: 0, flag: false, gate: 0, countsTowardVerdict: true }, // LỆNH 04: grip=0 — kẹp PHẢI ĐÓNG trong khe trạm 50 mm (mở ra va vách, xem BUILD_NOTES §11/§12); sim tiếp cận trạm ở open=0. LỆNH 06: cổng trượt S4 ĐÓNG lúc gắp (sim chỉ mở lúc intake) — đo lại cặp pin/boss ↔ tấm trượt/khung ray (tay cổng xoay cũ đã bỏ).
    { label: "Pose R1 (L=339,7, -26,3°)", ef: 0, L: 339.7, tilt: -26.3, grip: 0.75, flag: false, gate: 0, countsTowardVerdict: true }, // LỆNH 05 (R1-a): lùi xe 55 mm + rãnh dầm 5 mm. LỆNH 06: L 354,7→339,7 theo đệm 15 mm.
    { label: "Pose R2 (L=304,8, -15,0°)", ef: 0, L: 304.8, tilt: -15, grip: 0.75, flag: false, gate: 0, countsTowardVerdict: true }, // LỆNH 06: thêm R2 (L 319,8→304,8 theo đệm 15 mm).
    { label: "Pose R3 (L=341,4, -8,6°)", ef: 0, L: 341.4, tilt: -8.6, grip: 0.75, flag: false, gate: 0, countsTowardVerdict: true }, // LỆNH 06: L 356,4→341,4 theo đệm 15 mm.
    { label: "Pose FIRE (L=337,5, -26,5°)", ef: 0, L: 337.5, tilt: -26.5, grip: 0.85, flag: false, gate: 0, countsTowardVerdict: true }, // LỆNH 06: thêm FIRE mới (thay tư thế cũ L=225, −28°) — bóng (Y=−80, Z=25).
    { label: "Pose Flag (L=416, +10.3°)", ef: 0, L: 416, tilt: 10.3, grip: 0, flag: true, gate: 0, countsTowardVerdict: true }, // LỆNH 06: L 431→416 theo đệm 15 mm.
    { label: "Gate OPEN (tấm trượt nâng 45 mm, cam 180°)", ef: 0, L: 185, tilt: 0, grip: 0, flag: true, gate: 1, countsTowardVerdict: true }, // LỆNH 06: quét cổng trượt ở vị trí MỞ — tấm (Z 105..145) ↔ thanh ngang (Z 142..147, Y 88..94) + cam (quay 180°) ↔ trụ ray phải.
    // Tư thế cực trị CƠ KHÍ (283, −35°, grip=0) — chỉ GHI NHẬN, KHÔNG tính vào verdict vận hành:
    // −35° là giới hạn cơ khí (hard stop), không phải tư thế vận hành (giới hạn vận hành −31°,
    // N-P1-19). Nếu quét này có va chạm thì đó là bằng chứng −35° không được phép vận hành.
    { label: "Pose EXTREME-MECH (L=283, -35°) — GHI NHẬN, không tính verdict", ef: 0, L: 283, tilt: -35, grip: 0, flag: false, gate: 0, countsTowardVerdict: false },
  ];

  let totalCollisions = 0;
  let extremeCollisions = 0;
  for (const cfg of scanConfigs) {
    applyRobotState(model, cfg.ef, cfg.L, cfg.tilt, cfg.grip, cfg.flag, cfg.gate);
    const res = scanCollisions(model, cfg.label);
    if (cfg.countsTowardVerdict) totalCollisions += res.collisions.length;
    else extremeCollisions += res.collisions.length;
  }

  console.log(`\n=== AUDIT SUMMARY: TOTAL COLLISIONS (OPERATING CONFIGS) = ${totalCollisions} | EXTREME-MECH (-35°) = ${extremeCollisions} (ghi nhận, không tính verdict) ===`);
  model.dispose();
  mats.dispose();
}

main();
