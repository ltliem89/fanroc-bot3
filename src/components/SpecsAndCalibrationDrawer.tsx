import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  FileCode2,
  Focus,
  Layers,
  Lock,
  Printer,
  ShieldCheck,
  Sliders,
  X,
} from "lucide-react";
import {
  BOM_ITEMS,
  buildAllPosesR01Table,
  clampSafeArmLength,
  KinematicsState,
  LASER_SHEETS,
  LiveR01Report,
  MODEL_C_MODULES,
  PartStatus,
  PETG_STL_LIST,
  PORT_BUDGET,
  POSE_PRESETS,
  PosePresetId,
  SCORING_TABLE,
  SPEC_C,
  SUB_PARTS_56,
  TIMELINE_180S,
  TOTAL_ROBOT_MASS_G,
  VERIFICATION_GATES,
} from "../data/thingbotSpecs";
import {
  generateBomCsv,
  generateFullFabricationJson,
  generateLaserSheetDxf,
  generateLaserSheetSvg,
  generateStlAsciiForPart,
  triggerBrowserDownload,
} from "../utils/fabricationExport";

type DrawerTab = "modules" | "r01" | "fabrication" | "verify";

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
  const [statusFilter, setStatusFilter] = useState<"ALL" | PartStatus>("ALL");

  const allPosesR01 = useMemo(
    () => buildAllPosesR01Table(flagHoleDistanceMm),
    [flagHoleDistanceMm]
  );

  const statusCounts = useMemo(
    () => ({
      CHOT: SUB_PARTS_56.filter((p) => p.status === "CHỐT").length,
      CHUA_DO: SUB_PARTS_56.filter((p) => p.status === "CHƯA ĐO").length,
      CHO_QUYET: SUB_PARTS_56.filter((p) => p.status === "CHỜ QUYẾT").length,
    }),
    []
  );

  const filteredSubParts = useMemo(() => {
    return SUB_PARTS_56.filter((part) => {
      if (selectedModuleId && part.moduleId !== selectedModuleId) return false;
      if (statusFilter !== "ALL" && part.status !== statusFilter) return false;
      return true;
    });
  }, [selectedModuleId, statusFilter]);

  const bomPricedTotalVnd = useMemo(
    () =>
      BOM_ITEMS.reduce(
        (sum, item) =>
          sum + (item.unitPriceVnd !== null ? item.unitPriceVnd * item.qty : 0),
        0
      ),
    []
  );

  if (!open) return null;

  const selectedMod =
    MODEL_C_MODULES.find((m) => m.id === selectedModuleId) ?? null;

  const interlockCheck = clampSafeArmLength(
    kinematics.armLengthMm,
    kinematics.armTiltDeg
  );

  return (
    <aside
      className="fixed top-16 right-4 bottom-24 w-[min(520px,94vw)] z-30 flex flex-col rounded-2xl bg-white border border-slate-300 shadow-2xl overflow-hidden"
      aria-label="Hồ sơ kỹ thuật 56 mảnh, R01, DXF/STL/BOM và Kiểm chứng Mẫu C"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Hồ sơ Kỹ thuật & Chế tạo Mẫu C (Lệnh 01 + Lệnh 02)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            14 cụm · 56 mảnh (1 unit = 1 mm) · Khối lượng tính từ V×ρ ={" "}
            {(TOTAL_ROBOT_MASS_G / 1000).toFixed(2)} kg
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
            { id: "modules", label: "14 Cụm · 56 Mảnh", icon: Layers },
            { id: "r01", label: "R01 & Liên động", icon: Sliders },
            { id: "fabrication", label: "DXF · STL · BOM", icon: Printer },
            { id: "verify", label: "Cổng & V-29", icon: ShieldCheck },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? "bg-white text-slate-950 font-semibold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 text-xs">
        {/* TAB 1: 14 MODULES & 56 SUB-PARTS */}
        {tab === "modules" && (
          <>
            {/* Lệnh 02 Core Corrections Summary Banner */}
            <div className="p-3 rounded-xl bg-amber-50/90 border border-amber-300 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-amber-950">
                  Trạng thái 56 mảnh theo Lệnh 02 (§3 & §5)
                </span>
                <span className="font-mono-tabular text-[11px] font-semibold text-amber-900">
                  {statusCounts.CHOT} CHỐT · {statusCounts.CHUA_DO} CHƯA ĐO ·{" "}
                  {statusCounts.CHO_QUYET} CHỜ QUYẾT
                </span>
              </div>
              <ul className="text-[11px] text-amber-900 space-y-0.5 list-disc pl-4">
                <li>
                  <strong>Cua U (C05-4):</strong> Đang{" "}
                  <span className="font-bold underline">CHỜ ÔNG CHỦ QUYẾT</span> giữa{" "}
                  <code>R=25</code> và <code>R≈40</code>. Phương án hiển thị{" "}
                  <code>R=25, tâm Y=210</code> là <strong>ĐỀ XUẤT CHỜ DUYỆT</strong>.
                </li>
                <li>
                  <strong>Ngón kẹp S3 (C12-3):</strong> Dài{" "}
                  <code>Lf = 28 mm ≤ 30 mm</code> (rộng cụm <code>40 mm &lt; 44 mm</code>),
                  ôm bóng Ø40 dưới xích đạo 8 mm (hệ số an toàn 18×, chờ thử V-C4).
                </li>
                <li>
                  <strong>TCS3200 (C04-5/6):</strong> Đặt đứng nhìn{" "}
                  <strong>NGANG (+X)</strong> ở <code>15,0 ± 2,0 mm</code> tại{" "}
                  <code>Z = 80 mm</code> (đã bỏ khe 4 mm nhìn xuống).
                </li>
              </ul>
            </div>

            {selectedMod && (
              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono-tabular font-bold text-blue-700">
                      {selectedMod.code} · Bước lắp {selectedMod.assemblyStage}/10
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                      {selectedMod.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onIsolateModule(
                          isolatedModuleId === selectedMod.id ? null : selectedMod.id
                        )
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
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
                    <button
                      type="button"
                      onClick={() => onSelectModule(null)}
                      className="px-2 py-1 rounded-md bg-white border border-slate-300 text-slate-600 hover:bg-slate-100 text-[11px] cursor-pointer"
                    >
                      Tất cả
                    </button>
                  </div>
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
                    <dt className="text-slate-500">Kích thước bao 3D (sai số ≤0,5 mm)</dt>
                    <dd className="font-mono-tabular font-semibold text-slate-900">
                      {selectedMod.dimensionsMm.length} × {selectedMod.dimensionsMm.width} ×{" "}
                      {selectedMod.dimensionsMm.height} mm
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Khối lượng (V × ρ)</dt>
                    <dd className="font-mono-tabular font-semibold text-slate-900">
                      {selectedMod.massG} g
                      {selectedMod.portRef ? ` · ${selectedMod.portRef}` : ""}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-slate-500">Ghi chú khối lượng & Dung sai</dt>
                    <dd className="text-slate-800">
                      {selectedMod.massNote} — {selectedMod.joint.name} ({selectedMod.joint.fasteners})
                    </dd>
                  </div>
                </dl>

                <p className="text-slate-700 leading-relaxed pt-1 border-t border-blue-200/70">
                  {selectedMod.notes}
                </p>
              </div>
            )}

            {/* 14 Modules Selector List */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pb-1 border-b border-slate-200">
                <span>14 Mô-đun C01–C14 (bấm để lọc mảnh & chọn trên 3D)</span>
                <span className="font-mono-tabular">
                  Tay+Kẹp (C09..C12): {r01Report.armAndGripperMassG} g ≤ 700 g
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1.5 max-h-60 overflow-y-auto pr-1">
                {MODEL_C_MODULES.map((mod) => {
                  const isSel = mod.id === selectedModuleId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onSelectModule(isSel ? null : mod.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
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
                        <span className="font-mono-tabular text-[11px] text-slate-600 shrink-0">
                          {mod.dimensionsMm.length}×{mod.dimensionsMm.width}×
                          {mod.dimensionsMm.height} mm · {mod.massG} g
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 56 Sub-Parts Table (§3 Lệnh 02) */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900">
                  Bảng 56 mảnh chi tiết (§3 Lệnh 02 — hiển thị {filteredSubParts.length}/56)
                </span>
                <div className="flex items-center gap-1">
                  {(["ALL", "CHỐT", "CHƯA ĐO", "CHỜ QUYẾT"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
                        statusFilter === st
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {st === "ALL" ? "Tất cả (56)" : st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
                {filteredSubParts.map((part) => {
                  const badgeStyle =
                    part.status === "CHỐT"
                      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                      : part.status === "CHỜ QUYẾT"
                        ? "bg-amber-100 text-amber-900 border-amber-400"
                        : "bg-purple-100 text-purple-800 border-purple-300";
                  return (
                    <div
                      key={part.code}
                      onClick={() => onSelectModule(part.moduleId)}
                      className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50/40 border border-slate-200 space-y-1 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-mono-tabular font-bold text-blue-700 shrink-0">
                            {part.code}
                          </span>
                          <span className="font-semibold text-slate-900 truncate">
                            {part.name}
                          </span>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-bold shrink-0 ${badgeStyle}`}
                        >
                          {part.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-600 font-mono-tabular">
                        <span>{part.shape}</span>
                        <span>·</span>
                        <span>{part.material}</span>
                        <span>·</span>
                        <span className="font-semibold text-slate-800">
                          {part.dimensionsText}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600">
                        <span className="text-slate-500">Hiệu chỉnh Lệnh 02:</span>{" "}
                        {part.changeNote}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: LIVE R01 & HARD INTERLOCK */}
        {tab === "r01" && (
          <div className="space-y-4">
            {/* Live R01 Verdict */}
            <div
              className={`p-3.5 rounded-xl border ${
                r01Report.r01Pass && r01Report.overlapOk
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
                  Mặt trước Y={r01Report.frontmostYMm} mm
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-slate-200/80 font-mono-tabular">
                <div>
                  <div className="text-[11px] text-slate-500">Rộng (Worst)</div>
                  <div className="font-bold text-slate-900">
                    {r01Report.widthWorstMm} / 300 mm
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Danh nghĩa {r01Report.widthNominalMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Dài thực (Worst)</div>
                  <div className="font-bold text-slate-900">
                    {r01Report.lengthWorstMm} / {r01Report.isStowedPose ? 300 : 500} mm
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Danh nghĩa {r01Report.lengthNominalMm} mm
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Cao thực (Worst)</div>
                  <div className="font-bold text-slate-900">
                    {r01Report.heightWorstMm} / 850 mm
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Danh nghĩa {r01Report.heightNominalMm} mm
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span>
                  Chồng lấn:{" "}
                  <strong className="font-mono-tabular text-emerald-800">
                    {r01Report.overlapPerJointMm} mm/khớp (≥40 mm)
                  </strong>
                </span>
                <span>
                  Đầu kẹp (Lf=28):{" "}
                  <strong className="font-mono-tabular">
                    Y={r01Report.tipYMm}, Z={r01Report.tipZMm} mm
                  </strong>
                </span>
              </div>
            </div>

            {/* Hard L-by-Angle Interlock & S2 4:1 Torque Box */}
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-bold text-blue-950">
                  <Lock className="w-3.5 h-3.5 text-blue-700" />
                  <span>Liên động cứng L-theo-góc S2 (§4.2 Lệnh 02)</span>
                </div>
                <span className="font-mono-tabular text-[11px] font-bold text-blue-800">
                  L_max({kinematics.armTiltDeg}°) = {interlockCheck.maxL} mm
                </span>
              </div>
              <p className="text-[11px] text-slate-700 leading-snug">
                {r01Report.flagReleaseReason}
              </p>
              <div className="pt-1.5 border-t border-blue-200/80 grid grid-cols-3 gap-2 font-mono-tabular text-[11px]">
                <div>
                  <div className="text-slate-500">S2 4:1 (Không cờ)</div>
                  <div className="font-bold text-emerald-700">
                    {r01Report.s2TorqueNoFlagKgCm} / 3,76 kg·cm
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">S2 4:1 (+Cờ 50 g)</div>
                  <div className="font-bold text-amber-700">
                    {r01Report.s2TorqueWithFlag50KgCm} kg·cm
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">S2 4:1 (+Cờ 80 g)</div>
                  <div className="font-bold text-red-700">
                    {r01Report.s2TorqueWithFlag80KgCm} kg·cm (!V-9)
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-600">
                *Hộp số S2 thực 4:1 (Z48/Z12, m=1,25). Với ngân sách tay 0,70 kg + cờ 80 g tại
                L=431 mm, tải tĩnh đạt {r01Report.s2TorqueWithFlag80KgCm} kg·cm (&gt;3,76 kg·cm
                giới hạn 40% MG996R) — giữ tay ≤0,55 kg hoặc nâng lên 5:1 (Z60/Z12) nếu V-9 đo
                stall &lt;9,4 kg·cm.
              </p>
            </div>

            {/* Direct Actuator Sliders with Hard Interlock */}
            <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">
                  Điều khiển thủ công 4 Servo (có khóa liên động cứng)
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={kinematics.hasFlagInGripper}
                    onChange={(e) => {
                      const hasFlag = e.target.checked;
                      const clamped = clampSafeArmLength(
                        kinematics.armLengthMm,
                        kinematics.armTiltDeg
                      );
                      onChangeKinematics({
                        ...kinematics,
                        hasFlagInGripper: hasFlag,
                        armLengthMm: clamped.clampedL,
                      });
                    }}
                  />
                  <span>Mang cờ trong kẹp S3</span>
                </label>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-700">
                    S1 — Duỗi tay 3 đoạn (khóa ≤{interlockCheck.maxL} mm)
                  </span>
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
                  onChange={(e) => {
                    const reqL = Number(e.target.value);
                    const clamped = clampSafeArmLength(
                      reqL,
                      kinematics.armTiltDeg
                    );
                    onChangeKinematics({
                      ...kinematics,
                      armLengthMm: clamped.clampedL,
                      activePose: "custom",
                    });
                  }}
                  className="cad-slider w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-700">S2 — Góc nghiêng tay (Z12→Z48 4:1)</span>
                  <span className="font-mono-tabular font-semibold text-slate-900">
                    {kinematics.armTiltDeg > 0
                      ? `+${kinematics.armTiltDeg}°`
                      : `${kinematics.armTiltDeg}°`}
                  </span>
                </div>
                <input
                  type="range"
                  min={SPEC_C.armTiltMinDeg}
                  max={SPEC_C.armTiltMaxDeg}
                  step={0.5}
                  value={kinematics.armTiltDeg}
                  onChange={(e) => {
                    const nextTilt = Number(e.target.value);
                    const clamped = clampSafeArmLength(
                      kinematics.armLengthMm,
                      nextTilt
                    );
                    onChangeKinematics({
                      ...kinematics,
                      armTiltDeg: nextTilt,
                      armLengthMm: clamped.clampedL,
                      activePose: "custom",
                    });
                  }}
                  className="cad-slider w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-700">S3 — Kẹp ngón 28 mm</span>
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
                    <span className="text-slate-700">S4 — Chặn trạm chờ</span>
                    <span className="font-mono-tabular text-slate-900">
                      {kinematics.activePose === "pickup"
                        ? "KHÓA (Tay ở trạm)"
                        : kinematics.gateOpen > 0.5
                          ? "Mở nhả"
                          : "Đang giữ"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    disabled={kinematics.activePose === "pickup"}
                    value={
                      kinematics.activePose === "pickup"
                        ? 0
                        : Math.round(kinematics.gateOpen * 100)
                    }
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
                    Tham số V-29 [CHƯA ĐO]: Tâm lỗ cờ cách chân núi
                  </span>
                  <span
                    className={`font-mono-tabular font-bold ${
                      flagHoleDistanceMm > 220 ? "text-red-700" : "text-blue-700"
                    }`}
                  >
                    {flagHoleDistanceMm} mm
                  </span>
                </div>
                <input
                  type="range"
                  min={185}
                  max={245}
                  step={0.5}
                  value={flagHoleDistanceMm}
                  onChange={(e) => onChangeFlagHoleDistance(Number(e.target.value))}
                  className="cad-slider w-full"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  CAD TiFa danh nghĩa 195–214 mm (trung bình 204,5 mm → L=431 mm, dài R01 481,4 mm).
                  Mọi kích thước phụ thuộc V-29 giữ dạng tham số chờ đo thật trên 4 núi.
                </p>
              </div>
            </div>

            {/* All-Pose R01 Table measured from true frontmost point (§4.3 Lệnh 02) */}
            <div>
              <div className="font-semibold text-slate-900 mb-2">
                Bảng R01 đo từ mặt trước nhất thật ở MỌI tư thế (§4.3 Lệnh 02)
              </div>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-2">Tư thế (L, S2)</th>
                      <th className="py-2 px-1.5 font-mono-tabular">Rộng×Dài×Cao</th>
                      <th className="py-2 px-1.5 font-mono-tabular">Worst (±3)</th>
                      <th className="py-2 px-1.5 text-right">R01</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allPosesR01.map((row) => (
                      <tr key={row.poseId} className="hover:bg-slate-50">
                        <td className="py-1.5 px-2">
                          <div className="font-semibold text-slate-900">{row.label}</div>
                          <div className="font-mono-tabular text-[10px] text-slate-500">
                            L={row.armLengthMm} · S2=
                            {row.armTiltDeg > 0 ? `+${row.armTiltDeg}°` : `${row.armTiltDeg}°`} ·
                            Y_trước={row.frontmostYMm}
                          </div>
                        </td>
                        <td className="py-1.5 px-1.5 font-mono-tabular text-slate-800 whitespace-nowrap">
                          {row.widthNominalMm}×{row.lengthNominalMm}×{row.heightNominalMm}
                        </td>
                        <td className="py-1.5 px-1.5 font-mono-tabular text-slate-600 whitespace-nowrap">
                          {row.widthWorstMm}×{row.lengthWorstMm}×{row.heightWorstMm}
                        </td>
                        <td className="py-1.5 px-1.5 text-right whitespace-nowrap">
                          <span
                            className={`font-bold ${
                              row.pass ? "text-emerald-700" : "text-red-700"
                            }`}
                          >
                            {row.pass ? "ĐẠT" : "VƯỢT"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {POSE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectPose(p.id)}
                    className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-[11px] hover:bg-blue-700 cursor-pointer"
                  >
                    Thử {p.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FABRICATION PACKAGE (DXF, SVG, STL, BOM) */}
        {tab === "fabrication" && (
          <div className="space-y-4">
            {/* One-click master export bar */}
            <div className="p-3.5 rounded-xl bg-slate-900 text-white space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-xs">
                    Trọn bộ Hồ sơ Chế tạo Mẫu C (1 unit = 1 mm)
                  </div>
                  <div className="text-[11px] text-slate-300">
                    7 bản vẽ laser DXF/SVG · 11 file in 3D PETG STL · Bảng BOM CSV/JSON
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    triggerBrowserDownload(
                      "bom_bot3_mau_c.csv",
                      generateBomCsv(),
                      "text/csv;charset=utf-8"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải BOM (.CSV)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerBrowserDownload(
                      "ho_so_che_tao_bot3_mau_c.json",
                      generateFullFabricationJson(),
                      "application/json;charset=utf-8"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
                >
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Tải Hồ sơ 56 mảnh (.JSON)</span>
                </button>
              </div>
            </div>

            {/* Section A: 7 Laser DXF / SVG Sheets */}
            <div className="space-y-2">
              <div className="font-bold text-slate-900">
                1. Bản vẽ cắt laser CNC Formex 10 mm & Mica 5 mm (DXF R12 & SVG 1:1)
              </div>
              {LASER_SHEETS.map((sheet) => (
                <div
                  key={sheet.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-tabular font-bold text-blue-700 mr-1.5">
                        {sheet.partCode}
                      </span>
                      <span className="font-semibold text-slate-900">{sheet.name}</span>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        sheet.status === "CHỐT"
                          ? "bg-emerald-100 text-emerald-800"
                          : sheet.status === "CHỜ QUYẾT"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {sheet.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono-tabular">
                    {sheet.material} · Khổ {sheet.widthMm}×{sheet.heightMm} mm · SL ×
                    {sheet.quantity} · {sheet.holes.length} lỗ/ô khoét thật
                  </div>
                  <div className="text-[11px] text-slate-500">{sheet.assemblyNote}</div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        triggerBrowserDownload(
                          `${sheet.id}.dxf`,
                          generateLaserSheetDxf(sheet),
                          "application/dxf"
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 hover:bg-blue-700 text-white text-[11px] font-semibold cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>Tải {sheet.id}.dxf</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerBrowserDownload(
                          `${sheet.id}.svg`,
                          generateLaserSheetSvg(sheet),
                          "image/svg+xml"
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-[11px] font-semibold cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>Bản vẽ {sheet.id}.svg</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Section B: 11 PETG 3D Printed STL Files */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="font-bold text-slate-900">
                2. Danh sách 11 file STL chi tiết in 3D PETG (bàn in ≥200×200 mm cho 3 ống tay)
              </div>
              {PETG_STL_LIST.map((stl) => (
                <div
                  key={stl.id}
                  className="p-3 rounded-xl bg-white border border-slate-200 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <span className="font-mono-tabular font-bold text-blue-700 mr-1.5">
                        {stl.partCode}
                      </span>
                      <span className="font-semibold text-slate-900">{stl.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        triggerBrowserDownload(
                          `${stl.id}.stl`,
                          generateStlAsciiForPart(stl),
                          "model/stl"
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-semibold shrink-0 cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>.STL</span>
                    </button>
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono-tabular">
                    Kích thước: {stl.dimensionsMm} · SL ×{stl.quantity} · Infill{" "}
                    {stl.infillPct}% · Bàn in: {stl.minBedMm}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Hướng in: {stl.orientation} ({stl.support}) — {stl.note}
                  </div>
                </div>
              ))}
            </div>

            {/* Section C: Real BOM Table */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">
                  3. Bảng BOM giá thật từng món (R-C10)
                </span>
                <span className="font-mono-tabular font-bold text-emerald-700">
                  Tạm tính: {bomPricedTotalVnd.toLocaleString("vi-VN")} đ
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Các mục chưa có báo giá cố định (Mạch ThingBot b08 & Công cắt laser CNC địa phương
                b03) được ghi rõ <strong>"Chưa có giá"</strong> theo đúng quy tắc R-C10.
              </p>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-2">Linh kiện / Vật tư</th>
                      <th className="py-2 px-1.5 text-center">SL</th>
                      <th className="py-2 px-2 text-right">Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {BOM_ITEMS.map((item) => {
                      const total =
                        item.unitPriceVnd !== null ? item.unitPriceVnd * item.qty : null;
                      return (
                        <tr key={item.id}>
                          <td className="py-1.5 px-2">
                            <div className="font-medium text-slate-900">
                              <span className="font-mono-tabular text-blue-700 mr-1">
                                {item.code}
                              </span>
                              {item.name}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {item.dimensions} · {item.priceNote}
                            </div>
                          </td>
                          <td className="py-1.5 px-1.5 text-center font-mono-tabular text-slate-700 whitespace-nowrap">
                            {item.qty} {item.unit}
                          </td>
                          <td className="py-1.5 px-2 text-right font-mono-tabular font-semibold whitespace-nowrap">
                            {total !== null ? (
                              <span className="text-slate-900">
                                {total.toLocaleString("vi-VN")} đ
                              </span>
                            ) : (
                              <span className="text-amber-700">Chưa có giá</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PORT BUDGET & VERIFICATION GATES */}
        {tab === "verify" && (
          <div className="space-y-4">
            {/* Port Budget 4 TT + 5 Servo */}
            <div className="space-y-2">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-blue-700" />
                <span>Bảng ngân sách cổng ThingBot: 4 TT + 5 Servo (§C.4)</span>
              </div>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-2 px-2">Cổng</th>
                      <th className="py-2 px-2">Cơ cấu & Vai trò</th>
                      <th className="py-2 px-2 text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {PORT_BUDGET.map((p) => (
                      <tr key={p.port} className="align-top">
                        <td className="py-1.5 px-2 font-mono-tabular font-bold text-blue-700 whitespace-nowrap">
                          {p.port}
                        </td>
                        <td className="py-1.5 px-2">
                          <div className="font-semibold text-slate-900">
                            {p.mechanism} ({p.hardware})
                          </div>
                          <div className="text-[10px] text-slate-500">{p.role}</div>
                        </td>
                        <td className="py-1.5 px-2 text-right whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              p.status === "Dự phòng"
                                ? "text-amber-700"
                                : "text-emerald-700"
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

            {/* Verification Gates */}
            <div className="space-y-1.5 pt-2 border-t border-slate-200">
              <div className="font-bold text-slate-900">
                Danh sách 11 cổng đo & thử nghiệm bắt buộc trước khi chốt cắt (§C.7)
              </div>
              {VERIFICATION_GATES.map((g) => (
                <div
                  key={g.code}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      <span className="font-mono-tabular text-blue-700 mr-1.5">
                        {g.code}
                      </span>
                      {g.title}
                    </span>
                    <span
                      className={`font-mono-tabular text-[10px] font-bold shrink-0 px-1.5 py-0.5 rounded ${
                        g.priority === "P0"
                          ? "bg-red-100 text-red-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {g.priority} · {g.measuredStatus}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">{g.criteria}</p>
                </div>
              ))}
            </div>

            {/* V4 Scoring Table & Timeline */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="font-bold text-slate-900">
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
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
