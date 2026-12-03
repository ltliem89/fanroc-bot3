import React from "react";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  FileSpreadsheet,
  Flag,
  Focus,
  Layers,
  Mountain,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  X,
} from "lucide-react";
import {
  CameraPresetId,
  POSE_PRESETS,
  PosePresetId,
  RobotModuleSpec,
} from "../data/thingbotSpecs";

interface BottomControlDockProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  explodeFactor: number;
  onChangeExplode: (value: number) => void;
  cameraPreset: CameraPresetId;
  onSelectCameraPreset: (preset: CameraPresetId) => void;
  activePose: PosePresetId | "custom";
  onSelectPose: (pose: PosePresetId) => void;
  simPlaying: boolean;
  onToggleSim: () => void;
  /** LỆNH 03 (F): 2 nút PS2 cho mô phỏng theo sự kiện — chỉ hiện khi đang chạy mô phỏng. */
  onResyncQueue: () => void;
  onReleaseFlag: () => void;
  showArena: boolean;
  onToggleArena: () => void;
  showR01Box: boolean;
  onToggleR01Box: () => void;
  showDimensions: boolean;
  onToggleDimensions: () => void;
  xRayMode: boolean;
  onToggleXRay: () => void;
  selectedModule: RobotModuleSpec | null;
  isolatedModuleId: string | null;
  onToggleIsolate: () => void;
  onClearSelection: () => void;
  onOpenSpecsForSelected: () => void;
  activeAssemblyStage: number | null;
  onExitAssemblyStage: () => void;
}

const CAMERA_OPTIONS: Array<{ id: CameraPresetId; label: string }> = [
  { id: "iso", label: "3/4" },
  { id: "front", label: "Trước" },
  { id: "side", label: "Ngang" },
  { id: "top", label: "Trên" },
  { id: "rear", label: "Sau" },
  { id: "under", label: "Gầm 46" },
];

export const BottomControlDock: React.FC<BottomControlDockProps> = ({
  collapsed,
  onToggleCollapse,
  explodeFactor,
  onChangeExplode,
  cameraPreset,
  onSelectCameraPreset,
  activePose,
  onSelectPose,
  simPlaying,
  onToggleSim,
  onResyncQueue,
  onReleaseFlag,
  showArena,
  onToggleArena,
  showR01Box,
  onToggleR01Box,
  showDimensions,
  onToggleDimensions,
  xRayMode,
  onToggleXRay,
  selectedModule,
  isolatedModuleId,
  onToggleIsolate,
  onClearSelection,
  onOpenSpecsForSelected,
  activeAssemblyStage,
  onExitAssemblyStage,
}) => {
  const explodePct = Math.round(explodeFactor * 100);
  const isExploded = explodePct >= 15;

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
      style={{ width: "min(980px, 95vw)" }}
    >
      {/* Collapse / Expand toggle tab */}
      <button
        type="button"
        onClick={onToggleCollapse}
        className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-white/95 border border-b-0 border-slate-300/90 text-[11px] font-semibold text-slate-700 hover:text-slate-950 shadow-xs cursor-pointer transition-colors whitespace-nowrap"
        title="Ẩn/hiện bảng điều khiển (phím H)"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3.5 h-3.5" />
            <span>Hiện bảng điều khiển CAD</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3.5 h-3.5" />
            <span>Thu gọn (H)</span>
          </>
        )}
      </button>

      {/* Main Dock Container — Solid/rgba surface (no backdrop-filter over WebGL) */}
      <div
        className={`pointer-events-auto w-full rounded-xl bg-white/96 border border-slate-300/90 shadow-lg transition-all duration-200 overflow-hidden ${
          collapsed
            ? "max-h-0 opacity-0 border-transparent pointer-events-none"
            : "max-h-56 opacity-100"
        }`}
      >
        {/* Contextual Selection or Assembly Stage Banner */}
        {(selectedModule || activeAssemblyStage !== null) && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-50 border-b border-slate-200 text-xs">
            {selectedModule ? (
              <>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tabular font-bold text-blue-700 shrink-0">
                    {selectedModule.code}
                  </span>
                  <span className="font-semibold text-slate-900 truncate">
                    {selectedModule.name}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600 truncate hidden sm:inline">
                    {selectedModule.material}
                  </span>
                  <span className="text-slate-400 hidden md:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-tabular text-slate-700 whitespace-nowrap shrink-0 hidden md:inline">
                    {selectedModule.dimensionsMm.length}×
                    {selectedModule.dimensionsMm.width}×
                    {selectedModule.dimensionsMm.height} mm · {selectedModule.massG} g
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={onToggleIsolate}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isolatedModuleId === selectedModule.id
                        ? "bg-blue-700 text-white"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Focus className="w-3.5 h-3.5" />
                    <span>
                      {isolatedModuleId === selectedModule.id
                        ? "Hiện lại đủ"
                        : "Cô lập"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSpecsForSelected}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium whitespace-nowrap cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Chi tiết mảnh</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClearSelection}
                    className="p-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
                    aria-label="Bỏ chọn mảnh"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-slate-700 font-medium">
                  Đang xem trình lắp ráp từng bước — Bước {activeAssemblyStage}/10
                </span>
                <button
                  type="button"
                  onClick={onExitAssemblyStage}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-medium cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Hiện đủ 14 mô-đun</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Row 1: Explode Slider + Full-Cycle Simulation + Camera Presets */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 pt-2.5 pb-2">
          {/* Explode / Assemble Slider */}
          <div className="flex items-center gap-2.5 flex-1 min-w-[230px]">
            <button
              type="button"
              onClick={() => onChangeExplode(isExploded ? 0 : 1)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isExploded
                  ? "bg-blue-700 text-white hover:bg-blue-800"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
              title="Phân rã hoặc ghép lại 14 mô-đun (phím Space)"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isExploded ? "Lắp lại" : "Phân rã 3D"}</span>
            </button>
            <div className="flex items-center gap-2 flex-1">
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={explodePct}
                onChange={(e) => onChangeExplode(Number(e.target.value) / 100)}
                aria-label="Mức độ phân rã 14 mảnh"
                className="cad-slider w-full"
              />
              <span className="font-mono-tabular text-xs font-semibold text-slate-700 w-9 text-right shrink-0">
                {explodePct}%
              </span>
            </div>
          </div>

          {/* Full-cycle simulation play button */}
          <button
            type="button"
            onClick={onToggleSim}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              simPlaying
                ? "bg-orange-600 text-white hover:bg-orange-700"
                : "bg-emerald-700 text-white hover:bg-emerald-800"
            }`}
          >
            {simPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Dừng mô phỏng</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Chạy chuỗi Mẫu C</span>
              </>
            )}
          </button>

          {/* LỆNH 03 (F): 2 nút PS2 cho mô phỏng theo sự kiện — chỉ hiện khi đang chạy */}
          {simPlaying && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onResyncQueue}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold whitespace-nowrap cursor-pointer"
                title="PS2: dựng lại hàng đợi FIFO từ các bóng đang trên băng (theo thứ tự qua cảm biến)"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Đồng bộ lại hàng đợi</span>
              </button>
              <button
                type="button"
                onClick={onReleaseFlag}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-semibold whitespace-nowrap cursor-pointer"
                title="PS2: nhả cờ riêng — tay quay về tư thế cắm cờ (L=416, +10,3°) rồi nhả khi đủ liên động (L≥415, S2 ∈ +11°±3°); không tác dụng nếu cờ đã cắm"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Nhả cờ riêng</span>
              </button>
            </div>
          )}

          {/* Camera Viewpoint Segmented Control */}
          <div
            className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 border border-slate-200 shrink-0"
            role="group"
            aria-label="Góc nhìn CAD"
          >
            {CAMERA_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectCameraPreset(opt.id)}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cameraPreset === opt.id
                    ? "bg-white text-slate-950 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Pose Presets (§C.3 Targets) + Technical Overlays */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-50/90 border-t border-slate-200/80">
          {/* Pose selector */}
          <div
            className="flex items-center gap-1 overflow-x-auto"
            role="group"
            aria-label="Tư thế tay thò thụt theo bảng §C.3"
          >
            <span className="text-[11px] font-semibold text-slate-500 mr-1 whitespace-nowrap shrink-0">
              Tư thế §C.3:
            </span>
            {POSE_PRESETS.map((pose) => (
              <button
                key={pose.id}
                type="button"
                onClick={() => onSelectPose(pose.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !simPlaying && activePose === pose.id
                    ? "bg-blue-700 text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
                title={pose.description}
              >
                {pose.shortLabel}
              </button>
            ))}
          </div>

          {/* Overlay toggles */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleArena}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showArena || simPlaying
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
              title="Hiện mô hình núi R1/R2/R3, lỗ cờ Ø45 và Khu Chữa Cháy"
            >
              <Mountain className="w-3.5 h-3.5" />
              <span>Sân núi</span>
            </button>
            <button
              type="button"
              onClick={onToggleR01Box}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showR01Box
                  ? "bg-blue-50 border-blue-300 text-blue-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
              title="Hiện hộp bao R01 (300×300 cất & 500 mm mở rộng)"
            >
              Khung R01
            </button>
            <button
              type="button"
              onClick={onToggleDimensions}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showDimensions
                  ? "bg-blue-50 border-blue-300 text-blue-800"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              Kích thước
            </button>
            <button
              type="button"
              onClick={onToggleXRay}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                xRayMode
                  ? "bg-slate-900 border-slate-900 text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
              title="Làm trong suốt vỏ khung để quan sát khớp và băng tải bên trong"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>X-Ray</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
