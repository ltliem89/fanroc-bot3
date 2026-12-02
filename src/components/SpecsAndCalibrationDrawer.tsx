import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  Focus,
  Layers,
  ShieldCheck,
  Sliders,
  X,
} from "lucide-react";
import {
  BOM_ITEMS,
  KinematicsState,
  LiveR01Report,
  MODEL_C_MODULES,
  PORT_BUDGET,
  POSE_PRESETS,
  PosePresetId,
  R01_POSE_AUDIT,
  SCORING_TABLE,
  SPEC_C,
  TIMELINE_180S,
  TOTAL_ROBOT_MASS_G,
  VERIFICATION_GATES,
} from "../data/thingbotSpecs";

type DrawerTab = "modules" | "r01" | "ports" | "verify";

interface SpecsAndCalibrationDrawerProps {
  open: boolean;
  onClose: () => void;
  kinematics: KinematicsState;
  onChangeKinematics: (next: KinematicsState) => void;
  onSelectPose: (pose: PosePresetId) => void;
  flagHoleDistanceMm: number;
  onChangeFlagHoleDistance: (mm: number) => void;
  r01Report: LiveR01Report;
  selectedModuleId: string | null;
  isolatedModuleId: string | null;
  onSelectModule: (id: string | null) => void;
  onIsolateModule: (id: string | null) => void;
}

export const SpecsAndCalibrationDrawer: React.FC<SpecsAndCalibrationDrawerProps> = ({
  open,
  onClose,
  kinematics,
  onChangeKinematics,
  onSelectPose,
  flagHoleDistanceMm,
  onChangeFlagHoleDistance,
  r01Report,
  selectedModuleId,
  isolatedModuleId,
  onSelectModule,
  onIsolateModule,
}) => {
  const [tab, setTab] = useState<DrawerTab>("modules");

  if (!open) return null;

  // LỆNH 03 (J, P0-04 + P2-10): xuất BOM thật từ BOM_ITEMS (12 món; 2 món chưa có giá
  // ghi rõ "chưa có giá", không chốt tổng tuyệt đối). Tải file về máy qua Blob — không gửi đi đâu.
  const downloadTextFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };
  const exportBomCsv = () => {
    const header = "Mã,Món,Vật liệu,Kích thước,Số lượng,Đơn vị,Đơn giá (VND),Ghi chú";
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = BOM_ITEMS.map((it) =>
      [
        it.code,
        it.name,
        it.material,
        it.dimensions,
        String(it.qty),
        it.unit,
        it.unitPriceVnd === null ? "chưa có giá" : String(it.unitPriceVnd * it.qty),
        it.priceNote,
      ]
        .map(esc)
        .join(",")
    );
    const pricedTotal = BOM_ITEMS.reduce(
      (sum, it) => sum + (it.unitPriceVnd === null ? 0 : it.unitPriceVnd * it.qty),
      0
    );
    const totalNote = "Tổng phần đã có giá (VND),,,,,,," + String(pricedTotal);
    downloadTextFile(
      "BOM_Bot3_MauC.csv",
      [header, ...rows, totalNote].join("\n"),
      "text/csv"
    );
  };
  const exportBomJson = () => {
    downloadTextFile(
      "BOM_Bot3_MauC.json",
      JSON.stringify(
        {
          robot: "Bot 3 — Mẫu C",
          exportedFrom: "BOM_ITEMS (thingbotSpecs.ts)",
          pricedTotalVnd: BOM_ITEMS.reduce(
            (sum, it) => sum + (it.unitPriceVnd === null ? 0 : it.unitPriceVnd * it.qty),
            0
          ),
          unpricedItems: BOM_ITEMS.filter((it) => it.unitPriceVnd === null).map((it) => it.code),
          items: BOM_ITEMS,
        },
        null,
        2
      ),
      "application/json"
    );
  };

  const selectedMod =
    MODEL_C_MODULES.find((m) => m.id === selectedModuleId) ?? null;

  return (
    <aside
      className="fixed top-16 right-4 bottom-24 w-[min(470px,92vw)] z-30 flex flex-col rounded-2xl bg-white border border-slate-300 shadow-2xl overflow-hidden"
      aria-label="Thông số chế tạo, R01 và ngân sách cổng Mẫu C"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Thông số đóng băng §C.3 & Kiểm chứng
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            14 mô-đun · Tổng ~{(TOTAL_ROBOT_MASS_G / 1000).toFixed(2)} kg · Không súng, không leo
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
          aria-label="Đóng bảng thông số"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Segmented Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1.5 bg-slate-100 border-b border-slate-200 text-xs font-medium">
        {(
          [
            { id: "modules", label: "14 Mảnh", icon: Layers },
            { id: "r01", label: "R01 & Tay", icon: Sliders },
            { id: "ports", label: "Cổng 4+5", icon: Cpu },
            { id: "verify", label: "V-29 & Điểm", icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? "bg-white text-slate-950 font-semibold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 text-xs">
        {/* TAB 1: 14 MẢNH + XUẤT BOM (LỆNH 03, J — tab đã là "14 Mảnh", không còn nhãn "Modules & BOM" gây hiểu nhầm) */}
        {tab === "modules" && (
          <>
            {selectedMod && (
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono-tabular font-bold text-blue-700">
                      {selectedMod.code} · Bước lắp {selectedMod.assemblyStage}/7
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                      {selectedMod.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onIsolateModule(
                        isolatedModuleId === selectedMod.id ? null : selectedMod.id
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer shrink-0 ${
                      isolatedModuleId === selectedMod.id
                        ? "bg-blue-700 text-white"
                        : "bg-white border border-blue-300 text-blue-800 hover:bg-blue-100"
                    }`}
                  >
                    <Focus className="w-3.5 h-3.5" />
                    <span>
                      {isolatedModuleId === selectedMod.id ? "Hiện đủ" : "Cô lập 3D"}
                    </span>
                  </button>
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-1 text-xs">
                  <div>
                    <dt className="text-slate-500">Vật liệu</dt>
                    <dd className="font-medium text-slate-900">{selectedMod.material}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Độ dày / Tiết diện</dt>
                    <dd className="font-medium text-slate-900">{selectedMod.thicknessMm}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Kích thước bao (mm)</dt>
                    <dd className="font-mono-tabular font-semibold text-slate-900">
                      {selectedMod.dimensionsMm.length} × {selectedMod.dimensionsMm.width} ×{" "}
                      {selectedMod.dimensionsMm.height} mm
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Khối lượng dự toán</dt>
                    <dd className="font-mono-tabular font-semibold text-slate-900">
                      {selectedMod.massG} g
                      {selectedMod.portRef ? ` · ${selectedMod.portRef}` : ""}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-500">Khớp nối & Dung sai</dt>
                    <dd className="text-slate-800">
                      {selectedMod.joint.name} — {selectedMod.joint.tolerance} ({selectedMod.joint.fasteners})
                    </dd>
                  </div>
                </dl>

                <p className="text-slate-700 leading-relaxed pt-1 border-t border-blue-200/70">
                  {selectedMod.notes}
                </p>
                <div className="text-[11px] text-slate-500 font-mono-tabular">
                  Tham chiếu: {selectedMod.specRef} · Kiểm chứng:{" "}
                  {selectedMod.verificationDeps.join(", ")}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 pb-1 border-b border-slate-200">
                <span className="text-[11px] font-semibold text-slate-500">
                  Danh mục 14 mảnh phân rã (bấm để chọn trên 3D)
                </span>
                <span className="font-mono-tabular text-[11px] font-semibold text-slate-500">
                  Tay+Kẹp: {r01Report.armAndGripperMassG}/700 g
                </span>
              </div>
              {/* LỆNH 03 (J, P0-04): xuất BOM CSV/JSON thật từ BOM_ITEMS — 12 món, 2 món chưa có giá (b03, b08) ghi rõ, không chốt tổng tuyệt đối. */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={exportBomCsv}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-700 text-white hover:bg-emerald-800 text-xs font-semibold cursor-pointer"
                  title="Tải BOM_Bot3_MauC.csv — 12 món, 2 món chưa có giá ghi rõ 'chưa có giá'"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Xuất BOM CSV</span>
                </button>
                <button
                  type="button"
                  onClick={exportBomJson}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
                  title="Tải BOM_Bot3_MauC.json — đủ 12 món kèm danh sách món chưa có giá"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Xuất BOM JSON</span>
                </button>
                <span className="text-[11px] text-slate-500">
                  12 món · 2 món chưa có giá (cắt laser, mạch ThingBot) · Tổng phần có giá 1.337.000₫
                </span>
              </div>

              {MODEL_C_MODULES.map((mod) => {
                const isSel = mod.id === selectedModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => onSelectModule(isSel ? null : mod.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isSel
                        ? "bg-blue-50 border-blue-400 text-slate-900"
                        : "bg-white border-slate-200 hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono-tabular font-bold text-blue-700 shrink-0">
                          {mod.code}
                        </span>
                        <span className="font-semibold truncate">{mod.name}</span>
                      </div>
                      <span className="font-mono-tabular text-[11px] text-slate-500 shrink-0">
                        {mod.massG} g
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500 truncate">
                      <span>{mod.thicknessMm}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {mod.dimensionsMm.length}×{mod.dimensionsMm.width}×{mod.dimensionsMm.height} mm
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 2: LIVE R01 & KINEMATICS */}
        {tab === "r01" && (
          <div className="space-y-4">
            {/* Live R01 Verdict */}
            <div
              className={`p-3.5 rounded-xl border ${
                r01Report.r01Pass && r01Report.overlapOk && r01Report.s2TorqueOk
                  ? "bg-emerald-50/70 border-emerald-300"
                  : "bg-red-50/70 border-red-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {r01Report.r01Pass ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-700" />
                  )}
                  <span className="font-bold text-slate-900">
                    {r01Report.r01Pass ? "ĐẠT LUẬT R01" : "CẢNH BÁO VƯỢT R01"} (
                    {r01Report.isStowedPose ? "Tư thế Cất" : "Tư thế Mở rộng"})
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                  Đầu tay ({r01Report.tipYMm}, {r01Report.tipZMm}) mm
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-slate-200/80 font-mono-tabular">
                <div>
                  <div className="text-[11px] text-slate-500">Rộng (Worst)</div>
                  <div className="font-bold text-slate-900">
                    {r01Report.widthWorstMm} / 300 mm
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Biên {r01Report.widthMarginWorstMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Dài (Worst)</div>
                  <div className="font-bold text-slate-900">
                    {r01Report.lengthWorstMm} / {r01Report.isStowedPose ? 300 : 500} mm
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Biên {r01Report.lengthMarginWorstMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Chồng lấn / khớp</div>
                  <div
                    className={`font-bold ${
                      r01Report.overlapOk ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {r01Report.overlapPerJointMm} mm (≥40)
                  </div>
                  <div className="text-[11px] text-slate-600">
                    S2: {r01Report.s2TorqueWithFlag80KgCm}/3,8 kg·cm
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Actuator Sliders */}
            <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-900">
                Điều khiển thủ công 4 Servo Mẫu C (S1–S4)
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-700">S1 — Duỗi tay 3 đoạn (L)</span>
                  <span className="font-mono-tabular font-semibold text-slate-900">
                    {kinematics.armLengthMm} mm
                  </span>
                </div>
                <input
                  type="range"
                  min={SPEC_C.armStowedLength}
                  max={SPEC_C.armMaxLength}
                  step={1}
                  value={kinematics.armLengthMm}
                  onChange={(e) =>
                    onChangeKinematics({
                      ...kinematics,
                      armLengthMm: Number(e.target.value),
                      activePose: "custom",
                    })
                  }
                  className="cad-slider w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-700">S2 — Góc nghiêng tay (4:1)</span>
                  <span className="font-mono-tabular font-semibold text-slate-900">
                    {kinematics.armTiltDeg > 0 ? `+${kinematics.armTiltDeg}°` : `${kinematics.armTiltDeg}°`}
                  </span>
                </div>
                <input
                  type="range"
                  min={SPEC_C.armTiltMinDeg}
                  max={SPEC_C.armTiltMaxDeg}
                  step={1}
                  value={kinematics.armTiltDeg}
                  onChange={(e) =>
                    onChangeKinematics({
                      ...kinematics,
                      armTiltDeg: Number(e.target.value),
                      activePose: "custom",
                    })
                  }
                  className="cad-slider w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-700">S3 — Kẹp V kép</span>
                    <span className="font-mono-tabular text-slate-900">
                      {Math.round(kinematics.gripperOpen * 100)}% mở
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(kinematics.gripperOpen * 100)}
                    onChange={(e) =>
                      onChangeKinematics({
                        ...kinematics,
                        gripperOpen: Number(e.target.value) / 100,
                        activePose: "custom",
                      })
                    }
                    className="cad-slider w-full"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-700">S4 — Ngón chặn</span>
                    <span className="font-mono-tabular text-slate-900">
                      {kinematics.gateOpen > 0.5 ? "Mở nhả" : "Đang giữ"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(kinematics.gateOpen * 100)}
                    onChange={(e) =>
                      onChangeKinematics({
                        ...kinematics,
                        gateOpen: Number(e.target.value) / 100,
                        activePose: "custom",
                      })
                    }
                    className="cad-slider w-full"
                  />
                </div>
              </div>

              {/* V-29 Flag hole sensitivity check */}
              <div className="pt-2 border-t border-slate-200">
                <div className="flex justify-between mb-1">
                  <span className="text-slate-700 font-medium">
                    Giả định đo V-29 (tâm lỗ cờ cách chân núi)
                  </span>
                  <span
                    className={`font-mono-tabular font-bold ${
                      flagHoleDistanceMm > 237 ? "text-red-700" : "text-blue-700"
                    }`}
                  >
                    {flagHoleDistanceMm} mm
                  </span>
                </div>
                <input
                  type="range"
                  min={180}
                  max={250}
                  step={1}
                  value={flagHoleDistanceMm}
                  onChange={(e) => onChangeFlagHoleDistance(Number(e.target.value))}
                  className="cad-slider w-full"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  {flagHoleDistanceMm > 237
                    ? "CẢNH BÁO §C.3: Lỗ >237 mm khiến tổng dài >497 mm (biên <3 mm) — PHẢI tính lại tay cờ!"
                    : "Danh nghĩa 200 mm (dài 460 mm, biên 37 mm). Tới 220 mm vẫn đạt (dài 480 mm, biên 20 mm)."}
                </p>
              </div>
            </div>

            {/* Quick Pose Target Table from §C.3 */}
            <div>
              <div className="font-semibold text-slate-900 mb-2">
                Bảng tầm với & góc S2 đóng băng (§C.3)
              </div>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-[11px] text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-2.5">Mục tiêu</th>
                      <th className="py-2 px-2 font-mono-tabular">L (mm)</th>
                      <th className="py-2 px-2 font-mono-tabular">S2</th>
                      <th className="py-2 px-2 text-right">Thử</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {POSE_PRESETS.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-2 px-2.5 font-medium text-slate-800">
                          {p.shortLabel}
                        </td>
                        <td className="py-2 px-2 font-mono-tabular text-slate-700">
                          {p.armLengthMm}
                        </td>
                        <td className="py-2 px-2 font-mono-tabular text-slate-700">
                          {p.armTiltDeg > 0 ? `+${p.armTiltDeg}°` : `${p.armTiltDeg}°`}
                        </td>
                        <td className="py-2 px-2 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectPose(p.id)}
                            className="px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] hover:bg-blue-700 cursor-pointer"
                          >
                            Chạy
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3-Pose Official R01 Audit Table */}
            <div>
              <div className="font-semibold text-slate-900 mb-2">
                Bảng kiểm R01 ở 3 tư thế (worst-case ±3 mm)
              </div>
              <div className="space-y-2">
                {R01_POSE_AUDIT.map((row) => (
                  <div
                    key={row.pose}
                    className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">{row.pose}</span>
                      <span className="font-mono-tabular font-bold text-emerald-700 shrink-0">
                        {row.result}
                      </span>
                    </div>
                    <div className="font-mono-tabular text-[11px] text-slate-700">
                      Danh nghĩa: {row.nominal} · Worst: {row.worstCase} · Biên: {row.margin}
                    </div>
                    <p className="text-[11px] text-slate-500">{row.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PORT BUDGET (§C.4) */}
        {tab === "ports" && (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
              <div className="font-semibold text-slate-900">
                Tổng ngân sách mạch ThingBot (§C.4)
              </div>
              <p className="mt-1 leading-relaxed">
                Động cơ TT: <strong className="font-mono-tabular">4/4</strong> (M1–M4) ·
                Servo: <strong className="font-mono-tabular">4 dùng + 1 dự phòng</strong> (S1, S2 MG996R; S3, S4 SG90; S5 SG90 dự phòng) ·
                Cảm biến màu: <strong className="font-mono-tabular">1</strong> (TCS3200) ·
                Công tắc hành trình: <strong className="font-mono-tabular">0</strong>.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-[11px] text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-2.5">Cổng</th>
                    <th className="py-2 px-2">Cơ cấu & Phần cứng</th>
                    <th className="py-2 px-2 text-right">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PORT_BUDGET.map((p) => (
                    <tr key={p.port} className="align-top">
                      <td className="py-2 px-2.5 font-mono-tabular font-bold text-blue-700 whitespace-nowrap">
                        {p.port}
                      </td>
                      <td className="py-2 px-2">
                        <div className="font-semibold text-slate-900">{p.mechanism}</div>
                        <div className="text-[11px] text-slate-600">{p.hardware}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{p.role}</div>
                      </td>
                      <td className="py-2 px-2 text-right whitespace-nowrap">
                        <span
                          className={`text-[11px] font-semibold ${
                            p.status === "Dự phòng" ? "text-amber-700" : "text-emerald-700"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: VERIFICATION GATES (V-29 / V-C1 / V-C2) & SCORING (§C.5) */}
        {tab === "verify" && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Điều kiện tiên quyết P0 trước khi cắt laser / in 3D (§6 & §C.7)</span>
              </div>
              <p className="text-amber-900/90 leading-relaxed">
                Mô hình 3D này chốt đúng bảng §C.3 để mô phỏng và duyệt thiết kế. Trước khi cắt
                Formex/Mica thật, đội phải đo đạt P0: <strong>V-29</strong> (lỗ cờ thật),{" "}
                <strong>V-C1</strong> (hút gầm 20/20 bóng), <strong>V-C2</strong> (đọc màu FIFO
                ≥19/20) và <strong>V-1</strong> (kích thước mạch ThingBot — hiện giữ rãnh ±15 mm).
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900">
                Danh sách hạng mục đo & thử nghiệm (§C.7)
              </div>
              {VERIFICATION_GATES.map((g) => (
                <div
                  key={g.code}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      <span className="font-mono-tabular text-blue-700 mr-1.5">{g.code}</span>
                      {g.title}
                    </span>
                    <span
                      className={`font-mono-tabular text-[11px] font-bold shrink-0 ${
                        g.priority === "P0" ? "text-red-700" : "text-slate-600"
                      }`}
                    >
                      {g.priority}
                      {g.blocksCutting ? " · Chặn cắt" : ""}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">{g.criteria}</p>
                </div>
              ))}
            </div>

            {/* V4 Scoring Table */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="font-semibold text-slate-900">
                Điểm đóng góp luật V4 (180 s · Hệ số ×1,00 hoãn leo)
              </div>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <tbody className="divide-y divide-slate-100">
                    {SCORING_TABLE.map((row) => (
                      <tr key={row.task}>
                        <td className="py-1.5 px-2.5">
                          <div className="font-medium text-slate-900">{row.task}</div>
                          <div className="text-[11px] text-slate-500">{row.method}</div>
                        </td>
                        <td className="py-1.5 px-2.5 text-right font-mono-tabular font-bold text-slate-900 whitespace-nowrap">
                          {row.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 180s Timeline */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-semibold text-slate-700">
                <span>Phân bổ Timeline trận 180 giây</span>
                <span className="font-mono-tabular">Lượt 2: 55 s · Đệm: 40 s</span>
              </div>
              <div className="flex h-3 rounded-full overflow-hidden border border-slate-200">
                {TIMELINE_180S.map((seg) => (
                  <div
                    key={seg.step}
                    style={{
                      width: `${(seg.durationS / 180) * 100}%`,
                      backgroundColor: seg.color,
                    }}
                    title={`${seg.step}: ${seg.durationS}s`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
                {TIMELINE_180S.map((seg) => (
                  <span key={seg.step} className="inline-flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-xs inline-block"
                      style={{ backgroundColor: seg.color }}
                    />
                    {seg.step} ({seg.durationS}s)
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
