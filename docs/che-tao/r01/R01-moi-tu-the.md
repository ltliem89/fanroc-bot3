# BẢNG KIỂM R01 MỌI TƯ THẾ + BẢNG CỔNG — BOT 3 (MẪU C)

- **Nguồn số:** `R01_POSE_AUDIT` / `buildAllPosesR01Table()` / `computeLiveR01()` /
  `L_MAX_INTERLOCK_TABLE` / `PORT_BUDGET` trong `src/data/thingbotSpecs.ts`
  (đã cập nhật Lệnh 04, 02/12/2026).
- **Cách tính:** đo từ mặt trước nhất thật — gốc kẹp + ngón kẹp Lf=28 mm, con lăn Ø44 tới Y=−7,
  bánh xe rộng 292 mm; worst-case +3 mm (dung sai laser ±0,5 / lắp ±1 mm, làm tròn worst-case 3 mm
  theo `SPEC_C.worstCaseToleranceMm`).
- **Trạng thái số liệu:** các số dưới đây là **số đo mesh 3D thật** (`scripts/audit_cad.ts` §3
  sau khi sửa lỗi visibility + script đo `/tmp/bot3-l04/measure.ts`, Lệnh 04, 02/12/2026) —
  `computeLiveR01` nay khớp mesh trên mọi tư thế (chỉ còn dư cao R3 −1,5 mm, xem ghi chú).
  Chưa phải số đo trên robot thật. Tư thế cắm cờ **CÓ ĐIỀU KIỆN theo V-29** (lỗ CAD danh nghĩa
  204,5 mm, chưa đo thật).
- **Luật R01 (V4):** lúc bắt đầu robot nằm gọn trong 300×300×850 mm; trong trận được mở rộng
  **chỉ MỘT chiều** tới tối đa 500 mm, chiều còn lại ≤300 mm, cao ≤850 mm. Lá cờ đặt sẵn trên
  robot KHÔNG tính vào kích thước (FAQ Câu 40). Dung sai sân R07 ±25 mm.

## 1. Bảng R01 — 7 tư thế làm việc + 1 tư thế khóa góc dương

| Tư thế | L (mm) | S2 | Đầu tay (Y, Z) | Danh nghĩa Rộng×Dài×Cao (mm) | Worst-case (mm) | Biên worst Rộng/Dài/Cao (mm) | Giới hạn | Kết quả |
|---|---|---|---|---|---|---|---|---|
| Cất (R01) | 185 | 0° | (50,0 / 210,0) | 292×278×259 | 295×281×262 | 5 / 19,0 / 588 | ≤300×300×850 | **ĐẠT** |
| Gắp bóng trạm chờ | 204,6 | −30° | (57,8 / 107,7) | 292×278×246 | 295×281×249 | 5 / 219,0 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Thả bóng cam (chữa cháy) | 225 | −28° | (36,3 / 104,4) | 292×278×246 | 295×281×249 | 5 / 219,0 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R1 (CAD Z=5) | 308,2 | −30,7° | (−29,9 / 52,5) | 292×322,5×246 | 295×325,5×249 | 5 / 174,5 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R2 (CAD Z=80) | 319,8 | −15° | (−73,9 / 127,2) | 292×369,1×246 | 295×372,1×249 | 5 / 127,9 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R3 (CAD Z=110) | 356,4 | −8,6° | (−117,4 / 156,7) | 292×413,1×249,5 | 295×416,1×252,5 | 5 / 83,9 / 597,5 | 1 chiều ≤500 | **ĐẠT** |
| Cắm cờ (lỗ CAD −204,5) ⚠️ | 431 | +10,3° | (−189,1 / 287,1) | 292×495,5×320 | 295×498,5×323 | 5 / 1,5 / 527 | 1 chiều ≤500 | **ĐẠT (CÓ ĐIỀU KIỆN V-29)** |
| Khóa góc dương (L_max=433) | 433 | +11° | (−190,0 / 292,6) | 292×496,8×325 | 295×499,8×328 | 5 / 0,2 / 522 | 1 chiều ≤500 | **ĐẠT** |

**✅ SỬA CODE LỆNH 04 (02/12/2026) — hiệu chỉnh +11 mm tay đã BỎ:** `computeLiveR01` nay
tính đúng mép sau nhất = max(260, 271) = **271** (thân/bích servo S2) và mặt trước nhất ở
góc dương = **góc má kẹp** (arm-local y=−33, z=−(L+30)), không còn hardcode 260 hay chỉ
tính mũi ngón. Bảng trên là số đo mesh thật (audit §3 + measure script), khớp
`computeLiveR01` trên mọi tư thế. L_max(+11°) thật là **433,2 mm** → khóa cứng **433 mm**
(số cũ 440 FAIL R01: dài thật 503,7/worst 506,7). **Hệ quả:** tư thế khóa góc dương nay
chỉ còn biên worst **0,2 mm** (499,8/500) — khóa là trần phần mềm, không phải tư thế làm
việc; tư thế cắm cờ còn **1,5 mm** — cả hai đều dưới dung sai sân R07 ±25 mm, xem cảnh báo
biên dưới đây. Dư cao R3: mesh 249,5 mm, công thức `computeLiveR01` cho 248 mm (−1,5 mm,
không đáng kể so với giới hạn 850 mm — ghi chú trong code).

**Ghi chú từng tư thế:**
- **Cất:** dài thực 278 mm (không phải 260 mm như bảng cũ vòng 1, cũng không còn 267 mm
  như bảng trước khi dời tuyến S2); mặt trước nhất là con lăn tới Y=−7; mặt sau nhất nay
  là bích servo S2 tới Y=271 (xem ghi chú Lệnh 04 trên); cao thực 259 mm (đỉnh pinion S1,
  không phải 450 mm như bảng cũ vòng 1, cũng không còn 284 mm như bảng Lệnh 03 — số 284
  là công thức cũ `tipZ+74` ước quá cao 25 mm).
- **R1:** chỉ còn biên góc 4,3° tới giới hạn −35° (góc R1 nay −30,7°, không còn −32,8° —
  số cũ 2,2° là SAI) — không chỉnh góc R1 âm thêm; nếu đo thật lệch
  thì báo lại, không tự nới giới hạn góc.
- **Cắm cờ:** tâm cờ (−205,3 / 264,6) lệch tâm lỗ CAD (−204,5) chỉ 0,8 mm; đế cờ Ø30 rơi vào lỗ
  Ø45 sâu 30 mm (CAD) — luật ghi sâu 45 mm, chờ đo V-29. **L cờ = 431 mm đo tới ĐIỂM KẸP**
  (quyết định ông chủ 02/12/2026, chốt N-P1-01); số **446,7 mm là L tới GỐC CỔ TAY, không
  phải L điểm kẹp — không dùng 446,7 làm L trong bảng này.** Số cũ "tổng dài 481,1 mm
  (worst 484,1)" trong bản trước suy từ 446,7 nên đã **bỏ**; số đúng là dài tới mặt trước
  nhất **495,5 mm (worst 498,5 mm)** theo `computeLiveR01` Lệnh 04 (góc má kẹp, mép sau Y=271).
- **Bích S2 chìa sau khung (N-P2-02) — ĐÃ ĐỒNG BỘ CUỐI LỆNH 03:** sau khi dời tuyến S2
  +6 mm về sau (Y), thân/bích servo S2 tới **Y=271** (thân y[231,271], thò sau mặt trụ
  Y=256 đúng 15 mm); răng Z48 giữ **Y≈261,2** (tâm pivot không dời). Bích chìa sau khung
  Y=260 đúng **11 mm** (trước đây chỉ ~1 mm). R01 vẫn ĐẠT ở mọi tư thế vì giới hạn cất
  là 300 mm và giới hạn 1 chiều là 500 mm — nhưng biên mỏng đi nhiều (cất 19,0 mm,
  cắm cờ 1,5 mm, khóa góc dương chỉ 0,2 mm). Lưu ý: comment trong code còn ghi "bích
  servo Y tới 277" là số cũ trước khi cắt bích 52→40 mm — số đúng sau cắt là **271**
  (bích 40 mm bằng bao thân, không thò khỏi thân; `createMG996RMesh`). Khẳng định cũ
  "Y≤255" trong báo cáo xây dựng là **sai** — đội ý tưởng cần sửa lại khi vẽ nắp hộp số
  (giữ nắp trong Y≤258 như `SUB_PARTS` C08-3 đã ghi).
- **Cua U R=25, tâm Y=210 — ĐÃ CHỐT** (ông chủ 02/12/2026): đường bóng con lăn→trạm 441,71 mm
  (đống→trạm 511,71 mm; số cũ 419,5 mm SAI do giả định dốc 30°), đai vòng kín ~946 mm
  (ước tính, chờ V-C3), tốc độ băng 35 mm/s (~12,6 s/vòng); sức chứa vận hành 8 bóng;
  vẫn chờ thử V-C3 (20 bóng, kẹt 0/20) trước khi cắt/lắp loạt.
- ⚠️ **Cảnh báo biên R07:** dung sai sân ±25 mm ăn vào biên cắm cờ — biên worst tư thế cờ chỉ
  1,5 mm và tư thế khóa chỉ 0,2 mm, đều **nhỏ hơn 25 mm**. Cắm cờ chỉ an toàn khi lái căn mặt
  trước **vuông góc với mép chân núi** (gap=0) và V-29 đo lỗ trong khoảng ≤206 mm (worst)
  / ≤209 mm (danh nghĩa) — số cũ "195–214 mm" và ">237 mm mới phải tính lại" là SAI
  (theo công thức cũ thiếu góc má kẹp 8,3 mm). Nếu lỗ >206 mm thì phải tính lại toàn bộ
  tay cờ (giảm L bằng cách tiếp cận xiên hoặc dời robot).
  **Ngưỡng ≤206/≤209 mm và hệ quả lỗ 220 mm → dài worst ~514 mm, VƯỢT ~14 mm là theo
  công thức liên động Lệnh 04** (`getMaxSafeArmLengthMm`: mặt trước = góc má kẹp,
  mép sau Y=271; đã kiểm lại bằng tính tay độc lập từ hàm trong code) — **CHƯA qua kiểm
  chứng độc lập vòng sau và CHƯA đo thật V-29, không dùng làm số chốt.**

## 2. Bảng L_max theo góc — liên động cứng L-theo-góc (§4.2, P0-09)

Khóa cứng, không chỉ cảnh báo — thực thi trong code (`clampSafeArmLength`):
**L ≤ 433 mm khi S2 ≥ +11°; L ≤ 283 mm khi S2 ≤ −35°.** Với mọi góc S2: mặt trước nhất
(góc má kẹp / góc thân servo S3) ≤ 500 mm và đầu kẹp / đáy bóng ≥ 0. Bảng dưới lấy từ
hàm `getMaxSafeArmLengthMm` trong code (Lệnh 04, đo mesh thật).

| Góc S2 | L_max (mm) | Yếu tố giới hạn |
|---|---|---|
| −35° | 283,0 | Khóa cứng chống chạm sàn, cầm bóng Ø40 (L ≤ 283 mm; tay không 288,9 mm) |
| −30° | 324,6 | Giới hạn tránh chạm sàn (bóng Ø40) |
| −25° | 383,9 | Giới hạn tránh chạm sàn (bóng Ø40) |
| −20° | 460,0 | Giới hạn hành trình 3 đoạn (460 mm) |
| −15° | 452,2 | Giới hạn R01 ≤ 500 mm (góc thân servo S3) |
| −10° | 443,1 | Giới hạn R01 ≤ 500 mm (góc thân servo S3) |
| −5° | 435,6 | Giới hạn R01 ≤ 500 mm (góc má kẹp) |
| 0° | 431,0 | Giới hạn R01 ≤ 500 mm (góc má kẹp) |
| +5° | 429,8 | Giới hạn R01 ≤ 500 mm (góc má kẹp) |
| +10° | 432,2 | Giới hạn R01 ≤ 500 mm (góc má kẹp) |
| +10,3° | 432,5 | Giới hạn R01 ≤ 500 mm (góc má kẹp) — tư thế cắm cờ |
| +11° | 433,0 | Khóa cứng R01 góc dương (L ≤ 433 mm; L_max thật 433,2 mm) |
| +15° | 433,0 | Khóa cứng R01 góc dương (L ≤ 433 mm) |

**Kiểm chứng liên động là bắt buộc (tính tay + đo mesh 02/12/2026, Lệnh 04):**
- Không khóa, L=460 ở +11° cho dài worst **527 mm > 500 mm — FAIL** (số cũ 507 mm theo
  công thức cũ thiếu góc má kẹp).
- Không khóa, L=460 ở −35° cho đầu tay **Z=−53,8 mm — chạm sàn**; bóng kẹp chìm tới
  Z=−47,3 mm (đo mesh Lệnh 03).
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
| Trạm chờ (L=204,6, −30°) | 1,48 | 1,71 | 1,85 | ĐẠT |
| Thả cam (L=225, −28°) | 1,65 | 1,91 | 2,07 | ĐẠT |
| R1 (L=308,2, −30,7°) | 2,17 | 2,52 | 2,72 | ĐẠT |
| R2 (L=319,8, −15°) | 2,52 | 2,92 | 3,17 | ĐẠT |
| R3 (L=356,4, −8,6°) | 2,87 | 3,33 | 3,60 | ĐẠT |
| Cắm cờ (L=431, +10,3°) | 3,43 | 3,98 | **4,30** | ⚠️ **VƯỢT khi cờ 80 g** |
| Khóa góc dương (L=433, +11°) | 3,43 | 3,99 | **4,31** | ⚠️ **VƯỢT khi cờ 80 g** |

*(Hàng R1/R2/R3/trạm chờ/khóa cập nhật Lệnh 04 theo tỉ lệ L·cosθ từ số Lệnh 02 — cùng
khối lượng tay 0,70 kg, CoG 45% L, tỉ số 4:1; tuyệt đối vẫn chờ V-9 đo stall thật và
V-C8 cân tay thật.)*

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
| M4 | Băng tải Racetrack | 1× TT 1:48 + 4 puli Ø20 | Băng 35 mm/s đưa bóng tới trạm chờ (~12,6 s/vòng, R=25 đã chốt) | Đang dùng |
| S1 | Duỗi / thụt tay 3 đoạn | MG996R 180° + pinion r=14 + cáp 2:1 | Thò/thụt 185→460 mm (khóa cứng L-theo-góc: ≤433 @+11°, ≤283 @−35°) | Đang dùng |
| S2 | Nghiêng tay (4:1 THẬT) | MG996R 180° + Z12→Z48 (m=1,25) | Góc −35°…+15°; kiểm stall thật V-9 (dự phòng 5:1 nếu cần) | Đang dùng |
| S3 | Kẹp 2 ngón rãnh V kép | SG90 180° (ngón 28 mm, rộng 41,7 mm) | Gắp Ø40 & cờ Ø10 (~12 N); khóa nhả cờ chỉ mở khi L≥430 & +11°±3°; kẹp phải đóng khi ở trong khe trạm 44 mm | Đang dùng |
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
của nó; đã sửa theo §4.3 Lệnh 02). Số đo trong bảng §1 là số đo mesh 3D thật (Lệnh 04);
sau khi lắp robot thật phải đo lại bounding box thật ở từng tư thế (kể cả ngón kẹp, cờ, bánh xe)
và cập nhật bảng này.
