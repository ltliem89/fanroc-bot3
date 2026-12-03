import React from "react";
import { CheckCircle2, Layers, RotateCcw, Wrench, X } from "lucide-react";
import { ASSEMBLY_STAGES, MODEL_C_MODULES } from "../data/thingbotSpecs";

interface AssemblyGuideDrawerProps {
  open: boolean;
  onClose: () => void;
  activeStage: number | null;
  onSelectStage: (stage: number | null) => void;
  explodeFactor: number;
  onChangeExplode: (value: number) => void;
}

export const AssemblyGuideDrawer: React.FC<AssemblyGuideDrawerProps> = ({
  open,
  onClose,
  activeStage,
  onSelectStage,
  explodeFactor,
  onChangeExplode,
}) => {
  if (!open) return null;

  return (
    <aside
      className="fixed top-16 right-4 bottom-24 w-[min(450px,92vw)] z-30 flex flex-col rounded-2xl bg-white border border-slate-300 shadow-2xl overflow-hidden"
      aria-label="Trình tự lắp ráp cơ khí 10 bước Mẫu C"
    >
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-blue-700" />
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Trình tự lắp ráp 10 bước (56 mảnh · 14 cụm)
            </h2>
            <p className="text-xs text-slate-500">
              Tách riêng 3 đoạn ống tay & kẹp S3 — kèm dụng cụ, ốc M3 và tiêu chí kiểm
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
          aria-label="Đóng hướng dẫn lắp ráp"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Quick toolbar */}
      <div className="flex items-center justify-between gap-2 px-5 py-2.5 bg-slate-100/80 border-b border-slate-200 text-xs">
        <button
          type="button"
          onClick={() => onSelectStage(null)}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium cursor-pointer ${
            activeStage === null
              ? "bg-slate-900 text-white"
              : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Hiện đủ 14 mô-đun</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeExplode(explodeFactor > 0.2 ? 0 : 0.65)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{explodeFactor > 0.2 ? "Ghép khít (0%)" : "Tách khớp (65%)"}</span>
        </button>
      </div>

      {/* Steps list */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2.5 text-xs">
        {ASSEMBLY_STAGES.map((step) => {
          const isCurrent = activeStage === step.stage;
          const isCompleted = activeStage !== null && step.stage < activeStage;
          const modLabels = step.moduleIds
            .map((id) => MODEL_C_MODULES.find((m) => m.id === id))
            .filter(Boolean)
            .map((m) => `${m!.code} ${m!.shortName}`);

          return (
            <button
              key={step.stage}
              type="button"
              onClick={() => onSelectStage(isCurrent ? null : step.stage)}
              className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                isCurrent
                  ? "bg-blue-50 border-blue-400"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900">{step.title}</span>
                {isCompleted && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
              </div>
              <div className="text-[11px] font-mono-tabular text-blue-700 font-semibold">
                {modLabels.join(" · ")}
              </div>
              <div className="text-[11px] text-slate-600">
                <strong className="text-slate-800">Dụng cụ:</strong> {step.tools}
              </div>
              <div className="text-[11px] text-slate-600">
                <strong className="text-slate-800">Ốc vít & Vật tư:</strong>{" "}
                {step.fasteners}
              </div>
              <p className="text-slate-700 leading-relaxed pt-0.5">{step.instructions}</p>
              <div className="pt-1 text-[11px] text-emerald-800 font-medium border-t border-slate-200/70">
                Kiểm tra đạt: {step.checkTip}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
