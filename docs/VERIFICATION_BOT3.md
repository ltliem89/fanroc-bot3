# KIỂM CHỨNG ĐỘC LẬP — BOT 3 (MẪU C)

- **Ngày kiểm chứng:** 02/12/2026.
- **Người kiểm chứng:** Agent kiểm chứng độc lập Bot 3 (không viết code, không sửa file của agent xây dựng).
- **Đối tượng:** code workspace `~/workspace/fanroc-bot3/` trên nền git head `2e1501b`, sau khi agent xây dựng báo đã sửa 2 lỗi build Vercel + tiếp tục Lệnh 01/02.
- **Phương pháp:** đọc trực tiếp code + tính tay lại mọi số bằng script Python tự viết (`/tmp/verify_bot3.py`, `/tmp/bot3_scan_indep.py`); đối chiếu code head `2e1501b` qua raw.githubusercontent.com để xác định lỗi nào có sẵn từ head, lỗi nào mới; KHÔNG tin mù số agent xây dựng tự báo (bài học v2/v3).
- **Giới hạn:** KHÔNG chạy npm/node/vite/tsc/build/test, KHÔNG mở preview/browser — mọi kiểm chứng "khi chạy" đều ghi "chưa xác định được", không suy đoán thành ĐẠT.

## 0. Kết luận chung

**Verdict: CHƯA ĐẠT — còn 14 P0 / 30 P1 / 23 P2 (tổng 67).**

- 2 lỗi build Vercel **đã sửa thật** (xác nhận bằng text + tính tay, đối chiếu head).
- Khẳng định gây tranh cãi về TCS3200: **ĐÚNG** — cảm biến thật ở Y≈142, cửa sổ LED mới `[0,00–0,085)` là đúng; cửa sổ cũ `0,21–0,29` là sai.
- 3 lỗi crash runtime **đã sửa thật**.
- Nhiều mục Lệnh 01/02 builder báo "đúng sẵn / đã sửa" **đúng thật** (S2 4:1, TCS 15 mm, ngón kẹp, liên động, MM=1.0, khe trượt 0,50 mm/bên, S4, liên động nhả cờ).
- **Nhưng kiểm chứng độc lập phát hiện thêm 2 P0 mới + 4 P1 mới + 2 P2 mới** mà báo cáo xây dựng không nêu, trong đó nặng nhất là **cụm truyền động S1/S2 bị ngắt kết nối** (pinion không nằm trên trục servo) và **vị trí thả bóng R1/R2/R3 lệch tâm rãnh**.
- Mô phỏng vẫn là kịch bản-thời-gian 24 s → mặt 4 vẫn CHƯA ĐẠT; thu CHƯA ĐẠT, thả CHƯA ĐẠT.
- Cua U vẫn **chờ ông chủ quyết** (R=25 vs R≈40); V-29/V-1/V-C1/V-C2 và toàn bộ 11 gate vẫn **chưa đo thật**.

### 0.1. Bảng P0/P1/P2 còn lại theo 7 mặt hội đồng

| Mặt | Nội dung | P0 | P1 | P2 | Verdict |
|---|---|---|---|---|---|
| 1 | Tuân thủ brief | 1 | 4 | 2 | CHƯA ĐẠT |
| 2 | Tuân thủ luật V4 | 0 | 1 | 1 | ĐẠT CÓ ĐIỀU KIỆN |
| 3 | Khả thi chế tạo cho học sinh | 5 | 5 | 3 | CHƯA ĐẠT |
| 4 | Vận hành qua mô phỏng chạy thật | 6 | 6 | 4 | CHƯA ĐẠT |
| 5 | Chất lượng mô hình 3D | 0 | 10 | 4 | CHƯA ĐẠT |
| 6 | Tối ưu vật liệu và kiến trúc | 0 | 0 | 5 | ĐẠT CÓ ĐIỀU KIỆN |
| 7 | Hệ thống truyền động và di chuyển | 2 | 4 | 4 | CHƯA ĐẠT |
| **Tổng** | | **14** | **30** | **23** | **CHƯA ĐẠT** |

### 0.2. Verdict riêng khâu thu / thả (mặt 4)

| Khâu | Verdict | Lý do chính |
|---|---|---|
| THU | CHƯA ĐẠT | Không có bóng nào đi từ sàn vào khe trong code; không có logic chuyển bóng con lăn→dốc→làn 1; bóng đi xuyên trạm chờ bất kể S4 (P0-12). |
| THẢ | CHƯA ĐẠT | Bóng/cờ chỉ hiện-ẩn theo mốc thời gian; không có chuyển động rơi vào lỗ (P0-13); vị trí thả bóng R1 lệch tâm rãnh 17,9 mm (phát hiện mới N-P1-03). |

Thu ĐẠT nhưng thả CHƯA ĐẠT vẫn là bot CHƯA ĐẠT — ở đây cả hai khâu đều CHƯA ĐẠT.

### 0.3. Đối chiếu với vòng 1 (để thấy tiến độ thật)

| Nguồn | Vòng 1 / thẩm định môi trường | Đã đóng (kiểm chứng độc lập) | Còn lại |
|---|---|---|---|
| Vòng 1 (01/12) | 18 P0 / 24 P1 / 17 P2 (59) | 7 P0 / 7 P1 / 5 P2 | 11 / 17 / 12 |
| Thẩm định môi trường (02/12) | 2 P0 / 11 P1 / 15 P2 (28; đã khử trùng lặp nội bộ) | 1 P0 / 1 P1 / 5 P2 (gộp 2 P1 + 1 P2 vào vòng 1) | 1 / 9 / 9 |
| Phát hiện mới đợt này | — | — | 2 P0 / 4 P1 / 2 P2 |
| **Tổng còn lại** | | | **14 / 30 / 23 (67)** |

Tổng số tăng so với vòng 1 không phải vì bot tệ đi, mà vì thẩm định môi trường bổ sung 28 phát hiện và đợt kiểm chứng này quét sâu hơn (truyền động S1/S2, vị trí thả bóng, cờ runtime). 7 P0 vòng 1 đã đóng thật: P0-06 (S2 4:1), P0-07 (TCS), P0-08 (R01 cờ), P0-09 (liên động), P0-15 (liên động nhả cờ), P0-17 (dầm/con lăn), P0-18 (hình học cua U).

---

## 1. Mục (a) — 2 lỗi build Vercel: ĐÃ SỬA (xác nhận độc lập)

### 1a. `sampleBallPathWorld` — CÓ, đúng chữ ký

- `export function sampleBallPathWorld(progress01, out)` tồn tại tại `src/three/geometryBuilders.ts:457`; kẹp `progress` về 0..1; `s = progress × RACETRACK_TOTAL_BELT_MM` (308,54 mm = 80 + π×25 + 150).
- `src/components/CadViewport.tsx` import và gọi đúng (các vị trí dùng ~dòng 760, 774; số dòng builder trích dẫn 744/755 đã trôi ~10–16 dòng do code thay đổi — vị trí dùng thì có thật, chỉ số dòng trích dẫn cũ).
- Đối chiếu head `2e1501b`: tìm `sampleBallPathWorld` trong `geometryBuilders.ts` head = **0 kết quả** → export này đúng là thiếu ở head, nay đã có.
- Tính tay độc lập progress→s→Y (đã chạy script, khớp 100%):
  - progress 0,210 → s=64,79 → Y=194,8; 0,227 → Y=200,0; 0,290 → Y=219,3.
  - progress 0,039 → s=12,03 → Y=142,0 (đúng tâm cảm biến); 0,085 → Y=156,2.

### 1b. `R01_POSE_AUDIT` — CÓ, đủ 6 trường drawer dùng

- `export const R01_POSE_AUDIT` tồn tại tại `src/data/thingbotSpecs.ts:1514`, kiểu `R01PoseAuditRow` (pose/result/nominal/worstCase/margin/note), dựng từ `buildAllPosesR01Table()` với 3 tư thế `stowed`, `flag`, `positive_lock_test`.
- `src/components/SpecsAndCalibrationDrawer.tsx` import và render đủ 6 trường (`row.pose`, `row.result`, `row.nominal`, `row.worstCase`, `row.margin` ~dòng 487–499, `row.note` dòng 501).
- Đối chiếu head `2e1501b`: tìm `R01_POSE_AUDIT` trong `thingbotSpecs.ts` head = **0 kết quả** → export này đúng là thiếu ở head, nay đã có.

### 1c. Tính tay lại 3 số R01 (đo từ điểm trước nhất thật, kể cả ngón kẹp)

Hằng số dùng: pivot (170, 235, 210); Lf=28; mặt trước con lăn Y=−7; mặt sau Y=260; rộng 292; dung sai worst ±3; đỉnh cờ = tipZ+74. Kết quả tính tay độc lập (script `/tmp/verify_bot3.py`):

| Tư thế (L, góc) | Danh nghĩa | Worst-case | Biên (rộng/dài/cao) | Kết quả |
|---|---|---|---|---|
| Cất (185, 0°) | 292×267×284 | 295×270×287 | 5 / 30,0 / 563 | ĐẠT |
| Cắm cờ (431, +10,3°) | 292×476,6×361 | 295×479,6×364 | 5 / 20,4 / 486 | ĐẠT |
| Khóa góc dương (440, +11°) | 292×484,4×368 | 295×487,4×371 | 5 / 12,6 / 479 | ĐẠT |

Khớp 100% với 3 số trong báo cáo xây dựng. Kiểm tra sanity (không có liên động):
- L=460 ở +11° → dài worst 507 mm > 500 → **FAIL** (chứng tỏ liên động là cần thiết).
- L=460 ở −35° → tipZ = −53,8 mm → **chạm sàn** (chứng tỏ khóa L≤366 ở −35° là cần thiết).
- Có liên động, L=460 bị kẹp về 440 (+11°) / 366 (−35°) nên cả hai tư thế đều an toàn — liên động hoạt động đúng.

**Kết luận (a): cả 2 lỗi Vercel đã sửa thật. P0-02/P0-03 (theo mã vòng 1) — đóng.**

---

## 2. Mục (b) — TCS3200 và cửa sổ LED: KHẲNG ĐỊNH CỦA BUILDER LÀ **ĐÚNG**

### 2.1. Ba nguồn độc lập đều chỉ về Y≈142, không phải Y≈200

| Nguồn | Vị trí cảm biến | Kết luận |
|---|---|---|
| `SPEC_C` (`thingbotSpecs.ts:247,473`) | `sensorY = 146`, `sensorReadDistanceMm = 15`, ghi chú "mắt nhìn NGANG theo +X tại Y=146, Z=80" | Cảm biến ở vùng Y 142–146, mắt ngang |
| `geometryBuilders.ts` — `sensorGroup` | Nhóm cảm biến tại Y=142 (`toWorldZ(142)`); thấu kính X=85 → mặt bóng X=100 → khoảng cách **đúng 15,0 mm**; nhãn 3D tại Y=142 | Vị trí dựng thật Y=142 |
| Brief §C.2(d) | "TCS3200 tại cửa hút, mắt nhìn ngang qua rãnh 44 mm, mắt–mặt bóng 15±2 mm" | Khớp vị trí dựng (cửa hút, mắt ngang, 15 mm) |
| Vách làn 1 | Cửa sổ vách Y 128–156 (tâm 142) | Tâm cửa sổ = tâm cảm biến |

### 2.2. Cửa sổ LED nào đúng?

- Cửa sổ cũ `0,21–0,29` → tâm bóng Y≈195–219 (tính tay: progress 0,210→Y=194,8; 0,290→Y=219,3) — **xa cảm biến ~55–75 mm, sai**.
- Cửa sổ mới `[0,00–0,085)` → tâm bóng Y 130–156 (progress 0,039→Y=142,0; 0,085→Y=156,2) — **khớp cửa sổ vách Y 128–156**. Tâm cảm biến Y=142 ứng với progress 0,0389.
- Cửa sổ mới dùng định nghĩa "tâm bóng trong cửa sổ" (s ∈ [−2, 26] → progress [0, 0,0843]). Phạm vi vật lý rộng hơn (bóng Ø40 chạm mặt cảm biến khi tâm Y 122–162 → progress tới ~0,104) — builder chọn định nghĩa hẹp, bảo thủ, đúng cho đèn LED báo "bóng đang ở trước mắt đọc".

**Kết luận (b): khẳng định của builder ĐÚNG. Cửa sổ LED `[0,00–0,085)` là đúng; `0,21–0,29` là sai. P0-07 đóng.**

### 2.3. Nuance phải ghi (không đổi kết luận)

- `SPEC_C.sensorY = 146` **không được dùng trong code** (chỉ xuất hiện trong ghi chú) và lệch 4 mm so với vị trí dựng thật Y=142. Cần sửa `sensorY` về 142 cho một số duy nhất → **P2 mới (N-P2-01)**.

---

## 3. Mục (c) — 3 lỗi crash runtime: ĐÃ SỬA (xác nhận độc lập)

| Thuộc tính | Trạng thái trong `geometryBuilders.ts` | Dùng đúng chỗ trong `CadViewport.tsx` |
|---|---|---|
| `SimBallVisual.progress` | Có (`progress: number`) | Tính vị trí bóng trên đường đua |
| `queueBalls: simBalls.slice(0, 4)` | Có trong `AnimatedParts` + giá trị trả về | ~dòng 758, 773 (vẽ 4 bóng hàng đợi) |
| `plantedFlag: fallingFlagGroup` | Có trong `AnimatedParts` + giá trị trả về | ~dòng 736 (cờ đã cắm) |
| `scoredBalls {r1, r2, r3, fire[]}` | Có trong `AnimatedParts` + giá trị trả về | ~dòng 624–627, 649–652 (đếm bóng đã đặt) |

- Đối chiếu head `2e1501b`: `AnimatedParts` head không có `queueBalls`/`plantedFlag`/`scoredBalls`, `SimBallVisual` head không có `progress` → cả 3 đúng là thiếu ở head, nay đã có.
- Hàng đợi khởi tạo `initS = [290, 240, 190, 35]`, bóng trên sàn có `progress = −1`.

**Kết luận (c): cả 3 đã sửa thật.**

---

## 4. Mục (d) — Soát mẫu Lệnh 01/02 (đọc code trực tiếp)

### 4.1. Các mục builder báo "đúng sẵn / đã sửa" — soát độc lập

| Mục | Kết quả soát | Bằng chứng |
|---|---|---|
| S2 4:1 thật | **ĐÚNG** | Z48/Z12, pitch 30,0/7,5 mm, tâm cách 37,5 mm, tỉ số 4,0. Lưu ý: số "~35 mm / ~44 mm" trong Lệnh 01 mâu thuẫn với mô-đun m=1,25 — bộ số 30,0/37,5 của builder mới là đúng hình học. |
| TCS 15 mm ngang | **ĐÚNG** | Xem §2 (15,0 mm, mắt ngang). |
| Ngón kẹp Lf=28, rộng 40 | **ĐÚNG** | `gripperFingerLengthMm=28`, `gripperWidthMm=40` (< 44, lọt rãnh trạm). |
| Liên động L-theo-góc | **ĐÚNG** | `getMaxSafeArmLengthMm` / `clampSafeArmLength` / `L_MAX_INTERLOCK_TABLE` có thật; thực thi ở tick mô phỏng (`CadViewport.tsx` ~dòng 661) và thanh trượt App (`App.tsx:343`). L_max kiểm lại: −35°→366, −30°→420, 0°→444, +11°→440, +15°→440. |
| MM=1.0 | **ĐÚNG** | `MM = 1.0` (đã có ở head). |
| Khe trượt 0,50 mm/bên | **ĐÚNG** | Đoạn 1 trong 39×33 vs đoạn 2 ngoài 38×32; đoạn 2 trong 33×27 vs đoạn 3 ngoài 32×26 → đúng 0,50 mm/bên. |
| S1 pinion Z22 m=1,25 | **ĐÚNG (kích thước)** | r=13,75 mm (trong yêu cầu 13–29); rack rộng 7 mm vừa rãnh 10 mm trên đỉnh đoạn 1; đáy pitch pinion 20,25 vs đỉnh rack 20,2. **Nhưng xem phát hiện mới N-P0-01: pinion không nối với servo.** |
| Liên động nhả cờ (P0-15) | **ĐÚNG (trong code)** | `checkFlagReleaseInterlock` (L≥430, S2 ∈ +11°±3°), thực thi ở pha 1 (~dòng 538). Thử thật V-30 (5/5 trên núi thật) vẫn nợ. |
| S4 không mở khi tay trong trạm (P1-09) | **ĐÚNG** | Pha 3 `targetGate = 0`; S4 mở ~0,9 s ở pha 2 (simTime > 8,6). |
| Đồng hồ trận 180 s (P1-10, một phần) | **ĐÚNG MỘT PHẦN** | `matchClockS` + đồng hồ 03:00 có thật (`App.tsx:270–271`); timeline §C.5 + lượt 1 đầy 8 bóng chưa có. |
| dropNeck (P1-15) | **ĐÚNG** | dropNeck z −180,5..−185 nằm ngoài đầu đoạn 1/2 → hết kẹt khi cất. |
| Khay mạch C14 (P1-08) | **ĐÚNG (hình học)** | 4 rãnh thật 30×3,4 mm. Kích thước mạch thật chờ V-1 (thuộc P0-10). |
| Dầm/con lăn (P0-17) | **ĐÚNG** | Dầm Z 72–82; con lăn Ø44 đỉnh Z=68 → hở 4 mm; 8 gờ bám quét tối đa đúng Ø44 (r=20,9+1,1=22,0), không còn cánh gạt Ø48; lõi Ø34 (r=17) + cao su 5 mm = Ø44, khớp SPEC_C. |
| Cua U (P0-18, hình học) | **ĐÚNG (hình học)** | Sàn và tường cùng chiều; sàn chìa tối đa Y=257, tường 259,5 (trong khung Y≤260). **Bán kính vẫn chờ quyết (P1-01).** |
| Số pha đã sửa | **ĐÚNG** | Cờ 431/+10,3°; R1 295,1/−32,8°; R2 326,3/−15,1°; R3 349,4/−9,1°; `flagHoleDistanceMm` mặc định 204,5. |

### 4.2. Các mục builder thừa nhận chưa xong — xác nhận vẫn mở

- Mô phỏng vẫn kịch bản-thời-gian 24 s (P0-12/13/16 mở); P1-11 nhịp băng chưa khớp (beltSpeed 0,22×0,35 → ~13 s/vòng so với ~1,5–2,5 s yêu cầu); P1-10 timeline chưa đủ; P0-14 không có nút PS2 ("đồng bộ lại hàng đợi", "nhả cờ riêng") trong `BottomControlDock.tsx`; P1-13 `dimensionsMm` chưa chạy audit (soát mẫu: C01/C03/C05 đúng trong 0,5 mm; C02 dài lệch 2,5; C04 dài lệch 2; C06 lệch 1–2,5; C07 dài lệch ~19, rộng lệch 8; C08 cao lệch ~3); 11 gate đều "CHƯA ĐO THẬT".
- Dữ liệu hồ sơ trong code: `SUB_PARTS_56` đúng 56 dòng (39 CHỐT / 14 CHƯA ĐO / 3 CHỜ QUYẾT); `LASER_SHEETS` 7 tấm; `PETG_STL_LIST` 11 chi tiết; `TIMELINE_180S` cộng đúng 180 s; `MODEL_C_MODULES` 14 module, tổng khối lượng khai 2 384 g (vòng 1 ghi 2 367 g — lệch 17 g, chưa giải thích, thuộc P2-13); tay+kẹp khai 456 g (C09+C10+C11+C12).
- File hồ sơ rời trong `docs/che-tao/` (5 SVG laser trên 7 tấm; 6 STL trên 11; `BOM.csv`): do **agent hồ sơ song song** tạo (02/12 03:09–03:10 UTC), không phải agent xây dựng code. Thiếu `sheet_c05_u`, `sheet_c14_1`, `stl_c04_6`, `stl_c06_3`, `stl_c08_1`, `stl_c08_2`, `stl_c12_1`. **Không có nút xuất BOM CSV/JSON trong app** (chỉ có `JSON.stringify` không liên quan trong AiEngineerDrawer) → P0-04 còn mở một phần.
- Tên app trong Studio "Untitled" (P2-05): không xác minh được từ code (tiêu đề trong app `App.tsx:167` đúng "ThingBot CAD 3D — Mẫu C…").

---

## 5. Mục (e) — Quét import/export độc lập: **0 LỖI THẬT**

- Script tự viết `/tmp/bot3_scan_indep.py` (chỉ phân tích text, không chạy code repo): quét 12 file (11 file `src/**/*.ts(x)` + `scripts/audit_cad.ts`), liệt kê mọi `import {…} from …` / `import X from` / `import * as X from` và mọi `export`, đối chiếu chéo.
- Kết quả: **0 import thiếu export, 0 file import không tồn tại.** Khớp với kết quả quét của builder (độc lập, không dùng lại số của builder).
- Flag duy nhất của script: `src/main.tsx` import `./index.css` — file `src/index.css` **có tồn tại** (1 363 byte); đây là import CSS, không phải module TS, nên không phải lỗi.
- Kiểm tra riêng: `sampleBallPathWorld` export ✓, `R01_POSE_AUDIT` export ✓, `queueBalls`/`plantedFlag`/`scoredBalls`/`progress` ✓. `scripts/audit_cad.ts` import từ `../src/data/thingbotSpecs`, `../src/three/geometryBuilders`, `../src/three/materials`, `three` — đều tồn tại.
- Lưu ý: quét text chỉ kiểm tra import/export tồn tại, không thay thế build/typecheck. P0-01 (preview) vẫn không xác minh được.

---

## 6. Mục (f) — P0/P1/P2 còn lại (chi tiết từng mã)

### 6.1. P0 còn lại (14)

| Mã | Nội dung | Mặt | Trạng thái |
|---|---|---|---|
| P0-01 | Preview kẹt "App is loading" — không xác minh được khi chạy | 4 | MỞ (không kiểm chứng được; 2 lỗi build đã sửa bằng text, preview chạy chưa xác nhận) |
| P0-02 | Bản vẽ cắt laser DXF/SVG | 3 | MỞ MỘT PHẦN (5/7 SVG đã có do agent hồ sơ; thiếu `sheet_c05_u`, `sheet_c14_1`; chưa có DXF) |
| P0-03 | File in 3D STL | 3 | MỞ MỘT PHẦN (6/11 STL đã có; thiếu 5 file) |
| P0-04 | BOM có giá thật + nút xuất | 3 | MỞ MỘT PHẦN (dữ liệu `BOM_ITEMS` 12 món, 2 món chưa có giá; `BOM.csv` đã có; không có nút xuất trong app) |
| P0-05 | Video mô phỏng cơ cấu chạy đủ chuỗi | 4 | MỞ |
| P0-10 | 4 gate P0 chưa đo thật (V-29, V-1, V-C1, V-C2; toàn bộ 11 gate "CHƯA ĐO THẬT") | 3 | MỞ — chặn cắt |
| P0-11 | Tọa độ lỗ bắt M3 (đối chiếu lỗ 2 mặt + DXF rời) | 3 | MỞ MỘT PHẦN (dữ liệu lỗ có trong `LASER_SHEETS`; đối chiếu còn nợ) |
| P0-12 | Khâu THU không kiểm chứng được (không có bóng đi từ sàn vào khe; bóng xuyên trạm chờ) | 4 | MỞ |
| P0-13 | Khâu THẢ không kiểm chứng được (bóng/cờ hiện-ẩn theo thời gian; không có chuyển động rơi) | 4 | MỞ |
| P0-14 | Đọc màu + FIFO không có trong mô phỏng; không có nút PS2 | 4 | MỞ |
| P0-16 | Mô phỏng kịch bản-thời-gian 24 s, không phải vật lý tương tác | 4 | MỞ |
| S-P0-02 | Cua U tự mâu thuẫn: R≈40 trong §C.3 vs R=25 bắt buộc bởi làn; mép ngoài Y=277 (tâm Y=230) vượt khung | 1 | MỞ — chờ ông chủ quyết (xem §8) |
| **N-P0-01** | **S1 bị ngắt kết nối: pinion không nằm trên trục servo** (xem §7.1) | 7 | **MỚI** |
| **N-P0-02** | **S2 bị ngắt kết nối: spline lệch trục pinion 14,1 mm, cạ tấm trụ** (xem §7.2) | 7 | **MỚI** |

Đã đóng (vòng 1): P0-06 (S2 4:1), P0-07 (TCS), P0-08 (R01 cờ), P0-09 (liên động), P0-15 (liên động nhả cờ), P0-17 (dầm/con lăn), P0-18 (hình học cua U). Đã đóng (môi trường): S-P0-01 (cùng gốc P0-08).

### 6.2. P1 còn lại (30)

| Mã | Nội dung | Mặt | Trạng thái |
|---|---|---|---|
| P1-01 | Cua U R=25 vs R≈40; brief tự mâu thuẫn | 1 | MỞ — chờ quyết |
| P1-03 | Bảng R01 không đo từ mô hình (công thức, chưa đo mesh; audit chưa chạy) | 2 | MỞ MỘT PHẦN (số đã đúng, nguồn đo chưa phải mesh) |
| P1-04 | Hành vi duỗi tay/chồng lấn/góc/liên động trong app chưa kiểm chứng khi chạy | 4 | MỞ (bị chặn bởi P0-01) |
| P1-06 | Trình tự lắp 10 bước chưa kiểm chứng khi chạy; bước tách C09–C12 đã có, dụng cụ từng bước đã có | 3 | MỞ MỘT PHẦN (bị chặn bởi P0-01) |
| P1-07 | Cân tay V-C8 chưa cân; `massG` từ thể tích, chưa chạy audit | 3 | MỞ |
| P1-10 | Timeline 180 s chưa khớp §C.5; lượt 1 đầy 8 bóng chưa có | 4 | MỞ MỘT PHẦN (đồng hồ 180 s đã có) |
| P1-11 | Nhịp băng chưa khớp (~13 s/vòng vs ~1,5–2,5 s) | 4 | MỞ |
| P1-13 | `dimensionsMm` chưa đồng bộ hết (soát mẫu: C02 lệch 2,5; C04 lệch 2; C06 lệch 1–2,5; C07 dài lệch ~19, rộng lệch 8; C08 cao lệch ~3) | 5 | MỞ MỘT PHẦN |
| P1-14 | Xuyên nhau tay thò thụt (rack/pinion đã vừa rãnh; puli/cáp vs vách đoạn 1 chưa quét hết) | 5 | MỞ MỘT PHẦN (audit chưa chạy) |
| P1-17 | Motor M4 vs trụ phải C07 | 5 | MỞ (chưa quét độc lập đợt này) |
| P1-18 | 4 puli băng tải vs sàn bụng/dốc/trạm chờ | 5 | MỞ (chưa quét độc lập đợt này) |
| P1-19 | Cột cờ vs má kẹp rãnh V | 5 | MỞ (chưa quét độc lập đợt này) |
| P1-20 | Cụm dốc C04 vs con lăn/sàn sau | 5 | MỞ (chưa quét độc lập đợt này) |
| P1-21 | Trụ sau/kẹp gá motor/trục con lăn vs tường/sàn/má C01 | 5 | MỞ (chưa quét độc lập đợt này) |
| P1-22 | Phân rã/lắp lại chưa kiểm chứng khi chạy | 5 | MỞ (bị chặn bởi P0-01) |
| P1-23 | Bấm từng mảnh chưa kiểm chứng khi chạy | 5 | MỞ (bị chặn bởi P0-01) |
| P1-24 | Xuyên nhau ở vị trí trung gian khi phân rã (25%/50%/75%) chưa quét | 5 | MỞ (audit chưa chạy) |
| G-P1-01 | S2 vượt giới hạn làm việc khi cắm cờ (4,30 kg·cm > 3,76 với cờ 80 g ở L=431; tính tay đợt này: không cờ 3,43; cờ 50 g 3,98) | 7 | MỞ — chờ V-9 đo stall thật |
| G-P1-02 | Biên S2 mỏng (tay ngang duỗi hết ~3,62 kg·cm, biên 1,04×; hiệu suất giảm tốc <0,95 là vượt) | 7 | MỞ |
| G-P1-03 | V-29 chưa đo trên núi thật — chặn chốt cờ | 3 | MỞ |
| G-P1-07 | Võng tay ăn gần hết dung sai cắm cờ (ngân sách ≤5 mm vs khe hở 7,5 mm/bên) | 3 | MỞ — chờ V-C6 |
| G-P1-08 | Góc S2 đặt R1 chỉ còn biên 2,2° tới giới hạn (−32,8° vs −35°) | 1 | MỞ (rủi ro thiết kế; đã gộp S-P1-02 cùng gốc) |
| F-C2 | Lực đẩy băng cho bóng ở cua U chỉ ~8 mN; bóng chạm vách là kẹt | 7 | MỞ — chờ V-C3 |
| F-C3 | Bóng kẹt dưới gầm / xe bênh bánh làm mất bám | 7 | MỞ — chờ V-C1 |
| S-P1-01 | Sai số sân R07 ±25 mm ăn hết biên cắm cờ | 1 | MỞ |
| S-P1-04 | Cao độ nhả cờ lệch 15 mm (lỗ CAD sâu 30 mm vs brief 45 mm); độ vững cờ chưa xác minh | 4 | MỞ — chờ V-29 |
| **N-P1-01** | **Mâu thuẫn L cờ: Lệnh 02 §4.6 ghi 446,7 mm vs code dùng L=431** (xem §7.3) | 1 | **MỚI — cần chốt định nghĩa L** |
| **N-P1-02** | **Cờ cầm trên tay hiển thị sai vị trí, teleports khi thả** (xem §7.4) | 4 | **MỚI** |
| **N-P1-03** | **Vị trí thả bóng R1/R2/R3 lệch tâm rãnh; bóng mesh chìm dưới đáy rãnh** (xem §7.5) | 4 | **MỚI** |
| **N-P1-04** | **Má kẹp ôm TRÊN xích đạo bóng, không dưới xích đạo như Lệnh 02 §4.1** (xem §7.6) | 3 | **MỚI** (nâng từ F-C5) |

Đã đóng (vòng 1): P1-02 (khe trượt), P1-05 (vị trí thả cờ — điểm kẹp nay lệch lỗ chỉ 0,8 mm), P1-08 (rãnh mạch), P1-09 (S4), P1-12 (MM=1.0), P1-15 (dropNeck), P1-16 (thân servo S1/S2 đã tránh trụ; phần spline xem N-P0-02). Đã đóng (môi trường): S-P1-03 (rộng kẹp 40 < 44). Đã gộp: F-C1 → P1-01; S-P1-10 → P1-03.

### 6.3. P2 còn lại (23)

| Mã | Nội dung | Mặt | Trạng thái |
|---|---|---|---|
| P2-03 | Gối trục con lăn X=16/224 vs specRef X=20/220 | 5 | MỞ (chưa soát đợt này) |
| P2-04 | 2 bóng hàng đợi cùng lúc trong cua U | 4 | MỞ |
| P2-05 | Tên app Studio "Untitled" | 1 | MỞ (không xác minh được từ code) |
| P2-06 | Hộp R01 vẽ không khớp số brief | 2 | MỞ (chưa soát mesh hộp đợt này) |
| P2-07 | Ống đoạn 3 (C11) vật liệu hiển thị vs dữ liệu | 6 | MỞ (chưa soát đợt này) |
| P2-08 | Kerf laser 0,15 mm / khe lắp ±0,20 mm chưa đo trên máy thật | 3 | MỞ |
| P2-09 | Khổ máy in 3D tối thiểu / hướng in / support cho ống 180 mm và bánh răng Z12/Z48 | 3 | MỞ |
| P2-10 | Tên tab "Modules & BOM" gây hiểu nhầm (không có nút xuất BOM) | 3 | MỞ |
| P2-11 | Cắm cờ chỉ đổi trạng thái hiển thị tức thời, không có chuyển động rơi 30 mm, không kiểm tra lệch tâm ±7,5 mm | 4 | MỞ |
| P2-12 | Nguyên nhân preview kẹt chưa xác định được | 4 | MỞ |
| P2-13 | `massG` chỉ là số khai tay, không tính từ thể tích × khối lượng riêng; tổng 2 384 g vs vòng 1 ghi 2 367 g (lệch 17 g) | 6 | MỞ |
| P2-15 | Va chạm nhỏ ở mép (khay C14 vs nắp mica C05 ~1 mm; lá cờ chìa tới X=244) | 5 | MỞ MỘT PHẦN |
| G-P2-04 | Phanh gấp khi tay duỗi có nguy cơ lật/bốc đầu (chưa có giới hạn phanh trong phần mềm) | 7 | MỞ |
| G-P2-06 | Vị trí pin (2 cell 18650) + mạch ThingBot chưa ghi → CoG Z chưa tính được | 6 | MỞ |
| F-COM-1 | Bám bánh xe trên thảm EVA chưa đo (μ thật) | 7 | MỞ |
| F-COM-4 | Bóng trong rãnh có thể bị húc vượt gờ khi đặt nhanh (cần quy trình "đặt, không thả rơi") | 4 | MỞ |
| F-C4 | Con lăn bọc cao su đã có trong code; khía chống lăn ngược trên dốc chưa có kích thước | 6 | MỞ MỘT PHẦN |
| S-P2-01 | Tổng đường băng brief "~500 mm" chỉ khớp khi R=40; với R=25 là ~453,5 mm (tâm Y=210 → ~419,5 mm) | 1 | MỞ (gắn với quyết định R) |
| S-P2-02 | Vị trí bánh xe theo Y chưa ghi | 7 | MỞ |
| S-P2-03 | Bán kính quay đầu robot chưa ghi | 7 | MỞ |
| S-P2-05 | Khe gầm 46 mm vs bóng Ø40 chỉ hở 6 mm; dung sai đường kính bóng chưa ghi | 6 | MỞ |
| **N-P2-01** | **`SPEC_C.sensorY = 146` không dùng trong code, lệch 4 mm so với vị trí dựng thật Y=142** | 5 | **MỚI** |
| **N-P2-02** | **Mặt bích S2 tới Y=261, răng Z48 tới Y≈261,2 — chìa sau khung 260 khoảng 1 mm** (khẳng định "Y≤255" trong báo cáo xây dựng là sai) | 5 | **MỚI** |

Đã đóng (vòng 1): P2-01 (một bộ số L/góc/đầu tay), P2-02 (tiết diện ống một số), P2-14 (explodeOffset — đã kiểm chứng: `CadViewport.tsx:685–686` dùng `addScaledVector`, trục Y hướng lên, mọi offset Y đều ≥ 0 nên không chi tiết nào xuống dưới sàn), P2-16 (con lăn: lõi Ø34 r=17, cao su Ø44, 8 gờ quét đúng Ø44, không còn cánh gạt Ø48), P2-17 (cảnh báo Gemini — không ảnh hưởng). Đã đóng (môi trường): G-P2-01 (pinion S1 r=13,75), G-P2-02 (rơi cờ 30 mm theo CAD), G-P2-08 (lực ly tâm cua U không đáng lo), F-COM-2 (lực kéo 2WD — chấp nhận chiến thuật), S-P2-07 (2 robot không làm cùng 1 núi — chấp nhận).

---

## 7. Phát hiện mới (không có trong báo cáo xây dựng)

### 7.1. N-P0-01 — S1 bị ngắt kết nối: pinion không nằm trên trục servo (mặt 7, P0)

- Pinion S1 đặt tại arm-local (0, 34, −74); spline servo S1 tại arm-local (−23, 34, −56) → **trục pinion và trục servo lệch 29,2 mm, không đồng trục** → servo không truyền động được cho pinion.
- Pinion (r_out 14,875) **xuyên thân servo S1** sâu ~6,9 mm (rộng tới ~20 mm, dày 6 mm).
- Pinion đặt đúng vị trí để ăn khớp rack (đáy pitch 20,25 vs đỉnh rack 20,2) nhưng không được servo dẫn động → tay thò thụt không duỗi/thụt được như vẽ.
- Có từ head `2e1501b` (head `geometryBuilders.ts` đã có `s1Pinion` tại (0, 34, −74) và `s1Servo` tại (0, 34, −46)) — lỗi có sẵn, builder không phát hiện, không sửa.

### 7.2. N-P0-02 — S2 bị ngắt kết nối: spline lệch trục pinion 14,1 mm (mặt 7, P0)

- Spline servo S2 tại spec (197, 225, 162,5); trục pinion Z12 tại (Y=235, Z=172,5) → **lệch 14,1 mm**.
- Spline cạ tấm trụ phải ~1 mm theo X (lỗ trụ tại (235, 172,5, r=5), spline nằm ngoài lỗ).
- Thân servo S2 thì đã tránh trụ phải (kết thúc X≈194,4, trụ bắt đầu X=199) — chỉ có spline/trục là sai.
- Hệ quả: hộp giảm tốc S2 4:1 (đã đúng tỉ số) không được servo dẫn động → tay không quay S2 được như vẽ.

### 7.3. N-P1-01 — Mâu thuẫn L cờ: Lệnh 02 §4.6 ghi 446,7 mm vs code dùng L=431 (mặt 1, P1)

- Tính tay độc lập (điểm kẹp = gốc cổ tay + 12 mm trước + 25 mm hạ; lỗ cờ Y=−204,5):
  - L=431, +10,3° → điểm kẹp Y=−205,3, **lệch lỗ chỉ 0,8 mm** ✓.
  - L=446,7, +10,3° → điểm kẹp Y=−220,8, **lệch lỗ 16,3 mm** ✗ (trượt khỏi lỗ Ø45).
- Dòng "446,7 / +10,3°" trong Lệnh 02 §4.6 là **mục tiêu của gốc cổ tay** (gốc cổ tay tại (−204,5, 290) khi L_gốc=446,7), không phải L_gốc của điểm kẹp. Lấy 446,7 làm L_gốc theo nghĩa code sẽ cắm trượt.
- Báo cáo môi trường cũng chứa cả hai số (442,3/+10,4° với lỗ cũ Y=−200 và 446,7/+10,3°).
- **Cần chốt một định nghĩa L duy nhất** (L đo tới gốc cổ tay hay tới điểm kẹp) và sửa Lệnh 02 §4.6 cho rõ — không phải việc của studio tự chọn.

### 7.4. N-P1-02 — Cờ cầm trên tay hiển thị sai vị trí, teleports khi thả (mặt 4, P1)

- `flagGroup.position` dùng `-gripperBallDropZ − 55` và `-(curArmL + 32)` thay vì điểm kẹp (0, −25, −(L+12)) → gốc cờ runtime lệch khỏi điểm kẹp đúng.
- Ở tư thế cờ (L=431): gốc cờ runtime tại (Y=−234,8, Z=214,1) vs đúng (Y=−205,3, Z=264,6) → **lệch −29,5 / −50,5 mm**; tâm đế cờ runtime (−234,85, 135,07) — **chìm trong đỉnh núi, lệch khỏi lỗ 30 mm**; khi thả, cờ teleports tức thời về `plantedFlag` tại (−204,5, 215).
- Vị trí dựng lúc build (0, −25, −197) thì đúng theo ghi chú trong code — chỉ khối runtime là sai.
- Có từ head `2e1501b` (`CadViewport.tsx` head L1341–1349) — lỗi có sẵn, builder không phát hiện, không sửa.

### 7.5. N-P1-03 — Vị trí thả bóng R1/R2/R3 lệch tâm rãnh; bóng mesh chìm dưới đáy rãnh (mặt 4, P1)

- Các mục tiêu cổ tay (`tipTargetMm`) được tính **không trừ độ lệch điểm kẹp** (12 mm trước / 25 mm hạ) nên bóng không rơi đúng tâm rãnh (tính tay độc lập, tâm bóng theo spec):
  - R1: tâm bóng (−9,6, 22,6) vs tâm rãnh (−27,5, 25) → **lệch +17,9 / −2,4 mm**; bóng nhô khỏi mép trước rãnh ~10 mm, chạm sàn 2,4 mm.
  - R2: (−85,1, 97,7) vs (−79, 100) → lệch −6,1 / −2,3 mm.
  - R3: (−117,9, 128,1) vs (−125,5, 130) → lệch +7,6 / −1,9 mm.
  - Gắp ở trạm chờ: lệch +2,7 / −2,7 mm (gần đúng nhất).
- Bóng mesh trong kẹp đặt tại (0, −10, −22) so với điểm kẹp spec (12 trước, 25 hạ) — lệch 10 mm: ở R1 bóng mesh tại (−12,6, 8,8), **đáy bóng Z=−11,2 (dưới sàn)**; ở R2/R3 bóng mesh chìm 13–16 mm dưới đáy rãnh.
- Mục tiêu cổ tay tự nó nhất quán (cổ tay tới đúng ±0,3 mm) — lỗi nằm ở việc không cộng độ lệch điểm kẹp khi tính mục tiêu.

### 7.6. N-P1-04 — Má kẹp ôm TRÊN xích đạo bóng (mặt 3, P1; nâng từ F-C5)

- Má kẹp rãnh V tại gripper-local (x=±14,5, y −8..+8, z=−23); tâm bóng mesh tại (0, −10, −22) → má kẹp nằm **hoàn toàn trên tâm bóng** (tiếp xúc bán cầu trên), không phải "ôm dưới xích đạo" như Lệnh 02 §4.1 khẳng định.
- Với điểm kẹp spec (tâm bóng tại (0, 0, −12)) má kẹp cũng chỉ chạm đúng xích đạo, không dưới.
- Hệ quả: kẹp không tự khóa hình học; bóng có nguy cơ tuột xuống khi tay nghiêng — cần đo độ sâu rãnh V thật + thử V-C4 (gắp trạm 10/10).

### 7.7. Hai P2 mới

- **N-P2-01** — `SPEC_C.sensorY = 146` không dùng trong code, lệch 4 mm so với vị trí dựng thật Y=142 (xem §2.3).
- **N-P2-02** — Mặt bích S2 tới Y=261, răng Z48 tới Y≈261,2 — chìa sau khung 260 khoảng 1 mm; khẳng định "Y≤255" trong báo cáo xây dựng là sai (R01 vẫn đạt vì giới hạn cất là 300).

### 7.8. Lưu ý về báo cáo xây dựng (không tính vào P0/P1/P2)

- Số dòng code builder trích dẫn đã trôi ~10–16 dòng so với code hiện tại (ví dụ `CadViewport.tsx:744/755` thực tế ~760/774; `:629/:742/:754/:720` thực tế ~638/758/773/736). Vị trí dùng thì có thật, chỉ số dòng trích dẫn cũ — đề nghị trích dẫn lại khi viết lệnh vòng 2.

---

## 8. Việc tắc — cần đo thật / cần ông chủ quyết

### 8.1. Cần ông chủ quyết (không ai được tự chọn)

1. **Cua U: R=25 hay R≈40.** Thẩm định môi trường khuyến nghị **R=25, dời tâm cua về Y≈210–213, sửa §C.3 + R-C8** (2 làn cách nhau 50 mm bắt buộc R=25; R=40 sai hình học). Code hiện giữ đề xuất R=25, tâm Y=210, nhãn "ĐỀ XUẤT CHỜ DUYỆT" — đúng quy tắc chờ quyết. Sau khi chốt mới sửa brief rồi ra lệnh vòng 2.
2. **Định nghĩa L cờ** (N-P1-01): L đo tới gốc cổ tay (446,7) hay tới điểm kẹp (431)? Cần chốt một định nghĩa duy nhất và sửa Lệnh 02 §4.6.

### 8.2. Cần đo thật (chưa có số nào, không được bịa)

- **V-29** — lỗ cờ trên núi thật (cách chân núi 4 hướng, Ø, sâu, Z miệng lỗ): chặn chốt cờ; nếu lỗ >237 mm thì tay cờ phải tính lại. Cũng quyết định S-P1-04 (sâu lỗ 30 hay 45 mm) và G-P1-03.
- **V-9** — stall thật servo MG996R/SG90 ở 6 V: quyết định G-P1-01 (4,30 > 3,76 nếu stall = 9,4) — nếu stall <9,4 thì mẫu C bắt buộc giảm tốc 5:1.
- **V-1** — kích thước mạch ThingBot thật (quyết định P1-08/P0-11).
- **V-C1** — hút gầm 20/20 bóng, kẹt 0, không bênh bánh quá 10 mm (F-C3, G-P2-05).
- **V-C3** — 20 bóng qua cua U, kẹt 0 (F-C2; phép quyết định cho racetrack R=25).
- **V-C6** — võng đầu tay ≤5 mm ở L=347/442 (G-P1-07).
- **V-30** — cắm cờ 5/5 trên núi thật (P1-05, P0-15 thực tế).
- **V-C4** — gắp trạm 10/10 + đo độ sâu rãnh V (N-P1-04).
- **V-C7, V-C9, M-μ1, M-m** — giữ cờ khi chạy/phanh, CoG Z ≤170 mm, μ EVA–bánh, khối lượng thật + vị trí pin/mạch.
- **V-C8** — cân tay + kẹp thật (P1-07; số 456 g hiện chỉ là khai).

### 8.3. Cần chạy (không chạy được trong đợt kiểm chứng này)

- **Preview/Deploy lại** để xác nhận P0-01 (2 lỗi build đã sửa bằng text; preview chạy chưa xác nhận) và để kiểm chứng khi chạy P1-04/06/22/23, P2-14.
- **`scripts/audit_cad.ts`** (quét xuyên nhau 0 cặp + đối chiếu `dimensionsMm` từ mesh + quét vị trí trung gian 25%/50%/75%): quyết định P1-03/13/14/17/18/19/20/21/24. Script chỉ phân tích text, không chạy code repo — nhưng cần môi trường chạy TS; builder cũng chưa chạy được.

---

## 9. Kết luận cuối

- **Builder báo đúng** ở các điểm lớn: 2 lỗi Vercel đã sửa, TCS3200 ở Y≈142 với cửa sổ LED mới, 3 lỗi crash runtime, và phần lớn mục Lệnh 01/02 (S2 4:1, liên động, khe trượt, S4, MM=1.0, dầm/con lăn, hình học cua U).
- **Builder bỏ sót** 2 P0 truyền động (S1/S2 ngắt kết nối), 4 P1 (mâu thuẫn L cờ, cờ runtime sai vị trí, thả bóng lệch tâm rãnh, má kẹp ôm trên xích đạo) và 2 P2 (sensorY stale, bích S2 chìa sau khung).
- **Bot 3 vẫn CHƯA ĐẠT: 14 P0 / 30 P1 / 23 P2.** Mặt 2 và mặt 6 đạt có điều kiện; 5 mặt còn lại chưa đạt. Thu CHƯA ĐẠT, thả CHƯA ĐẠT.
- **Không được cắt laser / in 3D** cho tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2) và ông chủ chốt cua U + định nghĩa L cờ.
- Vòng 2 chỉ thẩm định lại khi studio giao đủ: code đã push + preview chạy được + hồ sơ chế tạo đầy đủ + `audit_cad.ts` chạy xong 0 cặp xuyên nhau + mô phỏng tương tác thật thay kịch bản-thời-gian.
