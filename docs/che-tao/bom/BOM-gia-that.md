# BOM GIÁ THẬT — BOT 3 (MẪU C)

- **Nguồn giá duy nhất:** `BOM_ITEMS` trong `src/data/thingbotSpecs.ts` (R-C10).
  Giá trong code ghi là "giá vật tư tham khảo VN 2026" / "giá thị trường VN 2026" — **chưa phải
  báo giá thật của cửa hàng**. Trước khi mua, lấy báo giá thật từng món và cập nhật lại bảng này.
- **Món chưa có giá ghi "chưa có giá" — KHÔNG tính tổng tuyệt đối** khi còn món chưa có giá (R-C10).
- Tổng phần đã có giá dưới đây chỉ là **tổng phần** (tạm tính), không phải tổng chi phí robot.
- **Đồng bộ Lệnh 04 (02/12/2026):** đã đối chiếu lại từng dòng với `BOM_ITEMS` hiện tại
  bằng script — **12/12 món khớp hoàn toàn** (b01–b12, kể cả b11 đã sửa "đai 450 mm" →
  "đai vòng kín ~946 mm (ước tính, chờ V-C3)"); tổng phần đã có giá tính lại =
  **1.337.000₫** (không đổi). N-P2-08 là **báo động giả**: số "11" trong README hồ sơ §5.1
  là số *mảnh mua sẵn* trong bảng 56, không phải tổng số món BOM (BOM có 12 món).
  2 món chưa có giá (b03 cắt laser, b08 mạch ThingBot) giữ nguyên "chưa có giá".
- **Đồng bộ Lệnh 05 (02/12/2026, agent hồ sơ):** kiểm lại 12/12 món với `BOM_ITEMS` —
  tổng phần đã có giá không đổi **1.337.000₫**; b03 + b08 vẫn chưa có giá, tổng tuyệt đối
  vẫn chưa chốt. Hình học Lệnh 05 không đổi món nào: b12 đã có trục thép Ø4 (pin hàm động
  Phương án D Ø4×24 nằm trong "trục Ø4 (4 đoạn)"); b04 PETG "~480 g dùng thực" vẫn đủ
  (2 STL mới nhẹ hơn ~11 g vật liệu so với file cũ); b11 đai vòng kín ~946 mm (ước tính,
  chờ V-C3) không đổi; b07 SG90 ×3 (S3/S4/S5) không đổi.
- **Đồng bộ Lệnh 06 (02/12/2026, agent xây dựng):** kiểm lại 12/12 món với `BOM_ITEMS` —
  tổng phần đã có giá không đổi **1.337.000₫**; b03 + b08 vẫn chưa có giá, tổng tuyệt đối
  vẫn chưa chốt. b12 nay ghi "Đủ 57 mảnh" (thêm tấm đệm C11-3 + 4 vít M3 — vít nằm trong
  bộ ốc M3 b12); b04 PETG "~480 g dùng thực" vẫn đủ (cuộn 1 kg): thể tích đặc in thêm
  ~26,5 cm³ (đệm C11-3 8,28 cm³ + c12-1 +1,38 cm³ + cổng trượt c06-3 16,84 cm³ — khối
  bao cũ 16,90 cm³ KHÔNG in nên không tính; chưa tính infill/wall — cân thật V-C8);
  b07 SG90 ×3 (S3/S4/S5) không đổi; b11 đai ~946 mm không đổi.
- **DXF đã đủ 7 tấm** (Lệnh 03): b03 ghi "7 tấm DXF" — nay đã có đủ 7 file DXF trong
  [laser/](../laser/) (`sheet_c01_1`, `sheet_c01_4`, `sheet_c01_3`, `sheet_c04_1`,
  `sheet_c05_u`, `sheet_c07_1`, `sheet_c14_1`), sinh từ đúng số `LASER_SHEETS`.
  Cần báo giá thật từ xưởng trước khi chốt tổng tuyệt đối.
- **Khối lượng đối chiếu:** xem [KHOI-LUONG.md](KHOI-LUONG.md) (P1-07) — tổng 2.384 g
  (khai tay, chưa cân thật), tay + kẹp 456 g, lệch 17 g với vòng 1 chưa giải thích được.

## 1. Bảng BOM — 12 món

| Mã | Mã mảnh | Tên món | Loại | Vật liệu | Kích thước | SL | ĐVT | Đơn giá (₫) | Thành tiền (₫) | Ghi chú giá |
|---|---|---|---|---|---|---|---|---|---|---|
| b01 | C01/C04/C07 | Tấm Formex 10 mm khổ 600×800 mm (cắt laser khung, dốc, tháp) | Khung cắt laser | Formex 10 mm | 600×800×10 mm | 1 | tấm | 115.000 | 115.000 | Giá vật tư tham khảo VN 2026 |
| b02 | C05/C14 | Tấm Mica trong 5 mm khổ 400×600 mm (vách, nắp soi màu, khay trượt) | Khung cắt laser | Mica 5 mm | 400×600×5 mm | 1 | tấm | 145.000 | 145.000 | Giá vật tư tham khảo VN 2026 |
| b03 | LASER | Công cắt laser CNC tấm Formex 10 mm + Mica 5 mm | Khung cắt laser | Dịch vụ CNC | 7 tấm DXF | 1 | gói | **chưa có giá** | — | Báo giá theo xưởng địa phương |
| b04 | PETG | Nhựa in 3D PETG (cuộn 1 kg — in 3 ống tay, Z48/Z12, kẹp, puli, lõi) | In 3D PETG | PETG 1,75 mm | ~480 g dùng thực | 1 | cuộn 1 kg | 260.000 | 260.000 | Giá thị trường VN 2026 |
| b05 | M1..M4 | Động cơ giảm tốc TT 1:48 (trục D đôi) + 2 bánh Ø65×26 | Động cơ & Servo | Thing Edges / TT | 4 động cơ + 2 bánh | 4 | cái | 32.000 | 128.000 | Đủ ngân sách 4/4 TT |
| b06 | S1/S2 | Servo MG996R 180° bánh răng kim loại (duỗi S1 & nghiêng S2) | Động cơ & Servo | MG996R | 40,5×20×40,7 mm | 2 | cái | 85.000 | 170.000 | Bắt buộc kiểm stall & 180° tại V-9 |
| b07 | S3/S4/S5 | Servo SG90 180° (kẹp S3, chặn S4, S5 dự phòng) | Động cơ & Servo | SG90 | 22,5×12,2×22,8 mm | 3 | cái | 28.000 | 84.000 | S5 để trống dự phòng theo §C.4 |
| b08 | C14-TB | Mạch điều khiển ThingBot (Core ESP32-C3 + Shield + tay PS2) | Điện tử & Pin | Thing Edges | Đo thật tại V-1 | 1 | bộ | **chưa có giá** | — | Mua bắt buộc từ Thing Edges |
| b09 | C04-TCS | Cảm biến màu TCS3200 (module GY-31) | Điện tử & Pin | GY-31 | 31×31 mm | 1 | cái | 65.000 | 65.000 | Đọc ngang 15±2 mm |
| b10 | C14-BAT | Pin Li-ion 18650 (2 cell 2S 7,4V/8,4V) + hộp pin + công tắc + còi | Điện tử & Pin | 18650 + phụ kiện | 2 cell + đế 2S | 1 | bộ | 155.000 | 155.000 | Đúng luật 2 cell 18650 |
| b11 | C03-RUB | Ống/tấm cao su bọc con lăn dày 5 mm + dây đai PVC băng tải + dây đai M3 | Vật tư cơ khí & Ốc M3 | Cao su + PVC + PTFE | Bọc Ø34→Ø44 + đai vòng kín ~946 mm (ước tính, chờ V-C3) | 1 | bộ | 95.000 | 95.000 | Gồm băng trượt PTFE 0,3 mm cho tay — Lệnh 04: đai ~946 mm = 2×441,71 + π×20 (2 nửa vòng puli Ø20); số cũ "đai 450 mm" không rõ là đại lượng nào nên BỎ — 441,71 mm là đường bóng, không phải chu vi đai |
| b12 | HW-M3 | Trục thép Ø6 (2 đoạn), trục Ø4 (4 đoạn), bạc đạn 606ZZ ×4, bộ ốc vít M3×10/12/16/20/30 + ecu cài (60 bộ) + bi đỡ sau ×2 | Vật tư cơ khí & Ốc M3 | Inox 304 / Thép | Đủ 57 mảnh | 1 | bộ | 120.000 | 120.000 | Bổ sung đủ ốc M3 theo tọa độ DXF |

## 2. Tổng phần đã có giá (TẠM TÍNH — không phải tổng tuyệt đối)

| Hạng mục | Số tiền (₫) |
|---|---|
| Tổng 10 món đã có giá (b01, b02, b04, b05, b06, b07, b09, b10, b11, b12) | **1.337.000** |
| Công cắt laser CNC (b03) | chưa có giá |
| Mạch điều khiển ThingBot (b08) | chưa có giá |
| **TỔNG TUYỆT ĐỐI** | **CHƯA CHỐT — còn 2 món chưa có giá** |

## 3. Ghi chú mua hàng (luật V4 §7.2 + Lệnh 02)

1. **Chỉ mua bộ mạch ThingBot và động cơ TT từ Thing Edges; khung và cơ cấu học sinh tự chế,
   không mua kit nguyên bộ.** Cấm chi tiết LEGO/VEX/REV (kể cả từng chi tiết lẻ).
2. **Mạch ThingBot (b08):** nghiên cứu trước (30/11/2026, thingedges.com) ghi mạch 959.000₫ —
   **đây chỉ là giá tham khảo cũ, CẦN xác nhận lại giá hiện tại trước khi mua, chưa đưa vào
   tổng phần.** Liên hệ ThingEdu 037 212 1543 / anh.vungoc@rogo.com.vn để xin bản vẽ/STEP
   mạch (phục vụ đo V-1).
3. **Động cơ TT (b05):** chỉ bán trong KIT 2.999.000₫ (4× 1:48) theo nghiên cứu 30/11/2026 —
   giá 32.000₫/cái trong bảng là giá tham khảo trong code, **chưa xác minh có mua lẻ được
   4 động cơ + 2 bánh Ø65 với giá đó hay không**. Cần xác nhận lại: giá trong bảng ghi
   "4 động cơ + 2 bánh" với SL 4 cái × 32.000₫ — chưa rõ 2 bánh Ø65 đã gồm trong giá đó
   hay tính riêng. Xác nhận trước khi mua.
4. **Công cắt laser (b03):** lấy báo giá theo xưởng địa phương (7 tấm DXF: Formex 10 mm + Mica 5 mm).
   Kerf/khe lắp đo trên máy thật rồi ghi số đo (P2-08).
5. **Ốc M3 (b12):** 60 bộ M3×10/12/16/20/30 + ecu cài — đối chiếu với tọa độ lỗ DXF từng tấm
   trước khi mua (bước lắp 1 ghi 20× M3×16 cho khung; các bước khác xem file trình tự lắp).
6. **Pin 18650 (b10):** đúng 2 cell nối tiếp (≤9 V danh định), trong khay/gá chắc chắn,
   cấm hàn dây trực tiếp vào cực pin, không thay pin trong trận (RE01–RE05).
7. **Khối lượng ước tính (chưa cân thật):** tổng 14 module = 2.384 g (tính từ thể tích × khối
   lượng riêng trong code); tay + kẹp (C09–C12) = 456 g theo code, ngân sách ≤700 g —
   **bắt buộc cân thật V-C8** trước khi tin (số 456 g là dự toán, chưa cân).

## 4. File dữ liệu

- [BOM.csv](BOM.csv) — cùng nội dung bảng trên, dạng CSV (món chưa có giá để trống cột đơn giá).
