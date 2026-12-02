# LỆNH CẢI TIẾN 04 — BOT 3 / MẪU C: SỬA 2 LIÊN ĐỘNG R01 + HÌNH HỌC KẸP + VA CHẠM R1 + ĐỒNG BỘ BĂNG/HỒ SƠ

- **Bot:** Bot 3 — Mẫu C (hút gầm + băng racetrack + tay thò thụt 3 đoạn), repo `ltliem89/fanroc-bot3`, app Studio "Untitled" (metadata ghi Mẫu C), tài khoản `phuthienle722@gmail.com`.
- **Ngày lệnh:** 02/12/2026. **Người ra lệnh:** ông chủ (Lê) — hướng "tối ưu và hiện thực được", không hỏi lại.
- **Đội thực hiện:** nhóm agent Bot 3 (xây dựng + hồ sơ chế tạo + kiểm chứng độc lập). **KHÔNG push git** — ông chủ tự up lại từng con lên git sau khi đội giao bản xong.
- **Căn cứ:** `research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh03.md` (CHƯA ĐẠT 11 P0 / 35 P1 / 25 P2, §10 ưu tiên Lệnh 04) + `docs/lenh-cai-tien-03.md` + `docs/BUILD_NOTES_BOT3.md` (§11 Lệnh 04).
- **Kết quả Lệnh 04 (đã kiểm chứng độc lập): CHƯA ĐẠT — 9 P0 / 29 P1 / 22 P2.** P0 giảm 2 (11 → 9), không có P0 mới. Chi tiết §3–§4.

## 1. QUYẾT ĐỊNH ĐÃ CHỐT CỦA ÔNG CHỦ (02/12/2026 — không ai được tự đổi)

1. **Cua U: R=25, tâm cua Y≈210–213.** Không dùng R≈40 (sai hình học: 2 làn tâm cách 50 mm bắt buộc R đường tâm = 25 mm).
2. **L cờ: MỘT định nghĩa duy nhất — L = 431 mm tính từ ĐIỂM KẸP** (lệch lỗ chỉ 0,8 mm). Số 446,7 mm (gốc cổ tay) là SAI (lệch lỗ 16,3 mm) — không còn "446" nào trong `src/`.
3. **S2 giữ 4:1 (Z48/Z12) — CHỜ đo thật V-9 (stall servo).** Nếu stall <9,4 kg·cm thì S2 bắt buộc lên 5:1. Ghi rõ điều kiện này trong code, không tự chốt 5:1 khi chưa có V-9.
4. **Tốc độ băng chốt ở Lệnh 04: 35 mm/s** (xem §2.1). Số 200 mm/s trong `SPEC_C` cũ và "~0,2 m/s" trong brief cũ đều đã bỏ.
5. **Ngưỡng V-29 MỚI (theo công thức Lệnh 04, đã kiểm chứng độc lập — vẫn chờ đo thật):** tư thế cắm cờ chỉ ĐẠT worst-case khi lỗ ≤**~206 mm** (danh nghĩa ≤209 mm). Số cũ ">227 mm mới phải tính lại" và "lỗ 195–214 mm" đều SAI. Lỗ ở 220 mm cho dài worst ~514 mm (VƯỢT ~14 mm).
6. **Không bịa số đo.** V-29/V-9/V-1/V-C1/V-C3/V-C6/V-30/V-C4/V-C8 vẫn CHƯA ĐO — giữ tham số "chưa đo — phải đo thật". **Cấm cắt laser / in 3D loạt** tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).

## 2. VIỆC ĐÃ SỬA Ở LỆNH 04 (đã kiểm chứng độc lập — xem §3)

### 2.1. Code (`src/`)

| Mã | Việc sửa | Số liệu cuối (đã kiểm chứng) |
|---|---|---|
| N-P0-03 | Liên động R01 góc dương viết lại: mép sau = max(260, 271) (thân/bích servo S2 tới Y=271); mặt trước dùng góc má kẹp arm-local (y=−33, z=−(L+30)); khóa cứng +11° 440 → **433** | Bảng L_max khớp từng góc (đo mesh khớp audit tới 0,1 mm): −35°→283,0; −30°→324,6; −25°→383,9; −20°→460; −15°→452,2; −10°→443,1; −5°→435,6; 0°→431,0; +5°→429,8; +10°→432,2; +10,3°→432,5; +11°→433 (khóa cứng); +15°→433. Mesh thật: cất 278,0/281,0; cờ 495,5/498,5 (**biên worst chỉ 1,5 mm**); khóa (433,+11°) 496,8/499,8 (**biên worst chỉ 0,2 mm** — trần phần mềm, không phải tư thế làm việc); R1 322,5/325,5; R2 369,1/372,1; R3 413,1/416,1 |
| N-P0-04 | Liên động sàn viết lại theo điểm thấp nhất của kẹp/bóng: khóa cứng −35° 366 → **~283 mm** (cầm bóng Ø40; tay không 288,9 mm) | Quét audit thêm ở (366,−35°) không còn cặp va chạm kiểu cũ; tư thế R1 (308,2,−30,7°) hở sàn, an toàn. Tàn dư quét cực trị −35° tách thành N-P1-19 (xem §4.2) |
| N-P0-06 (một phần) | Hình học kẹp: đổi dấu hai hàm kẹp (đã đúng chiều — mở ra khi "mở"); má bóng ra local ±7,6, mỏng 2,5 mm → mặt trong ±18,35 mm | Mặt trong má cách tâm bóng **20,02 mm (tiếp tuyến, xuyên 0)** ở open=0; tăng theo open (0,05→20,26; 0,50→22,34; 1,00→24,35 mm). Kẹp đóng rộng **41,7 mm**, vừa khe trạm 44 mm. **Ràng buộc mới: kẹp PHẢI ĐÓNG khi ở trong khe trạm** (mở trong khe va vách: góc má xuyên 2,7 mm ở pickup grip=0,3). **TÀN DƯ:** servo S3, yoke, má cờ, bánh răng, thân ngón vẫn trong khối bóng Ø40 (xuyên 6,1–18 mm) — C12 cần thiết kế lại, xem §4.1. Lưu ý: tiếp tuyến 0 mm không phải kẹp giữ được trong thực tế |
| N-P0-05 (một phần) | Ống Đoạn 3 vát lõm đáy 6 mm tại vùng giao con lăn | Hết chạm con lăn theo ngưỡng audit; còn sượt thật 0,35 mm (N-P1-18, xem §4.2). Audit R1 8→7 cặp (bảng §4.1). Rãnh thẳng hàng qua stFront + dầm trước chỉ là THAM SỐ có ghi chú gate (code `r1ClearanceSlot` + hồ sơ) — CHƯA chốt, chờ V-C1/V-C4 |
| N-P1-10 + N-P1-16 | Chốt tốc độ + định nghĩa độ dài băng: **35 mm/s**; đường bóng con lăn→trạm **441,71 mm** (25 + 108,17 + 80 + 78,54 + 150); đống→trạm **511,71 mm**; dốc thực **33,7°** (ΔY=90, ΔZ=60 — tấm dốc vật lý vẫn ~30°, 2 số khác nhau, không mâu thuẫn); đai vòng kín **~946 mm** (ước tính 2×441,71 + π×20, chờ V-C3); nhịp **12,6 s/vòng**; tham số hóa lại theo độ dài cung — \|dp/ds\| = 1,000 (cũ 1,536 trên dốc) | Đồng bộ SPEC_C, sim, BOM b11 ("đai 450 mm" đã bỏ — không khớp đại lượng nào), brief R-C8 trong bản copy concepts |
| N-P1-09 | TCS 2 lần đọc chạy thật: đọc 2 lần không khớp → "không rõ" + còi dài; bóng mơ hồ về khu chữa cháy | Kiểm tra đơn vị 6/6 PASS. Mâu thuẫn chấm điểm tách thành N-P1-20 (xem §4.2): code vẫn +5đ cho bóng "không rõ" |
| N-P1-11 | Còi kẹt chỉ kêu khi bóng thật sự đứng yên lúc băng chạy + S4 đang mở | Không còn kêu giả khi tay đang gắp trong lúc chờ S4 bình thường |
| N-P1-14 | Đai M3 xuyên mép sàn 0,5 mm: rãnh đai dời về yMin 40 cho khớp mép sàn Y=40 | Audit không còn cặp c01↔c03 thật (cặp audit báo là giả — xem N-P2-09) |
| N-P1-13 | Xóa chuỗi stale `thingbotSpecs.ts:449` ("tổng dài 481,1 mm (worst 484,1 ≤ 500 mm)" — suy từ 446,7) | Số thật 495,5/498,5 đã thay vào |
| N-P1-17 | SPEC_C C05-1/2/3 + `uTurnProposedPathLengthMm` bỏ "CHỜ QUYẾT" → đã chốt R=25 ngày 02/12/2026 | SUB_PARTS 42 CHỐT · 14 CHƯA ĐO · 0 CHỜ QUYẾT |
| N-P2-04 | Sửa phương pháp audit §3: `isEffectivelyVisible()` — kiểm visibility hiệu dụng (duyệt cả chuỗi parent) trước khi đo | R1 338,3→322,5; R2 378,0→369,1; R3 419,0→413,1 (cờ ẩn không còn bị tính) |
| N-P2-03 | Sửa số sai trong BUILD_NOTES §10: spline S2 197→184,5; hở mép vách 1,46→0,84 mm; bích S2 261,2→271 | Đã đối chiếu code |
| N-P2-05/06/07/08 | fifo "unknown" truyền thẳng (không map →"orange"); fireCount đồng bộ 5 mesh bóng cam; trừu tượng sim ghi chú lại; BOM 12=12 (N-P2-08 là báo động giả — "11" chỉ là nhóm "Mua sẵn") | Xem §2.2 |

**Kiểm chứng cuối Lệnh 04:** `tsc --noEmit` PASS 0 lỗi; `vite build` PASS (1,19 s); quét import/export 0 lỗi; 2 export Vercel còn nguyên (`sampleBallPathWorld`, `R01_POSE_AUDIT`); audit §1 MAX DIM ERR 0,5 mm; §3 R01 khớp mesh mọi tư thế.

**Số liệu builder báo SAI, đã hiệu chỉnh trong kiểm chứng (ghi rõ để Lệnh 05 không dùng lại số sai):**
- "Con lăn hở 1,5 mm / đáy vát 69,5 mm" là SAI phương pháp — đáy vát thật tại Y=15 là 71,2 mm, điểm sượt thật tại Y≈3,7, còn sượt 0,35 mm (N-P1-18).
- "Tổng audit 40 cặp" là SAI — tổng thật là **33 cặp** (cặp c01↔c03 là báo giả của phương pháp audit cũ, 0/64.000 điểm bề mặt đai trong sàn đặc — N-P2-09).
- "Điểm sim tối đa 90/95" là SAI — trần sim vẫn là **95** (code vẫn +5đ cho bóng "không rõ" — N-P1-20).
- "Baseline R3 415,6 mm là do dấu kẹp sai" là CHƯA ĐỦ — 415,6 mm là hiệu ròng của đổi dấu + dời má (đổi dấu riêng cho 417,1 mm — N-P2-11).
- Đính chính báo cáo Lệnh 03: **cờ cắm đơn = 20đ, không phải 40đ** (40đ đòi cả 3 rãnh đều có ≥1 bóng xanh đã đặt). Má xuyên bóng đúng là **5,37 mm**, không phải 7,59 mm (báo cáo Lệnh 03 quên offset −6 z).

**Sự cố trong phiên (đã khắc phục):** lần ghi §11 đầu bằng `muse.write` mode append đã ghi đè mất §§1–10 của BUILD_NOTES. Đã khôi phục từ `/tmp/bot3-l03-backup/`, làm lại 4 sửa §10, nối §11 bằng `cat >>`; file cuối **810 dòng, §§1–11 đầy đủ**. Bài học: không dùng `muse.write` append cho file này.

### 2.2. Hồ sơ chế tạo (`docs/che-tao/`) — 7 file đổi, không tạo file mới

- Độ phủ thật **37/56** (14 laser + 12 STL + 11 BOM) — không đổi. **4 STL thiếu (C04-5, C06-4, C12-2, C12-3) bổ sung được 0/4** — script `stl/gen_stl_bot3.py` không có hàm sinh cho 4 mã này: C04-5 chờ V-10 (chưa có kích thước gá riêng); C06-4 chờ V-9 (c06-3 chỉ là khối bao); C12-2 là rãnh trên ngón trong file c12-1, chốt sau thiết kế lại C12 (V-C4); C12-3 yoke sẽ đổi khi thiết kế lại C12 (V-C4). Lý do từng mảnh đã ghi trong README §5.2.
- **2 file STL nay bị hồ sơ tự ghi là LỖI THỜI so với hình học Lệnh 04:** `c12-1_cum-kep.stl` vẫn là má cũ Lệnh 03 (mặt trong ±12,25 mm, xuyên bóng 5,37 mm) — má mới Lệnh 04 (±18,35 mm, tiếp tuyến, kẹp đóng 41,7 mm) chưa có trong file; `c11-1_ong-doan-3.stl` chưa có vát lõm đáy 6 mm (bbox 180×32×26, ống trơn). Không in 2 file này làm chi tiết cuối — xuất lại sau khi đội ý tưởng chốt dẫn hướng/miếng chêm (đoạn vát hở 6,5 mm với thành trong ống Đoạn 2).
- BOM đồng bộ **12/12** (`BOM_ITEMS` = `BOM.csv` = bảng .md, đối chiếu từng món); tổng phần đã có giá **1.337.000₫**; b03 (cắt laser) và b08 (mạch ThingBot) vẫn "chưa có giá". b11 sửa thành "đai vòng kín ~946 mm (ước tính, chờ V-C3)".
- Bảng R01 hồ sơ đồng bộ số mesh thật (cất/cờ/khóa/R1/R2/R3 + bảng L_max theo góc); ghi chú ngưỡng V-29 là "theo công thức Lệnh 04, CHƯA qua kiểm chứng độc lập + CHƯA đo thật V-29" — nay kiểm chứng độc lập đã xác nhận công thức (xem §3), vẫn chờ đo thật.
- Ghi đầy đủ tàn dư: C12 cần thiết kế lại (gate V-C4); rãnh R1 chỉ là tham số gate (V-C1/V-C4); nắp hộp số S2 về Y≤258 là việc đội ý tưởng (thân/bích S2 tới Y=271, N-P1-08).
- Bản copy `docs/concepts_3_mau.md` đã cập nhật §C (header Lệnh 04, §C.2/§C.3, bảng R01, R-C2/R-C4/R-C8, V-C2, V-29, §7.3). **Bản master trong `research_notes/` KHÔNG sửa.**

## 3. KẾT QUẢ KIỂM CHỨNG ĐỘC LẬP LỆNH 04

**Verdict: CHƯA ĐẠT — 9 P0 / 29 P1 / 22 P2** (baseline Lệnh 03: 11/35/25 — P0 giảm 2, không có P0 mới).

| Mặt | Verdict | Lý do chính |
|---|---|---|
| 1. Tuân thủ brief/thông số | CHƯA ĐẠT | N-P1-08, N-P1-18, N-P1-19, N-P1-20, N-P2-10 |
| 2. Tuân thủ luật V4 | CHƯA ĐẠT | P0-10 (4 gate chưa đo); R01 các tư thế thì đã ĐẠT (N-P0-03/04 đóng) |
| 3. Khả thi chế tạo cho học sinh | CHƯA ĐẠT | P0-02, P0-03 (37/56; c11-1/c12-1 lỗi thời), P0-10 |
| 4. Vận hành qua mô phỏng chạy thật | CHƯA ĐẠT | N-P0-05, N-P0-06, P0-12, P0-13, N-P1-20 |
| 5. Chất lượng mô hình 3D | CHƯA ĐẠT | 22 cặp xuyên thật ở tư thế vận hành (+11 ở phân rã); N-P0-05, N-P0-06, N-P1-18 |
| 6. Tối ưu vật liệu & kiến trúc | CHƯA ĐẠT | Chưa có bằng chứng đạt; bích S2 chìa 11 mm là điểm trừ kiến trúc |
| 7. Truyền động & di chuyển | CHƯA ĐẠT (một phần) | S1/S2 đạt (đồng trục, 4:1 giữ); băng tải đã đồng bộ (N-P1-10/16 đóng) + V-3/V-9 chưa đo |

**Thu: CHƯA ĐẠT** — kẹp không giữ được bóng Ø40 (N-P0-06 tàn dư: má bóng đã đúng nhưng servo/yoke/má cờ/thân ngón vẫn xuyên khối bóng).
**Thả: CHƯA ĐẠT** — tư thế thả đã đúng, nhưng tay va trạm ở R1 (N-P0-05) và kẹp không giữ được bóng (N-P0-06).
**Điểm thật (đã đính chính): robot 20đ / trận 140đ — chỉ còn cờ cắm đơn (20đ).** Trần sau khi sửa xong kẹp + R1 vẫn là **95đ / 215đ** (sim trần 95, không phải 90 như builder báo).
- Cờ cắm đơn = 20đ (40đ đòi cả 3 rãnh đều có ≥1 bóng xanh đã đặt — chưa có bóng nào đặt được khi kẹp hỏng).
- 5 cam = 25đ; R1 = 5đ; R2 = 10đ; R3 = 15đ (tổng robot 95đ; trận 215đ).

**P0 đã đóng ở Lệnh 04 (2):** N-P0-03 (liên động R01 góc dương), N-P0-04 (liên động sàn).
**P1 đã đóng (9):** N-P1-09 (TCS 2 lần đọc), N-P1-10 (tốc độ băng), N-P1-11 (còi kẹt), N-P1-12 (hồ sơ R01), N-P1-13 (chuỗi stale "481,1"), N-P1-14 (đai M3/mép sàn), N-P1-15 (độ phủ STL), N-P1-16 (độ dài băng), N-P1-17 (SPEC_C "CHỜ QUYẾT").
**P2 đã đóng (6):** N-P2-03, N-P2-04 (audit visibility), N-P2-05, N-P2-06, N-P2-07, N-P2-08 (BOM 12=12).
**P0 còn mở (9):** P0-01 (preview chưa chạy thật), P0-02 (DXF/SVG), P0-03 (STL 37/56 + c11-1/c12-1 lỗi thời), P0-05 (video), P0-10 (4 gate), P0-12 (thu), P0-13 (thả), N-P0-05 (R1), N-P0-06 (kẹp).

## 4. LỖI MỚI PHÁT HIỆN Ở LỆNH 04 → CHUYỂN SANG LỆNH 05 (theo thứ tự ưu tiên)

### 4.1. P0 còn mở — tàn dư (2)

**N-P0-06 (tàn dư) — Cụm kẹp C12 cần thiết kế lại (nặng nhất).**
Má bóng đã sửa xong (tiếp tuyến 20,02 mm, dấu hàm đúng chiều) nhưng servo S3, yoke, má cờ, bánh răng, thân ngón vẫn nằm trong khối bóng Ø40 (xuyên 6,1–18 mm). Chỉ sửa má không đủ; kẹp chưa sửa thì chỉ còn cờ 20đ. **Sửa ở Lệnh 05:** dời servo S3 + yoke + má cờ ra khỏi khối bóng (gate V-C4 — cần đo thật vị trí gá S3/yoke trước khi chốt hình học mới); không đổi điểm kẹp/góc thả. Lưu ý: tiếp tuyến 0 mm không phải kẹp giữ được trong thực tế — cần khe hở kẹp thực + lực ma sát, kiểm lại sau thiết kế lại.

**N-P0-05 (tàn dư) — Tay va trạm ở tư thế R1.**
Vát lõm ống Đoạn 3 đã hết chạm con lăn theo ngưỡng audit (còn sượt 0,35 mm thật — N-P1-18). Còn 6 cặp xuyên thật ở R1: c01↔c11 dầm 16,5 mm; c06↔c10 stFront ↔ Đoạn 2; c06↔c11 stFront ↔ Đoạn 3 (6,9 mm riêng Đoạn 3, 16,8 mm tính cả Đoạn 2); c04↔c05; c05↔c06; c11↔c12. Rãnh thẳng hàng qua stFront + dầm trước vẫn chỉ là tham số gate — **chỉ chốt phương án sau khi đo V-C1 + V-C4.**

### 4.2. P1 mới (3)

| Mã | Nội dung | Sửa ở Lệnh 05 |
|---|---|---|
| N-P1-18 | Con lăn vẫn sượt 0,35 mm ở R1 (đáy vát thật tại Y=15 là 71,2 mm, điểm sượt thật tại Y≈3,7 — số "69,5 mm" của builder sai phương pháp) | Vát thêm ~1 mm hoặc dời con lăn (dời con lăn đổi họng hút — cần quyết) |
| N-P1-19 | Tư thế đã kẹp (283,−35°) vẫn có 10 cặp va chạm — liên động sàn chỉ chặn độ dài, không ngăn được tay quét qua dầm/con lăn/trạm ở góc cực trị | Quyết góc S2 tối thiểu cho phép khi đã kẹp (hẹp hơn −35°?) hoặc thêm liên động quét va chạm theo góc |
| N-P1-20 | Bóng "không rõ" vẫn được +5đ — code chấm theo màu thật, trái ghi chú "không tính điểm" và BUILD_NOTES "tối đa 90" | Quyết MỘT quy tắc chấm: hoặc "không rõ" = 0đ (sửa code theo ghi chú) hoặc "không rõ" vẫn tính điểm thật (sửa ghi chú + BUILD_NOTES); trần sim theo đó là 90 hay 95 |

### 4.3. P2 mới (3)

| Mã | Nội dung |
|---|---|
| N-P2-09 | Audit báo giả c01↔c03 (0/64.000 điểm bề mặt đai trong sàn đặc) — tổng audit thật là 33 cặp, không phải 40. Sửa phương pháp audit: raycast đa hướng thay cho kiểm hộp bao |
| N-P2-10 | Còn 2 chuỗi "~0,2 m/s" (PORT_BUDGET M4, gate V-C2) — dọn theo tốc độ chốt 35 mm/s |
| N-P2-11 | Baseline R3 415,6 mm là hiệu ròng đổi dấu + dời má, không phải chỉ đổi dấu (đổi dấu riêng cho 417,1 mm) — ghi đúng trong BUILD_NOTES |

### 4.4. Xuyên nhau còn lại (audit §4 — tổng thật 33 cặp, không phải 40)

- Tư thế vận hành (22 cặp xuyên thật): R1 6 cặp (xem §4.1); pickup gồm c06↔c12 kẹp vs tấm chặn mũi lấn ~1,6 mm theo Y (có từ trước); tư thế đã kẹp (283,−35°) 10 cặp (N-P1-19); R3/Cờ đối chiếu lại từng cặp ở Lệnh 05.
- Phân rã 25%/50%/75% (11 cặp trên đường tách): tiếp xúc trên đường tách (xem lại khe hở tách ở Lệnh 05).
- Lắp ráp: c04↔c05 dốc/puli; c05↔c06 vách làn/đế trạm; c09↔c10 rack ~1,2 mm; c11↔c12; c12↔c13 cột cờ sượt yoke ~0,5 mm — xuyên thật (nhỏ).

## 5. CÁCH KIỂM (cho hội đồng vòng sau + đội Lệnh 05)

1. **Danh tính (5 dấu):** title App chứa "Mẫu C"; `SPEC_C`/`MODEL_C_MODULES`; cơ chế hút gầm + racetrack + tay 3 đoạn; mã mảnh C01–C14 (`SUB_PARTS_56` = 56 mục); concepts copy `docs/concepts_3_mau.md` §C — diff với master chỉ chạm §C + hàng §7 liên quan + header ghi chú; master không sửa.
2. **Build:** `tsc --noEmit` 0 lỗi; `vite build` pass; quét import/export 0 lỗi; 2 export Vercel còn nguyên.
3. **R01 thật:** đo mesh bằng script dump riêng (loại mesh ẩn — duyệt cả chuỗi parent kiểm visibility hiệu dụng; `Box3` với hình cầu phải hiệu chỉnh về bán kính thật, không dùng khối lập phương ngoại tiếp đã xoay). Kiểm: cất 278,0/281,0; cờ 495,5/498,5 (biên worst 1,5 mm); khóa (433,+11°) 496,8/499,8 (biên worst 0,2 mm); R1 322,5/325,5; R2 369,1/372,1; R3 413,1/416,1.
4. **Liên động:** kiểm `getMaxSafeArmLengthMm` — khóa dương +11° = 433 mm; khóa sàn −35° = 283 mm khi cầm bóng / 288,9 mm tay không. Quét tư thế đã kẹp (283,−35°) phải 0 cặp va chạm sau khi sửa N-P1-19.
5. **Kẹp:** đo mesh sau khi thiết kế lại C12 — servo/yoke/má cờ/bánh răng/thân ngón đều ngoài khối bóng Ø40; má bóng tiếp tuyến ở trạng thái đóng; kẹp đóng vừa khe trạm 44 mm (41,7 mm); kẹp PHẢI ĐÓNG khi ở trong khe trạm.
6. **R1:** tư thế (308,2, −30,7°) không còn cặp xuyên với stFront/dầm trước/con lăn (trước sửa: 6 cặp xuyên thật + sượt con lăn 0,35 mm). Chỉ chốt phương án rãnh sau khi đo V-C1 + V-C4.
7. **Mô phỏng:** đọc code — TCS đọc 2 lần + "không rõ" chạy thật (không dead code); còi kẹt chỉ khi bóng thật sự không di chuyển; quy tắc chấm bóng "không rõ" thống nhất (N-P1-20); đếm theo vị trí thật; 2 nút PS2 hiện khi `simPlaying`.
8. **Hồ sơ:** đếm file thật trên đĩa (không tin số README ghi) — STL phải đủ 12 file đo bbox khớp spec Lệnh 04 (c11-1 phải có vát lõm, c12-1 phải là má mới ±18,35 mm); README 37/56; 4 file thiếu (C04-5, C06-4, C12-2, C12-3) phải có hoặc ghi rõ lý do; bảng R01 hồ sơ đồng bộ tư thế Lệnh 04 + số mesh thật.
9. **Audit:** chạy `scripts/audit_cad.ts` bằng tsx; §1 max dim err ≤0,5 mm; §3 đo mesh thật (đã sửa visibility); §4 liệt kê từng cặp còn lại + phân loại (tiếp xúc thiết kế / xuyên thật / báo giả — tổng thật 33, không phải 40).

## 6. VIỆC CÒN TẮC (chặn Lệnh 05 / chặn cắt-in loạt)

1. **Thiết kế lại C12 (N-P0-06 tàn dư, gate V-C4)** — P0 nặng nhất; không sửa thì chỉ được cờ 20đ.
2. **Chốt rãnh R1 sau khi đo V-C1/V-C4** (N-P0-05 tàn dư); vát thêm ~1 mm hoặc dời con lăn (N-P1-18); quyết góc S2 tối thiểu khi đã kẹp (N-P1-19).
3. **Quyết mâu thuẫn chấm điểm bóng "không rõ"** (N-P1-20) — 0đ hay tính điểm thật.
4. **4 gate P0 chưa đo thật:** V-29 (ngưỡng mới ≤206 mm worst / ≤209 mm danh nghĩa — đo trước; biên khóa chỉ 0,2 mm), V-1, V-C1, V-C2. **Cấm cắt/in loạt tới khi đủ 4 gate.**
5. **S2 chờ V-9 đo stall thật:** giữ 4:1; nếu stall <9,4 kg·cm thì bắt buộc lên 5:1.
6. **Hồ sơ:** xuất lại STL c11-1/c12-1 theo hình học Lệnh 04; dọn 2 chuỗi "~0,2 m/s" (N-P2-10); sửa phương pháp audit (N-P2-09).
7. **Chưa xác minh chạy thật:** preview/app chưa chạy trên browser/Vercel (P0-01); ông chủ cần deploy lại Bot 3 trên Vercel (tài khoản ltliem89-4995) để xác nhận bản sửa 2 lỗi build.
8. **Chưa đo:** V-3 (động cơ TT thật), V-C9 (CoG Z≤170 mm — code ghi 118 mm là ước tính), V-10/V-C3 (đai ~946 mm)/V-C4/V-C6/V-30/V-C8/M-m.
9. **R-C4 vi phạm quy tắc 5 mm:** biên worst nhỏ nhất nay là 5 mm (rộng cất) và **1,5 mm (dài cờ)** — dưới quy tắc "không chốt số nào biên worst <5 mm", chấp nhận có điều kiện (chỉ an toàn khi V-29 ≤206 mm). Tư thế khóa 0,2 mm là trần phần mềm, không phải tư thế làm việc.

---
*Lệnh 04 — đội agent Bot 3, 02/12/2026. Không push git — ông chủ tự up lại từng con. Báo cáo kiểm chứng độc lập: `research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh04.md`. Lệnh 05 viết sau khi có quyết định thiết kế lại C12 (cần V-C4) và số đo V-29/V-C1.*
