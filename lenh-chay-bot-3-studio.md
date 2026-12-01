# Lệnh chạy Bot 3 trên AI Studio — cùng cấu trúc như Bot 1, Bot 2

> File này để ông chủ dán vào AI Studio (repo Bot 3 đã dán vào Studio rồi:
> https://github.com/ltliem89/fanroc-bot.git), hoặc để Studio đọc trực tiếp
> từ repo (file nằm ở thư mục gốc của repo Bot 3).

## 1. Cách dùng

1. Mở AI Studio với repo Bot 3: https://github.com/ltliem89/fanroc-bot.git
2. Dán toàn bộ khối ở mục 2 vào ô lệnh của Studio.
3. Chạy các lệnh kiểm tra ở mục 5.

## 2. Lệnh cho Studio (dán nguyên văn)

```text
Bạn đang làm việc trong repo Bot 3: https://github.com/ltliem89/fanroc-bot.git
(repo đã có sẵn: mô phỏng 3D bản v3 trong index.html, tài liệu trong docs/,
brief 3 mẫu trong docs/concepts_3_mau.md, hướng dẫn trong
docs/HUONG_DAN_GG_STUDIO.md).

NHIỆM VỤ: dựng dự án Bot 3 đạt ĐÚNG cấu trúc như Bot 1
(https://github.com/ltliem89/fanroc-botclb) và Bot 2
(https://github.com/ltliem89/fanroc-bot2) — hai repo này đã có khung chuẩn
(Vite + React + Tailwind + Three.js + server Express). Đọc cây thư mục và
các file gốc của repo Bot 1 rồi tái tạo y hệt cho Bot 3, chỉ đổi tên app
và nội dung robot sang Mẫu C dưới đây. KHÔNG tự ý đổi stack, script hay
cấu trúc thư mục. Giữ nguyên thư mục docs/ (brief + hướng dẫn) và file
vercel.json. File index.html hiện tại là mô phỏng tĩnh bản v3 — sẽ được
thay bằng entry Vite của app mới, đó là chủ ý; bản v3 vẫn lưu trong lịch
sử git và trong không gian thiết kế.

STACK BẮT BUỘC (khớp package.json của Bot 1/Bot 2 — xem mục 3):
Vite 8 + React 19 + TypeScript + Tailwind CSS 4 (@tailwindcss/vite) +
Three.js 0.187 + @google/genai 3.6.1 + Express 4.21 (server.ts chạy bằng
tsx khi dev, node khi start) + lucide-react + motion.

CÂY THƯ MỤC BẮT BUỘC (như Bot 1):
.env.example, .gitignore, bun.lock, index.html, metadata.json,
package.json, server.ts, tsconfig.json, vite.config.ts,
public/assets/, src/App.tsx, src/main.tsx, src/index.css,
src/components/, src/data/, src/three/.
Trong đó: src/components/ chứa CadViewport (khung xem 3D) + các drawer
điều khiển; src/three/ chứa geometryBuilders/materials/textures;
src/data/ chứa bảng thông số kỹ thuật của robot (đơn vị mm).

MẪU ROBOT BOT 3 LÀM: MẪU C — mẫu chính (docs/concepts_3_mau.md §C và §7).
Đọc kỹ §C + §7 TRƯỚC KHI VẼ. Tóm tắt: hút gầm (khe 46 mm + con lăn
Ø44) → băng ngang racetrack Z=60 → tay thò thụt 3 đoạn × 180 mm (cất
190 mm, duỗi tối đa 460 mm, chồng lấn ≥ 40 mm/khớp, khối lượng tay
≤ 0,70 kg) + khớp nghiêng + kẹp → đặt bóng vào khu bằng tay.
Phân loại màu bằng FIFO phần mềm + 1 cảm biến TCS3200. KHÔNG súng,
KHÔNG leo. Cờ do tay tự cắm. Ngân sách cổng: 4 TT + 4 servo (S5 dự phòng).
Điểm mục tiêu: robot 95đ, trận 215đ (kỳ vọng thực 235–255đ nhờ lượt 2).
ĐIỀU KIỆN TIÊN QUYẾT TRƯỚC KHI VẼ (theo khuyến nghị §6): V-29 (vị trí
lỗ cờ thật) + V-C1 (thử hút gầm) + V-C2 (thử đọc màu FIFO) phải ĐẠT —
nếu chưa đạt thì báo lại, KHÔNG tự vẽ tiếp.
RÀNG BUỘC KHÔNG ĐƯỢC VI PHẠM (docs/HUONG_DAN_GG_STUDIO.md): R01
300×300×850 mm, mở rộng tối đa 500 mm một chiều; mạch ThingBot; khung
học sinh tự chế (Formex 10 mm / mica 5 mm / PETG in 3D, ốc M3); bóng
Ø40 mm; không dùng linh kiện kit LEGO/VEX/REV.

GIAO PHẨM: ứng dụng 3D CAD tương tác chạy được bằng `npm run dev` —
mô hình 3D Mẫu C đúng số liệu §C.3, phân rã/lắp lại từng mảnh, bấm vào
từng mảnh xem vật liệu + độ dày + kích thước, video mô phỏng đủ chuỗi
hút → truyền → tay → vào khu, bảng kiểm R01 mọi tư thế, bảng cổng.
Sau đó commit và push lên repo Bot 3.
```

## 3. package.json chuẩn (y hệt Bot 1 / Bot 2 — đã kiểm chứng trên GitHub 1/12/2026)

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "start": "node server.ts",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^3.6.1",
    "@tailwindcss/vite": "^4.3.3",
    "@types/three": "^0.187.0",
    "@vitejs/plugin-react": "^6.1.1",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "lucide-react": "^0.546.0",
    "motion": "^12.23.24",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "three": "^0.187.0",
    "vite": "^8.3.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}
```

## 4. Các file gốc phải khớp Bot 1

- `vite.config.ts`: plugin react() + tailwindcss(), alias `'@'` → thư mục gốc,
  plugin `copy-unbundled-src-assets` (copy `src/assets` vào `dist/` khi
  build — không xóa), server HMR theo biến `DISABLE_HMR`.
- `server.ts`: Express server (5.950 byte ở Bot 1), chạy `tsx server.ts`
  khi dev, `node server.ts` khi start; API Gemini phía server
  (metadata.json: `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`).
- `metadata.json` của Bot 3 (đổi tên/mô tả sang Mẫu C):

```json
{
  "name": "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt",
  "description": "Xưởng thiết kế 3D CAD tương tác cho robot FANROC Mẫu C (hút gầm + băng ngang + tay thò thụt 3 đoạn), phân rã/kết hợp từng chi tiết, thông số chế tạo thực tế theo milimet.",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}
```

- `index.html`: entry Vite (giữ như Bot 1, đổi title sang Bot 3 — Mẫu C).
- `tsconfig.json`, `.env.example`, `.gitignore`: giữ như Bot 1.
- Cây `src/` của Bot 1 để đối chiếu: `App.tsx`, `main.tsx`, `index.css`,
  `components/` (AiEngineerDrawer, AssemblyGuideDrawer, BottomControlDock,
  CadViewport, SpecsAndCalibrationDrawer), `data/thingbotSpecs.ts`,
  `three/` (geometryBuilders, materials, textures).

## 5. Lệnh chạy (shell)

```bash
git clone https://github.com/ltliem89/fanroc-bot.git
cd fanroc-bot
npm install
npm run dev      # chạy thử
npm run build    # build kiểm tra — phải pass
npm run lint     # tsc --noEmit — phải không lỗi
```

## 6. Kiểm tra đạt cấu trúc

- [ ] `npm run build` pass, `npm run lint` không lỗi.
- [ ] Cây thư mục khớp Bot 1/Bot 2 (so bằng `find . -type f | sort`, trừ
      `docs/` và `node_modules`).
- [ ] App mở được bằng `npm run dev`; mô hình 3D Mẫu C hiển thị đúng số
      liệu §C.3, phân rã được, bấm vào từng mảnh xem được vật liệu/độ dày/
      kích thước.
- [ ] Commit + push lên repo Bot 3; Mi na sẽ kiểm tra theo bảng thông số
      trong không gian quản lý.
