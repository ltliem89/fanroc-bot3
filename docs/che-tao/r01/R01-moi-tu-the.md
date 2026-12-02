# BẢNG KIỂM R01 MỌI TƯ THẾ + BẢNG CỔNG — BOT 3 (MẪU C)

- **Nguồn số:** `R01_POSE_AUDIT` / `buildAllPosesR01Table()` / `computeLiveR01()` /
  `L_MAX_INTERLOCK_TABLE` / `PORT_BUDGET` trong `src/data/thingbotSpecs.ts`
  (đã cập nhật Lệnh 01/02, head `2e1501b`).
- **Cách tính:** đo từ mặt trước nhất thật — gốc kẹp + ngón kẹp Lf=28 mm, con lăn Ø44 tới Y=−7,
  bánh xe rộng 292 mm; worst-case +3 mm (dung sai laser ±0,5 / lắp ±1 mm, làm tròn worst-case 3 mm
  theo `SPEC_C.worstCaseToleranceMm`).
- **Trạng thái số liệu:** các số dưới đây được **tính từ công thức trong code** (đã kiểm chứng lại
  bằng tính tay độc lập ngày 02/12/2026) — **chưa phải số đo trên robot thật / đo mesh 3D**.
  Cần chạy `scripts/audit_cad.ts` để đối chiếu số đo mesh và đo thật trên robot sau khi lắp
  (BUILD_NOTES §5.3). Tư thế cắm cờ **CÓ ĐIỀU KIỆN theo V-29** (lỗ CAD danh nghĩa 204,5 mm, chưa đo thật).
- **Luật R01 (V4):** lúc bắt đầu robot nằm gọn trong 300×300×850 mm; trong trận được mở rộng
  **chỉ MỘT chiều** tới tối đa 500 mm, chiều còn lại ≤300 mm, cao ≤850 mm. Lá cờ đặt sẵn trên
  robot KHÔNG tính vào kích thước (FAQ Câu 40). Dung sai sân R07 ±25 mm.

## 1. Bảng R01 — 7 tư thế làm việc + 1 tư thế khóa góc dương

| Tư thế | L (mm) | S2 | Đầu tay (Y, Z) | Danh nghĩa Rộng×Dài×Cao (mm) | Worst-case (mm) | Biên worst Rộng/Dài/Cao (mm) | Giới hạn | Kết quả |
|---|---|---|---|---|---|---|---|---|
| Cất (R01) | 185 | 0° | (50,0 / 210,0) | 292×267×284 | 295×270×287 | 5 / 30,0 / 563 | ≤300×300×850 | **ĐẠT** |
| Gắp bóng trạm chờ | 204 | −31° | (60,1 / 104,9) | 292×267×246 | 295×270×249 | 5 / 230,0 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Thả bóng cam (chữa cháy) | 225 | −28° | (36,3 / 104,4) | 292×267×246 | 295×270×249 | 5 / 230,0 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R1 (CAD Z=5) | 295,1 | −32,8° | (−13,1 / 50,1) | 292×296,6×246 | 295×299,6×249 | 5 / 200,4 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R2 (CAD Z=80) | 326,3 | −15,1° | (−80,0 / 125,0) | 292×367,1×246 | 295×370,1×249 | 5 / 129,9 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R3 (CAD Z=110) | 349,4 | −9,1° | (−110,0 / 154,7) | 292×397,6×246 | 295×400,6×249 | 5 / 99,4 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Cắm cờ (lỗ CAD −204,5) ⚠️ | 431 | +10,3° | (−189,1 / 287,1) | 292×476,6×361 | 295×479,6×364 | 5 / 20,4 / 486 | 1 chiều ≤500 | **ĐẠT (CÓ ĐIỀU KIỆN V-29)** |
| Khóa góc dương (L_max=440) | 440 | +11° | (−196,9 / 294,0) | 292×484,4×368 | 295×487,4×371 | 5 / 12,6 / 479 | 1 chiều ≤500 | **ĐẠT** |

**Ghi chú từng tư thế:**
- **Cất:** dài thực 267 mm (không phải 260 mm như bảng cũ vòng 1); mặt trước nhất là con lăn
  tới Y=−7; cao thực 284 mm (đỉnh cờ kẹp, không phải 450 mm như bảng cũ).
- **R1:** chỉ còn biên góc 2,2° tới giới hạn −35° — không chỉnh góc R1 âm thêm; nếu đo thật lệch
  thì báo lại, không tự nới giới hạn góc.
- **Cắm cờ:** tâm cờ (−205,3 / 264,6) lệch tâm lỗ CAD (−204,5) chỉ 0,8 mm; đế cờ Ø30 rơi vào lỗ
  Ø45 sâu 30 mm (CAD) — luật ghi sâu 45 mm, chờ đo V-29. Mũi ngón 28 mm cho tổng dài 481,1 mm
  (worst 484,1 ≤ 500 mm) theo Lệnh 02 §4.6 — số trong bảng này (476,6/479,6) là dài tới mặt
  trước nhất theo `computeLiveR01` (gốc kẹp + 28 mm, chưa cộng đế cờ); cả hai cách tính đều ĐẠT.
- ⚠️ **Cảnh báo biên R07:** dung sai sân ±25 mm ăn vào biên cắm cờ — biên worst tư thế cờ chỉ
  20,4 mm và tư thế khóa chỉ 12,6 mm, đều **nhỏ hơn 25 mm**. Cắm cờ chỉ an toàn khi lái căn mặt
  trước **vuông góc với mép chân núi** (gap=0) và V-29 đo lỗ trong khoảng 195–214 mm. Nếu lỗ
  >237 mm thì phải tính lại toàn bộ tay cờ (Lệnh 02 §4.12).

## 2. Bảng L_max theo góc — liên động cứng L-theo-góc (§4.2, P0-09)

Khóa cứng, không chỉ cảnh báo — thực thi trong code (`clampSafeArmLength`):
**L ≤ 440 mm khi S2 ≥ +11°; L ≤ 366 mm khi S2 ≤ −35°.** Với mọi góc S2: mặt trước nhất
(gốc kẹp + Lf=28 mm) ≤ 500 mm và đầu tay Z ≥ 0.

| Góc S2 | L_max (mm) | Yếu tố giới hạn |
|---|---|---|
| −35° | 366,0 | Khóa cứng chống chạm sàn (L ≤ 366 mm) |
| −30° | 420,0 | Giới hạn tránh chạm sàn Z ≥ 0 |
| −25° | 460,0 | Giới hạn hành trình 3 đoạn (460 mm) |
| −20° | 460,0 | Giới hạn hành trình 3 đoạn (460 mm) |
| −15° | 460,0 | Giới hạn hành trình 3 đoạn (460 mm) |
| −10° | 451,2 | Giới hạn R01 ≤ 500 mm (gồm ngón kẹp 28 mm) |
| −5° | 445,8 | Giới hạn R01 ≤ 500 mm (gồm ngón kẹp 28 mm) |
| 0° | 444,0 | Giới hạn R01 ≤ 500 mm (gồm ngón kẹp 28 mm) |
| +5° | 445,8 | Giới hạn R01 ≤ 500 mm (gồm ngón kẹp 28 mm) |
| +10° | 451,2 | Giới hạn R01 ≤ 500 mm (gồm ngón kẹp 28 mm) |
| +11° | 440,0 | Khóa cứng R01 góc dương (L ≤ 440 mm) |
| +15° | 440,0 | Khóa cứng R01 góc dương (L ≤ 440 mm) |

**Kiểm chứng liên động là bắt buộc (tính tay 02/12/2026):**
- Không khóa, L=460 ở +11° cho dài worst **507 mm > 500 mm — FAIL**.
- Không khóa, L=460 ở −35° cho đầu tay **Z=−53,8 mm — chạm sàn**.
- Liên động phanh: khi tay đang duỗi mang bóng, giới hạn giảm tốc phanh tối đa ~2 m/s²,
  dừng êm ≥0,3 s (phanh từ 0,58 m/s trong 0,10 s cho 5,8 m/s² > tới hạn lật 4,09 m/s²).

## 3. Liên động nhả cờ S3 (P0-15, §C.6 R-C6)

S3 **CHỈ** được mở nhả cờ khi **L ≥ 430 mm VÀ S2 trong [8°..14°]** (+11° ± 3°, bao gồm +10,3° CAD).
- Tư thế cắm cờ (L=431, +10,3°): **đủ điều kiện nhả**.
- Mọi tư thế khác (L<430 hoặc S2 ngoài 8°..14°): **khóa nhả cờ**.
- Nút nhả cờ riêng trên PS2 (không chung nút thả bóng).

## 4. Mô-men giữ tĩnh S2 theo tỉ số THỰC 4:1 (Z48/Z12, m=1,25)

Tính theo công thức `computeLiveR01` — ngân sách worst-case tay 0,70 kg (CoG 45% L),
tỉ số thực 4,0:1, giới hạn làm việc 3,76 kg·cm (= 40% stall danh nghĩa 9,4 kg·cm).
**Số dưới đây là tính toán, chưa đo stall thật (V-9) và chưa cân tay thật (V-C8).**

| Tư thế | Mô-men servo, không cờ (kg·cm) | Mang cờ 50 g (kg·cm) | Mang cờ 80 g (kg·cm) | So với giới hạn 3,76 |
|---|---|---|---|---|
| Cất (L=185, 0°) | 1,55 | 1,80 | 1,95 | ĐẠT |
| Trạm chờ (L=204, −31°) | 1,46 | 1,69 | 1,83 | ĐẠT |
| Thả cam (L=225, −28°) | 1,65 | 1,91 | 2,07 | ĐẠT |
| R1 (L=295,1, −32,8°) | 2,03 | 2,36 | 2,55 | ĐẠT |
| R2 (L=326,3, −15,1°) | 2,57 | 2,98 | 3,23 | ĐẠT |
| R3 (L=349,4, −9,1°) | 2,81 | 3,26 | 3,52 | ĐẠT |
| Cắm cờ (L=431, +10,3°) | 3,43 | 3,98 | **4,30** | ⚠️ **VƯỢT khi cờ 80 g** |
| Khóa góc dương (L=440, +11°) | 3,49 | 4,05 | **4,38** | ⚠️ **VƯỢT khi cờ 80 g** |

**Trường hợp xấu nhất theo thẩm định môi trường (§4.4 Lệnh 02):** tay nằm ngang duỗi hết
L=460 mm, tay 0,70 kg → 14,49 kg·cm → servo sau giảm tốc 4:1 = 3,62 kg·cm (biên chỉ 1,04×);
mang cờ 50 g → 3,96 kg·cm; mang cờ 80 g → **4,29 kg·cm > 3,76 nếu stall thật = 9,4**
(chỉ đạt nếu stall thật là 11 → biên ~1,03×).
**Hệ quả bắt buộc:** đo stall MG996R thật (V-9) trước khi chốt giảm tốc. Nếu stall thật
<9,4 kg·cm thì mẫu C **bắt buộc giảm tốc 5:1** (→ 3,43 kg·cm với cờ 80 g). Phương án khác:
tay + kẹp ≤0,60 kg (thay vì ≤0,70 kg). Cân tay + kẹp thật (V-C8) rồi tính lại với khối lượng
thật — khối lượng tay + kẹp trong code (456 g) chỉ là dự toán từ thể tích, chưa cân.

## 5. Bảng cổng — 4 TT + 5 servo, S5 dự phòng (§C.4, RE02)

| Cổng | Cơ cấu | Phần cứng | Vai trò | Trạng thái |
|---|---|---|---|---|
| M1 / M2 | Bánh lái trái / phải | 2× TT 1:48, bánh Ø65 | Lái vi sai (phanh êm ≥0,3 s, ≤2 m/s² khi tay duỗi) | Đang dùng |
| M3 | Con lăn hút gầm | 1× TT 1:48, lõi Ø34 bọc cao su = Ø44 | Cuốn bóng qua khe 46 mm; tự ngắt + báo còi khi kẹt >3 s | Đang dùng |
| M4 | Băng tải Racetrack | 1× TT 1:48 + 4 puli Ø20 | Băng ~0,2 m/s đưa bóng tới trạm chờ (~2,1 s/vòng nếu R=25) | Đang dùng |
| S1 | Duỗi / thụt tay 3 đoạn | MG996R 180° + pinion r=14 + cáp 2:1 | Thò/thụt 185→460 mm (khóa cứng L-theo-góc: ≤440 @+11°, ≤366 @−35°) | Đang dùng |
| S2 | Nghiêng tay (4:1 THẬT) | MG996R 180° + Z12→Z48 (m=1,25) | Góc −35°…+15°; kiểm stall thật V-9 (dự phòng 5:1 nếu cần) | Đang dùng |
| S3 | Kẹp 2 ngón rãnh V kép | SG90 180° (ngón 28 mm, rộng 40 mm) | Gắp Ø40 & cờ Ø10 (~12 N); khóa nhả cờ chỉ mở khi L≥430 & +11°±3° | Đang dùng |
| S4 | Ngón chặn trạm chờ | SG90 180° | KHÔNG mở khi tay trong trạm; mở ~1 s nhả đúng 1 bóng vào trạm | Đang dùng |
| S5 | DỰ PHÒNG (để trống) | SG90 dự phòng | Chưa giao việc; KHÔNG tự thêm cảm biến/công tắc khi chưa họp | Dự phòng |
| IO0/IO1 + IO4 | Cảm biến màu cửa hút | TCS3200 (GY-31) đọc ngang 15±2 mm | Đọc 2 lần/bóng đồng ý mới ghi FIFO; lệch → "không rõ" + còi dài | Đang dùng |
| Buzzer / PS2 | Còi báo & 2 nút PS2 riêng | Buzzer + nút Sync FIFO + nút Nhả cờ | Cam 1 bíp / xanh 2 bíp / lỗi dài; nút nhả cờ tách khỏi nút thả bóng | Đang dùng |

**Đối chiếu luật (RE01–RE05):** TT 4/4, servo 5/5 (S1, S2 MG996R; S3, S4 SG90; S5 SG90 dự phòng),
1 mạch ThingBot, 1 tay PS2, đúng 2 cell 18650, 0 microswitch, 1 cảm biến TCS3200.
Không tự thêm cổng/cảm biến/công tắc khi chưa họp (RE05). Cấm camera, module AI, Bluetooth,
Wi-Fi, điện thoại (RE04). Động cơ/cảm biến/pin nối TRỰC TIẾP vào mạch ThingBot (RE03).

## 6. Hộp R01 vẽ đúng 300×300×850 mm

Hộp giới hạn R01 vẽ đúng 300×300×850 mm và phải chứa được robot ở mọi tư thế (vòng 1: hộp vươn
vẽ tới Y=−240 nhưng ngón kẹp thực tế tới Y=−257,8 — mô hình thò ra ngoài chính hộp giới hạn
của nó; đã sửa theo §4.3 Lệnh 02). Số đo trong bảng §1 là số đo từ công thức hình học trong code;
sau khi lắp robot thật phải đo lại bounding box thật ở từng tư thế (kể cả ngón kẹp, cờ, bánh xe)
và cập nhật bảng này.
