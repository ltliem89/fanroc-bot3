import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Thiếu GEMINI_API_KEY trên máy chủ. Vui lòng kiểm tra mục Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function loadSpecDocs(): string {
  const chunks: string[] = [];
  const docFiles = [
    "docs/HUONG_DAN_GG_STUDIO.md",
    "docs/concepts_3_mau.md",
  ];
  for (const relPath of docFiles) {
    const absPath = path.resolve(__dirname, relPath);
    try {
      if (fs.existsSync(absPath)) {
        const content = fs.readFileSync(absPath, "utf-8");
        chunks.push(`=== ${relPath} ===\n${content}`);
      }
    } catch {
      // Ignore read errors and fall back to concise summary below
    }
  }
  if (chunks.length > 0) {
    return chunks.join("\n\n").slice(0, 32000);
  }
  return "FANROC 2026-2027 Mẫu C: Khung cất X 0-240, Y 0-260, Z 0-450 mm, bánh Ø65 ngoài khung (rộng tổng 292 mm), khe gầm 46 mm, con lăn hút Ø44x196 (Y=15, Z=46), dốc vào 30° Y=25-130 Z=0->60 rộng 44 mm, băng tải racetrack Z=60 làn 1 tâm X=120 cua U R=40 làn 2 tâm X=170 trạm chờ (X=170,Y=60,Z=80), đế tay (170,235,210), tay thò thụt 3 đoạn x 180 mm (cất 185, duỗi max 460, chồng lấn >=40 mm/khớp, khối lượng <=0.70 kg), khớp S2 MG996R giảm tốc 4:1 (-35°..+15°), kẹp S3 SG90 rãnh V kép (Ø40/Ø10), S4 SG90 chặn trạm chờ, S5 SG90 dự phòng, TCS3200 FIFO, 4 TT + 4 servo + 1 dự phòng, không súng, không leo.";
}

const SPEC_GROUND_TRUTH = loadSpecDocs();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.post("/api/engineering/analyze", async (req, res) => {
    try {
      const { prompt, mode, kinematics, selectedModule, r01Summary } =
        req.body ?? {};

      if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res
          .status(400)
          .json({ error: "Vui lòng nhập câu hỏi hoặc yêu cầu phân tích kỹ thuật." });
      }

      const ai = getGeminiClient();
      const isDeep = mode === "deep";
      const model = isDeep ? "gemini-4-hydrogen" : "gemini-3.1-flash-lite";

      const systemInstruction = `Bạn là Kỹ sư Cơ điện tử & CAD/CAM cao cấp phụ trách dự án Robot FANROC 2026–2027 (Luật V4 — Chủ đề CYAN FLAMES / THANH HỎA), chuyên sâu Mẫu C (Bot 3: Hút gầm + Băng tải ngang Racetrack + Tay thò thụt 3 đoạn).

QUY TẮC BẮT BUỘC:
1. Một nguồn sự thật duy nhất: MỌI kích thước, tọa độ, góc và ngân sách cổng PHẢI khớp tuyệt đối với bảng số đóng băng §C.3 và §C.4 trong docs/concepts_3_mau.md (hệ tọa độ X 0–240 trái→phải, Y 0–260 trước→sau, Z 0 sàn).
2. Nghiêm cấm đề xuất súng lò xo, cơ cấu leo xà, hoặc linh kiện kit LEGO/VEX/REV. Chỉ dùng khung học sinh tự chế (Formex 10 mm, Mica 5 mm cắt laser, PETG in 3D, ốc M3), mạch ThingBot, 4 động cơ TT 1:48, 2 MG996R (S1, S2) + 2 SG90 (S3, S4) + 1 SG90 dự phòng (S5), 1 TCS3200 FIFO, 2 cell 18650.
3. Phân biệt rõ ràng các thông số ĐÃ ĐÓNG BĂNG (§C.3) với các hạng mục P0 CẦN ĐO/THỬ THẬT trước khi cắt laser/in 3D (V-29 vị trí lỗ cờ thật, V-1 kích thước mạch ThingBot rãnh ±15 mm, V-C1 thử hút gầm 20/20 bóng, V-C2 thử đọc màu FIFO ≥19/20 bóng lăn, V-C6 võng đầu tay ≤5 mm, V-C8 khối lượng tay+kẹp ≤0,70 kg).
4. Trả lời bằng tiếng Việt kỹ thuật rõ ràng, súc tích, kèm số liệu cụ thể (mm, độ, kg·cm, N, dung sai).

--- TÀI LIỆU KỸ THUẬT GỐC (docs/HUONG_DAN_GG_STUDIO.md & docs/concepts_3_mau.md) ---
${SPEC_GROUND_TRUTH}`;

      const contextBlock = [
        "--- TRẠNG THÁI MÔ HÌNH 3D MẪU C HIỆN TẠI ---",
        kinematics ? `Động học tay (mm / độ): ${JSON.stringify(kinematics)}` : "",
        r01Summary ? `Kiểm tra hộp bao R01: ${JSON.stringify(r01Summary)}` : "",
        selectedModule
          ? `Mảnh ghép đang chọn: ${JSON.stringify(selectedModule)}`
          : "Đang xem toàn bộ cụm lắp ráp 14 mô-đun Mẫu C.",
        "",
        "--- YÊU CẦU CỦA KỸ SƯ ---",
        prompt.trim(),
      ]
        .filter(Boolean)
        .join("\n");

      const config: {
        systemInstruction: string;
        thinkingConfig?: { thinkingLevel: ThinkingLevel };
      } = {
        systemInstruction,
      };

      if (isDeep) {
        config.thinkingConfig = {
          thinkingLevel: ThinkingLevel.HIGH,
        };
      }

      const response = await ai.models.generateContent({
        model,
        contents: contextBlock,
        config,
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res
          .status(502)
          .json({ error: "Mô hình không trả về nội dung phân tích. Vui lòng thử lại." });
      }

      return res.json({
        model,
        mode: isDeep ? "deep" : "quick",
        answer,
      });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const message =
        errorObj?.message || "Đã xảy ra lỗi khi gọi dịch vụ phân tích kỹ thuật.";
      const status =
        typeof errorObj?.status === "number" && errorObj.status >= 400
          ? errorObj.status
          : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ThingBot CAD 3D (Mẫu C) server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
