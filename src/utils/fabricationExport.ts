import * as THREE from "three";
import {
  BOM_ITEMS,
  buildAllPosesR01Table,
  LASER_SHEETS,
  LaserSheetSpec,
  MODEL_C_MODULES,
  PETG_STL_LIST,
  PetgStlSpec,
  SUB_PARTS_56,
} from "../data/thingbotSpecs";

/**
 * Generates an AutoCAD R12 ASCII DXF file (1 unit = 1 mm) directly from a LaserSheetSpec
 * including its outer profile, rectangular cutouts, 30 mm adjustment slots, and circular holes.
 */
export function generateLaserSheetDxf(sheet: LaserSheetSpec): string {
  const lines: string[] = [
    "0",
    "SECTION",
    "2",
    "HEADER",
    "9",
    "$ACADVER",
    "1",
    "AC1009",
    "9",
    "$INSUNITS",
    "70",
    "4", // 4 = Millimeters
    "0",
    "ENDSEC",
    "0",
    "SECTION",
    "2",
    "ENTITIES",
  ];

  const addRect = (x: number, y: number, w: number, h: number, layer: string) => {
    const pts = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ];
    for (let i = 0; i < 4; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % 4];
      lines.push(
        "0",
        "LINE",
        "8",
        layer,
        "10",
        x1.toFixed(2),
        "20",
        y1.toFixed(2),
        "30",
        "0.0",
        "11",
        x2.toFixed(2),
        "21",
        y2.toFixed(2),
        "31",
        "0.0"
      );
    }
  };

  const addCircle = (cx: number, cy: number, r: number, layer: string) => {
    lines.push(
      "0",
      "CIRCLE",
      "8",
      layer,
      "10",
      cx.toFixed(2),
      "20",
      cy.toFixed(2),
      "30",
      "0.0",
      "40",
      r.toFixed(2)
    );
  };

  const addText = (x: number, y: number, height: number, text: string, layer = "ENGRAVE") => {
    const ascii = text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .replace(/[^\x20-\x7E]/g, " ");
    lines.push(
      "0",
      "TEXT",
      "8",
      layer,
      "10",
      x.toFixed(2),
      "20",
      y.toFixed(2),
      "30",
      "0.0",
      "40",
      height.toFixed(2),
      "1",
      ascii
    );
  };

  // Outer cut boundary
  addRect(0, 0, sheet.widthMm, sheet.heightMm, "CUT_OUTER");
  addText(
    4,
    sheet.heightMm + 6,
    4,
    `FANROC 2026 BOT 3 MAU C - ${sheet.partCode} [${sheet.status}] (${sheet.material} ${sheet.thicknessMm}mm) ${sheet.widthMm}x${sheet.heightMm}mm x${sheet.quantity}`
  );
  addText(4, -7, 3, sheet.assemblyNote);

  for (const h of sheet.holes) {
    if (h.rectW && h.rectH) {
      addRect(h.xMm - h.rectW / 2, h.yMm - h.rectH / 2, h.rectW, h.rectH, "CUT_INNER");
      addText(h.xMm - h.rectW / 2 + 1, h.yMm, 2.5, `${h.label} (${h.rectW}x${h.rectH})`);
    } else if (h.slotLengthMm) {
      addRect(
        h.xMm - h.diameterMm / 2,
        h.yMm - h.slotLengthMm / 2,
        h.diameterMm,
        h.slotLengthMm,
        "CUT_INNER"
      );
      addText(h.xMm + 3, h.yMm, 2.2, `${h.label} (${h.diameterMm}x${h.slotLengthMm})`);
    } else if (h.diameterMm > 0) {
      const layer = h.diameterMm <= 4.0 ? "DRILL_M3" : "CUT_INNER";
      addCircle(h.xMm, h.yMm, h.diameterMm / 2, layer);
      addText(h.xMm + h.diameterMm / 2 + 1, h.yMm, 2.2, `${h.label} d=${h.diameterMm}`);
    }
  }

  lines.push("0", "ENDSEC", "0", "EOF");
  return lines.join("\n");
}

/**
 * Generates a dimensioned 1:1 millimeter SVG blueprint for a LaserSheetSpec.
 */
export function generateLaserSheetSvg(sheet: LaserSheetSpec): string {
  const pad = 28;
  const W = sheet.widthMm;
  const H = sheet.heightMm;
  const vbW = W + pad * 2;
  const vbH = H + pad * 2 + 32;
  const ox = pad;
  const oy = pad + 24;

  const strokeColor =
    sheet.status === "CHỐT"
      ? "#0284c7"
      : sheet.status === "CHỜ QUYẾT"
        ? "#d97706"
        : "#7c3aed";

  const holeEls: string[] = [];
  for (const h of sheet.holes) {
    const cx = ox + h.xMm;
    const cy = oy + H - h.yMm;
    if (h.rectW && h.rectH) {
      holeEls.push(
        `  <rect x="${cx - h.rectW / 2}" y="${cy - h.rectH / 2}" width="${h.rectW}" height="${h.rectH}" fill="#fee2e2" stroke="#dc2626" stroke-width="0.9" stroke-dasharray="2,1" />`,
        `  <text x="${cx - h.rectW / 2 + 2}" y="${cy + 2}" font-family="monospace" font-size="4.8" fill="#991b1b">${h.label} (${h.rectW}×${h.rectH})</text>`
      );
    } else if (h.slotLengthMm) {
      holeEls.push(
        `  <rect x="${cx - h.diameterMm / 2}" y="${cy - h.slotLengthMm / 2}" width="${h.diameterMm}" height="${h.slotLengthMm}" rx="${h.diameterMm / 2}" fill="#fef3c7" stroke="#d97706" stroke-width="0.9" />`,
        `  <text x="${cx + 3}" y="${cy + 1.5}" font-family="monospace" font-size="4.2" fill="#92400e">${h.label} (${h.diameterMm}×${h.slotLengthMm})</text>`
      );
    } else if (h.diameterMm > 0) {
      const col = h.diameterMm <= 4.0 ? "#2563eb" : "#dc2626";
      holeEls.push(
        `  <circle cx="${cx}" cy="${cy}" r="${h.diameterMm / 2}" fill="#eff6ff" stroke="${col}" stroke-width="0.9" />`,
        `  <line x1="${cx - h.diameterMm}" y1="${cy}" x2="${cx + h.diameterMm}" y2="${cy}" stroke="${col}" stroke-width="0.35" />`,
        `  <line x1="${cx}" y1="${cy - h.diameterMm}" x2="${cx}" y2="${cy + h.diameterMm}" stroke="${col}" stroke-width="0.35" />`,
        `  <text x="${cx + h.diameterMm / 2 + 1.8}" y="${cy + 1.5}" font-family="monospace" font-size="4.2" fill="${col}">${h.label} Ø${h.diameterMm}</text>`
      );
    }
  }

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" width="${vbW}mm" height="${vbH}mm">`,
    `  <rect width="100%" height="100%" fill="#ffffff" />`,
    `  <text x="${pad}" y="14" font-family="monospace" font-size="7.5" font-weight="bold" fill="#0f172a">FANROC 2026 BOT 3 MẪU C — ${sheet.partCode} [${sheet.status}] | ${sheet.name}</text>`,
    `  <text x="${pad}" y="23" font-family="sans-serif" font-size="5.5" fill="#475569">Vật liệu: ${sheet.material} (${sheet.thicknessMm} mm) | Khổ: ${W}×${H} mm | SL: ×${sheet.quantity} | Dung sai: ${sheet.toleranceText} | ${sheet.kerfStatus}</text>`,
    `  <rect x="${ox}" y="${oy}" width="${W}" height="${H}" fill="#f8fafc" stroke="${strokeColor}" stroke-width="1.4" />`,
    ...holeEls,
    `  <text x="${ox}" y="${oy + H + 11}" font-family="sans-serif" font-size="5.2" fill="#334155">Ghi chú lắp: ${sheet.assemblyNote}</text>`,
    `</svg>`,
  ].join("\n");
}

/**
 * Generates an ASCII STL file (1 unit = 1 mm) for any PetgStlSpec item in PETG_STL_LIST.
 */
export function generateStlAsciiForPart(stlSpec: PetgStlSpec): string {
  const group = new THREE.Group();
  const addBox = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
    m.position.set(x, y, z);
    m.updateMatrix();
    group.add(m);
  };
  const addCyl = (r: number, len: number, x = 0, y = 0, z = 0, rotX = 0) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 28));
    m.rotation.x = rotX;
    m.position.set(x, y, z);
    m.updateMatrix();
    group.add(m);
  };

  switch (stlSpec.id) {
    case "stl_c03_1": // Lõi con lăn Ø34×196 & rãnh định vị cao su
      addCyl(17, 196, 0, 0, 0, Math.PI / 2);
      break;
    case "stl_c03_5": // Gối trục con lăn X=20/220 (lắp bạc đạn 606ZZ)
      addBox(10, 28, 28, 0, 0, 0);
      break;
    case "stl_c04_6": // Gá & chụp che sáng TCS3200 đọc ngang 15 mm
      addBox(16, 36, 36, 0, 0, 0);
      addBox(10, 24, 24, 13, 0, 0);
      break;
    case "stl_c05_5": // Puli dẫn động băng tải Ø20×40 (lỗ trục Ø4)
      addCyl(10, 40, 0, 0, 0, Math.PI / 2);
      addCyl(11.5, 2, 0, 0, -19, Math.PI / 2);
      addCyl(11.5, 2, 0, 0, 19, Math.PI / 2);
      break;
    case "stl_c06_3": // Ngón chặn S4 & gá servo SG90 trạm chờ
      addBox(24, 18, 14, -10, 0, 0);
      addBox(34, 4, 16, 12, 6, 0);
      break;
    case "stl_c08_1": // Bánh răng bị động S2 Z48 (mô-đun 1,25, tỉ số 4:1)
      addCyl(30.0, 8, 0, 0, 0, Math.PI / 2);
      break;
    case "stl_c08_2": // Pinion chủ động S2 Z12 (mô-đun 1,25)
      addCyl(7.5, 8, 0, 0, 0, Math.PI / 2);
      break;
    case "stl_c09_1": // Ống hộp tay Đoạn 1 (44×38, dài 180) + Pinion S1 r=14
      addBox(44, 2.5, 180, 0, -17.75, 0);
      addBox(44, 2.5, 180, 0, 17.75, 0);
      addBox(2.5, 33, 180, -20.75, 0, 0);
      addBox(2.5, 33, 180, 20.75, 0, 0);
      addCyl(14, 7, 0, 25, 0, Math.PI / 2);
      break;
    case "stl_c10_1": // Ống hộp tay Đoạn 2 (38×32, dài 180) + Thanh răng
      addBox(38, 2.5, 180, 0, -14.75, 0);
      addBox(38, 2.5, 180, 0, 14.75, 0);
      addBox(2.5, 27, 180, -17.75, 0, 0);
      addBox(2.5, 27, 180, 17.75, 0, 0);
      addBox(8, 3.5, 155, 0, 17.75, 0);
      break;
    case "stl_c11_1": // Ống hộp tay Đoạn 3 PETG (32×26, dài 180) + Cổ hạ 25
      addBox(32, 2.2, 180, 0, -11.9, 0);
      addBox(32, 2.2, 180, 0, 11.9, 0);
      addBox(2.2, 21.6, 180, -14.9, 0, 0);
      addBox(2.2, 21.6, 180, 14.9, 0, 0);
      addBox(28, 33, 5, 0, -16.5, -92.5);
      break;
    case "stl_c12_1": // Cụm kẹp 2 ngón rãnh V kép S3 (ngón 28 mm, rộng 40 mm)
    default:
      addBox(38, 12, 12, 0, 0, -2);
      addCyl(6, 4, -10.5, 0, -8);
      addCyl(6, 4, 10.5, 0, -8);
      addBox(3.5, 14, 20, -14, -3, -18);
      addBox(3.5, 14, 20, 14, -3, -18);
      break;
  }

  group.updateMatrixWorld(true);
  const safeName = `${stlSpec.id}_${stlSpec.partCode}`.replace(/[^a-zA-Z0-9_]/g, "_");
  const lines: string[] = [`solid ${safeName}`];
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const cb = new THREE.Vector3();
  const ab = new THREE.Vector3();

  group.traverse((obj) => {
    if (!(obj as THREE.Mesh).isMesh) return;
    const mesh = obj as THREE.Mesh;
    const geom = mesh.geometry;
    const pos = geom.attributes.position;
    const idx = geom.index;

    const emitTri = (i0: number, i1: number, i2: number) => {
      vA.fromBufferAttribute(pos, i0).applyMatrix4(mesh.matrixWorld);
      vB.fromBufferAttribute(pos, i1).applyMatrix4(mesh.matrixWorld);
      vC.fromBufferAttribute(pos, i2).applyMatrix4(mesh.matrixWorld);
      cb.subVectors(vC, vB);
      ab.subVectors(vA, vB);
      cb.cross(ab).normalize();
      lines.push(
        `  facet normal ${cb.x.toFixed(5)} ${cb.y.toFixed(5)} ${cb.z.toFixed(5)}`,
        `    outer loop`,
        `      vertex ${vA.x.toFixed(3)} ${vA.y.toFixed(3)} ${vA.z.toFixed(3)}`,
        `      vertex ${vB.x.toFixed(3)} ${vB.y.toFixed(3)} ${vB.z.toFixed(3)}`,
        `      vertex ${vC.x.toFixed(3)} ${vC.y.toFixed(3)} ${vC.z.toFixed(3)}`,
        `    endloop`,
        `  endfacet`
      );
    };

    if (idx) {
      for (let i = 0; i < idx.count; i += 3) {
        emitTri(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
      }
    } else {
      for (let i = 0; i < pos.count; i += 3) {
        emitTri(i, i + 1, i + 2);
      }
    }
  });

  lines.push(`endsolid ${safeName}`);
  return lines.join("\n");
}

/**
 * Generates BOM CSV with UTF-8 BOM header for Excel compatibility.
 */
export function generateBomCsv(): string {
  const header = [
    "Ma_BOM",
    "Ma_Cum",
    "Nhom",
    "Ten_Linh_Kien_Vat_Tu",
    "Vat_Lieu",
    "Quy_Cach_Kich_Thuoc",
    "So_Luong",
    "Don_Vi",
    "Don_Gia_VND",
    "Thanh_Tien_VND",
    "Ghi_Chu_Gia",
  ].join(",");

  let pricedTotalVnd = 0;
  const rows = BOM_ITEMS.map((item) => {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const lineTotal = item.unitPriceVnd !== null ? item.unitPriceVnd * item.qty : null;
    if (lineTotal !== null) pricedTotalVnd += lineTotal;
    return [
      esc(item.id),
      esc(item.code),
      esc(item.category),
      esc(item.name),
      esc(item.material),
      esc(item.dimensions),
      item.qty,
      esc(item.unit),
      item.unitPriceVnd !== null ? item.unitPriceVnd : `"Chưa có giá"`,
      lineTotal !== null ? lineTotal : `"Chưa có giá"`,
      esc(item.priceNote),
    ].join(",");
  });

  rows.push(
    `"TONG_DA_CO_GIA","C01..C14","Tổng cộng các mục đã có báo giá","Chưa gồm mạch ThingBot (b08) & công cắt laser CNC (b03)","N/A","Ngân sách mục tiêu 1,15–1,48 triệu VND",1,"bộ",${pricedTotalVnd},${pricedTotalVnd},"Các mục chưa có giá ghi rõ theo R-C10"`
  );

  return "\uFEFF" + [header, ...rows].join("\n");
}

/**
 * Generates full fabrication & verification JSON package.
 */
export function generateFullFabricationJson(): string {
  const pricedTotalVnd = BOM_ITEMS.reduce(
    (sum, item) => sum + (item.unitPriceVnd !== null ? item.unitPriceVnd * item.qty : 0),
    0
  );
  return JSON.stringify(
    {
      project: "FANROC 2026 — Bot 3 Mẫu C (Hút gầm + Băng ngang Racetrack + Tay thò thụt 3 đoạn)",
      scale: "1 unit = 1 mm",
      compliance: "Lệnh cải tiến 01 + Lệnh cải tiến 02 + Hội đồng thẩm định 7 mặt",
      totalModules: MODEL_C_MODULES.length,
      totalSubParts: SUB_PARTS_56.length,
      statusCounts: {
        CHOT: SUB_PARTS_56.filter((p) => p.status === "CHỐT").length,
        CHUA_DO: SUB_PARTS_56.filter((p) => p.status === "CHƯA ĐO").length,
        CHO_QUYET: SUB_PARTS_56.filter((p) => p.status === "CHỜ QUYẾT").length,
      },
      bomPricedSubtotalVnd: pricedTotalVnd,
      bomBudgetRangeVnd: "1.150.000 - 1.480.000 VND",
      r01PoseAudit: buildAllPosesR01Table(204.5),
      laserSheets: LASER_SHEETS,
      petgStlList: PETG_STL_LIST,
      bomItems: BOM_ITEMS,
      subParts56: SUB_PARTS_56,
    },
    null,
    2
  );
}

/**
 * Triggers a browser file download without window.open/alert.
 */
export function triggerBrowserDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
