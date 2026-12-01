import React, { useState } from "react";
import { BrainCircuit, Loader2, Send, Sparkles, X, Zap } from "lucide-react";
import {
  KinematicsState,
  LiveR01Report,
  RobotModuleSpec,
} from "../data/thingbotSpecs";

interface AiEngineerDrawerProps {
  open: boolean;
  onClose: () => void;
  kinematics: KinematicsState;
  r01Report: LiveR01Report;
  selectedModule: RobotModuleSpec | null;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "error";
  text: string;
  meta?: string;
}

const SUGGESTED_PROMPTS = [
  "Kiểm tra mô-men giữ S2 giảm tốc 4:1 khi tay duỗi hết L=460 mm và đề xuất giảm nhẹ PETG.",
  "Phân tích rủi ro kẹt bóng/bênh bánh ở khe hút gầm 46 mm (V-C1) và góc vát bụng 30°.",
  "Nếu đo V-29 thực tế lỗ cờ cách chân núi 225 mm thì chiều dài tay và biên R01 thay đổi thế nào?",
  "Đề xuất hướng đặt lớp in 3D FDM cho 3 ống hộp tay thò thụt để đạt độ võng ≤5 mm tại R3.",
];

export const AiEngineerDrawer: React.FC<AiEngineerDrawerProps> = ({
  open,
  onClose,
  kinematics,
  r01Report,
  selectedModule,
}) => {
  const [mode, setMode] = useState<"deep" | "quick">("deep");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Chào kỹ sư. Tôi đã nạp đầy đủ bảng số đóng băng §C.3, ngân sách cổng §C.4 và các ràng buộc FANROC V4 của Mẫu C. Hãy hỏi về dung sai cắt laser/in 3D, mô-men S2, hàng đợi FIFO TCS3200 hoặc kiểm R01.",
      meta: "Đối chiếu trực tiếp docs/concepts_3_mau.md & HUONG_DAN_GG_STUDIO.md",
    },
  ]);

  if (!open) return null;

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const resp = await fetch("/api/engineering/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          mode,
          kinematics,
          r01Summary: r01Report,
          selectedModule: selectedModule
            ? {
                code: selectedModule.code,
                name: selectedModule.name,
                material: selectedModule.material,
                thicknessMm: selectedModule.thicknessMm,
                dimensionsMm: selectedModule.dimensionsMm,
                massG: selectedModule.massG,
                joint: selectedModule.joint,
              }
            : null,
        }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error || `Lỗi máy chủ (${resp.status})`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.answer,
          meta:
            data.mode === "deep"
              ? `Phân tích sâu · ${data.model} (Thinking HIGH)`
              : `Tra cứu nhanh · ${data.model}`,
        },
      ]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Không thể kết nối dịch vụ phân tích kỹ thuật.";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "error",
          text: msg,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside
      className="fixed top-16 right-4 bottom-24 w-[min(450px,92vw)] z-30 flex flex-col rounded-2xl bg-white border border-slate-300 shadow-2xl overflow-hidden"
      aria-label="Trợ lý Kỹ sư Cơ điện tử AI Mẫu C"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-700" />
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Kỹ sư AI · Cố vấn CAD Mẫu C
            </h2>
            <p className="text-xs text-slate-500">
              {selectedModule
                ? `Đang bám sát mảnh ${selectedModule.code} (${selectedModule.shortName})`
                : "Đang phân tích toàn bộ cụm 14 mô-đun"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
          aria-label="Đóng trợ lý Kỹ sư AI"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Reasoning Mode Selector */}
      <div className="flex items-center justify-between gap-2 px-5 py-2 bg-slate-100 border-b border-slate-200 text-xs">
        <span className="text-slate-600 font-medium">Chế độ suy luận:</span>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white border border-slate-200">
          <button
            type="button"
            onClick={() => setMode("deep")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              mode === "deep"
                ? "bg-blue-700 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Suy luận sâu</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("quick")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium cursor-pointer ${
              mode === "quick"
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Tra nhanh</span>
          </button>
        </div>
      </div>

      {/* Conversation Feed */}
      <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 text-xs">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
              m.role === "user"
                ? "bg-slate-900 text-white ml-8"
                : m.role === "error"
                ? "bg-red-50 border border-red-200 text-red-800 mr-4"
                : "bg-slate-50 border border-slate-200 text-slate-800 mr-4"
            }`}
          >
            <div>{m.text}</div>
            {m.meta && (
              <div className="mt-1.5 pt-1.5 border-t border-slate-200/80 text-[10px] text-slate-500 font-mono-tabular">
                {m.meta}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 mr-4">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>
              {mode === "deep"
                ? "Đang suy luận cơ học & kiểm tra bảng số §C.3..."
                : "Đang tra cứu thông số..."}
            </span>
          </div>
        )}

        {/* Quick prompts when conversation is fresh */}
        {messages.length <= 2 && !loading && (
          <div className="space-y-1.5 pt-2">
            <div className="text-[11px] font-semibold text-slate-500">
              Câu hỏi kỹ thuật gợi ý cho Mẫu C:
            </div>
            {SUGGESTED_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendPrompt(q)}
                className="w-full text-left px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 text-slate-700 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="flex items-center gap-2 p-3 border-t border-slate-200 bg-slate-50"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Hỏi về dung sai, mô-men S2, FIFO, R01..."
          className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center justify-center p-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 cursor-pointer"
          aria-label="Gửi câu hỏi kỹ thuật"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </aside>
  );
};
