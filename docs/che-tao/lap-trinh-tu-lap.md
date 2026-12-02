# TRÌNH TỰ LẮP RÁP — BOT 3 (MẪU C) — 10 BƯỚC

- **Nguồn:** `ASSEMBLY_STAGES` trong `src/data/thingbotSpecs.ts` (đã tách riêng C09/C10/C11/C12
  theo Lệnh 02 §6.4, P1-06).
- **Hệ tọa độ:** X 0–240 (trái→phải, nhìn từ sau), Y 0–260 (0 = mặt trước, 260 = mặt sau), Z 0 = mặt sàn.
- **Nguyên tắc:** lắp theo đúng thứ tự 1→10; mỗi ốc gắn đúng lỗ đã ghi trên bản vẽ laser;
  lỗ bắt 2 mặt phải khớp nhau (P0-11). Bước nào chưa đủ số liệu thì ghi rõ — không lắp mò.
- **CẤM lắp ráp hoàn chỉnh trước khi đo xong 4 gate P0** (V-29, V-1, V-C1, V-C2): các chi tiết
  "chưa đo" trong các bước dưới đây chỉ lắp tạm dạng tham số/rãnh điều chỉnh, không chốt cứng.

## Bước 1 — Ghép khung gầm & sàn bụng Z=46 mm (C01)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C01-1 sàn bụng (4 ô khoét puli), C01-4 hai má hông (lỗ Ø6,4), C01-2 cánh tường sau, C01-3 dầm vát trước (Z=72–82), C01-5 mép vát bụng 30° |
| Ốc M3 | 20× vít M3×16 + 20× ecu cài, vào đúng tọa độ lỗ DXF C01-1/2/3/4 |
| Dụng cụ | Tua vít lục giác M3, thước kẹp, keo dán Formex (tùy chọn) |
| Thứ tự | Ghép sàn bụng C01-1 → 2 má hông C01-4 → cánh tường sau C01-2 → dầm vát trước C01-3 tại Z=72–82 → vát mép bụng trước C01-5 đúng 30° |
| Kiểm tra | Đặt bóng Ø40 dưới sàn bụng: phải lăn tự do, khe hở trên đỉnh bóng đúng 6 mm (gầm 46 mm) |
| ⚠️ Chưa đủ số | Tọa độ lỗ M3 trên tấm C01-1 chỉ có 6 lỗ trong `LASER_SHEETS`, ít hơn 20 ốc ghi ở bước này — các lỗ còn lại nằm trên tường/dầm/má ghép cùng; đối chiếu lỗ 2 mặt trước khi bắt ốc (P0-11). Chiều dài sàn 222 mm vs 260 mm chưa thống nhất (xem README laser §4). Mép vát C01-5 chưa có tấm riêng trong `LASER_SHEETS`. |

## Bước 2 — Lắp cụm lái M1/M2 & con lăn cao su M3 (C02, C03)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C02-1 bánh Ø65 ×2, C02-2 gá TT ×2, C02-3 trục bánh + khớp nối ×2; C03-1 lõi Ø34, C03-2 bọc cao su 5 mm (=Ø44), C03-3 cánh gạt ×8, C03-4 trục thép Ø6×224, C03-5 gối trục ×2, C03-6 dây đai M3 |
| Ốc M3 | 4× M3×30 (gá TT lái), 4× M3×12 (gối C03-5), 2× bạc đạn 606ZZ |
| Dụng cụ | Tua vít M3, cờ lê 5,5 mm, thước đo phủ bì 300 mm |
| Thứ tự | Gắn 2 TT lái M1/M2 dưới sàn (Z≤45,5 mm) và 2 bánh Ø65 ngoài khung (rộng 292 mm) → luồn trục Ø6×224 qua lỗ Ø6,4 trên má C01-4 → lắp lõi Ø34 bọc cao su 5 mm (=Ø44) và gối tại X=20/220 → lắp M3 + dây đai bên trái ngoài dầm |
| Kiểm tra | Quay con lăn bằng tay: quét đúng Ø44, không chạm dầm C01-3; phủ bì bánh đúng 292 mm (≤295 worst) |
| ⚠️ Chưa đủ số | **C02-1:** vị trí trục bánh theo Y chưa đo thật (tạm Y=128) — đo V-3 trên khung lắp, sai số ≤1 mm. **C02-2/C02-3:** kích thước TT thật chưa đo (V-3) — gá để dạng rãnh điều chỉnh, không khoan lỗ cố định. **C03-6:** chiều dài dây đai M3 chưa đo — đo dài thực sau khi lắp (thước dây, ≤1 mm). **C03-3:** cánh gạt chưa có STL (bề dày gờ chưa ghi). |

## Bước 3 — Dốc 30°, TCS3200 đọc ngang 15 mm & Racetrack M4 (C04, C05)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C04-1 tấm dốc, C04-2 hai tường dốc, C04-3 hai cánh phễu, C04-5 cụm TCS3200 + gá, C04-6 chụp che sáng; C05-1 băng tải racetrack, C05-2 sàn cua U, C05-3 vách cua U, C05-4 vách rãnh làn 1/2, C05-5 puli Ø20 ×4, C05-6 nắp Mica, C05-7 motor M4 + gá |
| Ốc M3 | 16× M3×12/16, 4× M2,5 (GY-31), 4× trục Ø4 (puli Ø20) |
| Dụng cụ | Tua vít M3, tua vít M2,5, thước đo 15 mm |
| Thứ tự | Lắp tấm dốc C04-1 (mép trước đúng Z=0 tại Y=40) → 2 tường & phễu lùi sau con lăn → gắn hộp TCS3200 nhìn NGANG qua cửa sổ vách trái, cách mặt bóng 15±2 mm → lắp 4 puli Ø20 vào 4 ô khoét sàn → vách làn cao 48 mm → nắp Mica 5 mm → M4 trước trụ phải |
| Kiểm tra | Kiểm cua U (đề xuất R=25, Y=210 — CHỜ DUYỆT) không chạm tường sau; kiểm khoảng cách mắt TCS3200–bóng = 15 mm |
| ⚠️ Chưa đủ số | **C05-1/2/3 (cua U): CHỜ ÔNG CHỦ QUYẾT R=25 hay R≈40 — không lắp sàn/vách cua theo số đề xuất.** **C04-4:** khía chống lăn ngược để tham số (tạm 1,5 mm), chốt sau thử V-C1. **C04-6:** chụp che sáng chưa đo (V-10 — đo GY-31 thật). **C05-7:** kích thước TT thật chưa đo (V-3). |

## Bước 4 — Trạm chờ S4 & Tháp trụ sau khe 58 mm (C06, C07)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C06-1 đế trạm chờ, C06-2 vách trạm chờ, C06-3 ngón chặn S4, C06-4 gá servo S4; C07-1 hai trụ tháp, C07-2 đế tay/gối ổ trục, C07-3 thanh giằng chéo |
| Ốc M3 | 16× M3×12/20, 2× vít M2 (SG90 S4), 2× bạc đạn 606ZZ |
| Dụng cụ | Tua vít M3, tua vít M2, ê-ke vuông 90° |
| Thứ tự | Lắp đế/vách trạm chờ tại (170, 60) và servo SG90 S4 → dựng 2 trụ tháp sau C07-1 (trong Y≤256, khe giữa đúng 58 mm X=141–199) bắc cầu trên cao vượt qua cua U → lắp thanh giằng chéo C07-3 bên phải ngoài nắp Mica |
| Kiểm tra | Đo tâm ổ bi 606ZZ đạt đúng (170, 235, 210) ±0,5 mm; thanh giằng không chạm nắp Mica |
| ⚠️ Chưa đủ số | **C06-1/C06-2:** chưa có tấm laser trong `LASER_SHEETS` (đế/vách trạm chờ). **C06-4:** gá S4 chưa đo (V-9 — đo SG90 thật). **C07-2:** gối ổ trục chưa có kích thước đầy đủ/STL. **Lỗ Ø16 trên tấm C07-1 ghi "lắp bạc đạn 606ZZ" mâu thuẫn với Ø ngoài 606ZZ = 22 mm** — xác minh trước khi lắp ổ bi (xem README laser §4). |

## Bước 5 — Hộp giảm tốc S2 4:1 Z12→Z48 (C08)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C08-1 bánh bị động Z48, C08-2 pinion Z12, C08-3 hộp số + nắp hộp số, C08-4 gá servo S2 |
| Ốc M3 | 4× M3×16, 1× chốt ngang M3, trục thép Ø6 |
| Dụng cụ | Tua vít M3, chốt khóa trục, thước lá kiểm khe răng |
| Thứ tự | Lắp MG996R S2 vào gá trong khe trụ (Y≤256) → gắn pinion Z12 (r=7,5 mm) và bánh bị động Z48 (r=30,0 mm, tâm cách 37,5 mm, tỉ số thực 4,0:1) → đóng nắp hộp số gọn trong Y≤258 |
| Kiểm tra | Độ rơ ăn khớp ≤0,3 mm, không bó răng; góc quay không tải đạt −35°…+15° |
| ⚠️ Chưa đủ số | **C08-1/C08-2:** bánh răng Z48/Z12 chưa có STL — cần xuất từ CAD (biên dạng răng chưa ghi). Độ rơ ≤0,3 mm chưa đo trên mẫu in thật. **C08-4:** gá S2 chưa đo (V-9 — đo MG996R thật). **Cảnh báo mô-men (§4.4 Lệnh 02):** mang cờ 80 g → 4,29–4,30 kg·cm > giới hạn làm việc 3,76 kg·cm nếu stall thật = 9,4 — bắt buộc đo stall thật V-9; nếu stall <9,4 kg·cm thì S2 bắt buộc lên 5:1. |

## Bước 6 — Lắp Tay Đoạn 1 (44×38) & Servo S1 tâm X=170 (C09)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C09-1 ống Đoạn 1 (44×38, thành 2,5 mm), C09-2 pinion S1 r=14 + khớp thanh răng, C09-3 cáp đồng bộ 2:1 + 2 puli, C09-4 servo S1 (MG996R) + gá |
| Ốc M3 | 6× M3×12, 2× puli cáp 2:1 ngoài vách phải |
| Dụng cụ | Tua vít M3, giũa mịn dọn ba-via PETG |
| Thứ tự | Gắn ống hộp Đoạn 1 (44×38, thành 2,5 mm) lên trục bánh bị động Z48 → lắp servo MG996R S1 đúng tâm X=170 (nằm gọn trong khe 58 mm) kèm pinion r=14 mm ăn khớp qua rãnh khoét mặt trên |
| Kiểm tra | Nghiêng thử toàn dải −35°…+15°: S1 tuyệt đối không chạm trụ trái/phải C07 |
| ⚠️ Chưa đủ số | **C09-2:** pinion S1 chưa có STL (bánh răng — xuất từ CAD). **C09-3:** chiều dài cáp + Ø puli chưa ghi — đo sau khi lắp thử. **C09-4:** gá S1 chưa đo (V-9). **C09-1:** rãnh trên cho thanh răng (rộng 10 mm) và rãnh cáp chưa có trong STL ống — đối chiếu mô hình 3D rồi khoét trước khi lắp. |

## Bước 7 — Lồng Tay Đoạn 2 (38×32) & Thanh răng (C10)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C10-1 ống Đoạn 2 (38×32, thành 2,5 mm), C10-2 thanh răng Đoạn 2 |
| Ốc M3 | 2× chốt cữ hành trình M3, dây cáp PE đồng bộ 2:1 |
| Dụng cụ | Dao cắt băng PTFE 0,3 mm, thước lá 0,5 mm |
| Thứ tự | Dán dải PTFE 0,3 mm giảm ma sát → luồn ống hộp Đoạn 2 (38×32) vào lòng Đoạn 1 (39×33 → khe đúng 0,50 mm/bên) → căn thanh răng nằm gọn trong rãnh trên của Đoạn 1 → xỏ cáp đồng bộ 2:1 ra 2 puli ngoài vách |
| Kiểm tra | Đẩy tay kéo ra/vào suốt hành trình: trượt mượt không kẹt, không chạm vách |
| ⚠️ Chưa đủ số | **C10-2:** thanh răng chưa có STL (biên dạng răng + chiều dài chưa ghi — xuất từ CAD). Thử độ trượt/kẹt mẫu in thật ở khe 0,50 mm/bên (V-C6). |

## Bước 8 — Lồng Tay Đoạn 3 PETG (32×26) & Cổ hạ 25 mm (C11)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C11-1 ống Đoạn 3 PETG (32×26, thành 2,2 mm), C11-2 cổ tay hạ 25 mm |
| Ốc M3 | 4× M3×10 bắt mặt bích cổ tay |
| Dụng cụ | Thước kẹp kiểm chồng lấn ≥40 mm, tua vít M3 |
| Thứ tự | Luồn ống hộp Đoạn 3 PETG (32×26) vào lòng Đoạn 2 (33×27 → khe 0,50 mm/bên) → nối đầu cáp đồng bộ 2:1 → cổ tay hạ 25 mm gắn ở mặt đầu z=−185 mm, nằm ngoài đầu Đoạn 1/2 khi cất |
| Kiểm tra | Duỗi hết L=460 mm đo chồng lấn ≥40 mm mỗi khớp; thu về L=185 cổ tay không chạm đáy |
| ⚠️ Chưa đủ số | **C11-2:** cổ hạ chưa có STL (kích thước đầy đủ chưa ghi — xuất từ CAD). |

## Bước 9 — Lắp Kẹp S3 ngón ngắn 28 mm, rộng 40 mm (C12)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C12-1 ngón kẹp trái/phải ×2 (Lf=28 mm), C12-2 rãnh V kép (Ø40/Ø10), C12-3 yoke kẹp rộng 40 mm, C12-4 servo S3 (SG90) + gá |
| Ốc M3 | 2× M3×14 trục 2 ngón, 2× vít M2 servo SG90 |
| Dụng cụ | Tua vít M3, tua vít M2, cân điện tử kiểm V-C8 |
| Thứ tự | Lắp servo SG90 S3 trực tiếp vào yoke rộng 40 mm (<44 mm) → ăn khớp cặp bánh răng đồng bộ của 2 ngón rãnh V kép dài 28 mm (dán đệm cao su) → bắt cụm kẹp vào cổ tay hạ 25 mm |
| Kiểm tra | Cân thật cụm C09–C12 (V-C8 ≤0,70 kg) và thử gắp bóng Ø40 tại trạm chờ 10/10 lần (V-C4) |
| ⚠️ Chưa đủ số | **C12-1..3:** cụm kẹp chưa có STL (hình phức tạp — xuất từ CAD). **C12-2:** độ sâu rãnh V chưa đo — chốt sau thử V-C4 (tiếp xúc dưới xích đạo bóng Ø40 thì tự khóa, hoặc chứng minh giữ được bằng ma sát). **C12-4:** gá S3 chưa đo (V-9). **KHÔNG dài ngón kẹp trở lại quá 36 mm** để bù lực gắp (Lệnh 02 §4.1). |

## Bước 10 — Mạch ThingBot rãnh ±15 mm, Pin 2S & Cờ (C14, C13)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C14-1 khay mạch + rãnh trượt ±15 mm, C14-2 pin 2 cell 18650 + khay pin, C14-3 dây/cổng IO + buzzer + PS2; C13-1 cột cờ Ø10×140, C13-2 đế cờ Ø30, C13-3 lá cờ |
| Ốc M3 | 4× trụ đồng M3×10 trên 4 rãnh 30 mm, dây rút pin 2S |
| Dụng cụ | Tua vít M3, đồng hồ VOM kiểm nguồn 8,4 V, dây rút |
| Thứ tự | Gắn hộp pin 2S 18650 thấp tại (X=52, Y=194, Z=68) và khay Mica rãnh trượt 30 mm (cách nắp Mica C05 6 mm) → đấu đúng 4 TT + 4 servo (để trống S5) + TCS3200 + còi → kẹp cột cờ Ø10 khít giữa 2 má kẹp S3, lá cờ quay vào trong khung (X≤240) |
| Kiểm tra | Chạy kiểm tra bounding box R01 (cất & cắm cờ), liên động L-theo-góc, liên động S3 nhả cờ & S4 trạm chờ |
| ⚠️ Chưa đủ số | **C14-1:** khay mạch chưa có bản vẽ laser (CHƯA ĐO — V-1, đo mạch thật rồi mới vẽ/cắt; không khoan lỗ cố định). **C14-2:** vị trí pin/mạch chưa đo thật — kiểm CoG Z ≤170 mm tại V-C9 (ước tính trong code CoG Z=118 mm, chưa đo). **C13:** mọi kích thước cắm cờ CÓ ĐIỀU KIỆN theo V-29 (lỗ CAD danh nghĩa 204,5 mm, CHƯA ĐO thật). |

## Đối chiếu ốc M3 — lỗ bắt

| Bước | Ốc ghi trong bước | Lỗ trên bản vẽ laser |
|---|---|---|
| 1 (C01) | 20× M3×16 + 20 ecu cài | Tấm C01-1 chỉ ghi 6 lỗ M3 trong `LASER_SHEETS` — các lỗ còn lại nằm trên tường/dầm/má ghép cùng, **chưa đối chiếu đủ** (P0-11) |
| 2 (C02/C03) | 4× M3×30, 4× M3×12 | Lỗ gá TT chờ V-3 (rãnh điều chỉnh, chưa khoan cố định) |
| 3 (C04/C05) | 16× M3×12/16, 4× M2,5, 4× trục Ø4 | Tấm C04-1 ghi 4 lỗ M3; tấm C05_u (CHỜ QUYẾT) ghi 4 lỗ M3 — chưa đối chiếu đủ |
| 4 (C06/C07) | 16× M3×12/20, 2× M2 | Tấm C07-1 ghi 4 lỗ M3 + 1 lỗ Ø16 — chưa đối chiếu đủ; tấm C06-1/2 chưa có |
| 5 (C08) | 4× M3×16, 1× chốt ngang M3 | Gá S2 chờ V-9 |
| 6 (C09) | 6× M3×12 | Chưa có bản vẽ lỗ trên ống PETG |
| 7 (C10) | 2× chốt cữ M3 | Chưa có bản vẽ lỗ trên ống PETG |
| 8 (C11) | 4× M3×10 | Chưa có bản vẽ lỗ trên cổ tay |
| 9 (C12) | 2× M3×14, 2× vít M2 | Chưa có STL kẹp |
| 10 (C14/C13) | 4× trụ đồng M3×10 | 4 rãnh trượt 30×3,4 mm trên khay C14-1 (CHƯA ĐO — V-1) |

**Kết luận:** đối chiếu lỗ bắt 2 mặt mới làm được một phần (khung C01/C04/C07). Các lỗ trên chi tiết
PETG (ống tay, kẹp, gá servo) và trên tấm C05/C06/C14 chưa có bản vẽ đầy đủ — phải đối chiếu
sau khi có STL/tấm tương ứng, trước khi cắt/in loạt.
