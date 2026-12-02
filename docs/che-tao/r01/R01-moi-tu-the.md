# BẢNG KIỂM R01 MỌI TƯ THẾ + BẢNG CỔNG — BOT 3 (MẪU C)

- **Nguồn số:** `R01_POSE_AUDIT` / `buildAllPosesR01Table()` / `computeLiveR01()` /
  `L_MAX_INTERLOCK_TABLE` / `PORT_BUDGET` trong `src/data/thingbotSpecs.ts`
  (đã cập nhật Lệnh 06, 02/12/2026).
- **Cách tính:** đo từ mặt trước nhất thật — gốc kẹp + ngón kẹp Lf=23 mm, con lăn Ø44 tới Y=−7,
  bánh xe rộng 292 mm; worst-case +3 mm (dung sai laser ±0,5 / lắp ±1 mm, làm tròn worst-case 3 mm
  theo `SPEC_C.worstCaseToleranceMm`).
- **Trạng thái số liệu:** các số dưới đây là **số đo mesh 3D thật** (`scripts/audit_cad.ts` §3
  + probe `computeLiveR01` Lệnh 06, 02/12/2026 — live khớp mesh trên mọi tư thế, R01 7/7 PASS)
  — chỉ còn dư cao R3 −1,5 mm (live 248 vs mesh 249,5, xem ghi chú).
  Chưa phải số đo trên robot thật. Tư thế cắm cờ **CÓ ĐIỀU KIỆN theo V-29** (lỗ CAD danh nghĩa
  204,5 mm, chưa đo thật; ngưỡng toàn hệ 204,7 mm).
- **Luật R01 (V4):** lúc bắt đầu robot nằm gọn trong 300×300×850 mm; trong trận được mở rộng
  **chỉ MỘT chiều** tới tối đa 500 mm, chiều còn lại ≤300 mm, cao ≤850 mm. Lá cờ đặt sẵn trên
  robot KHÔNG tính vào kích thước (FAQ Câu 40). Dung sai sân R07 ±25 mm.

## 1. Bảng R01 — 7 tư thế làm việc + 1 tư thế khóa góc dương

| Tư thế | L (mm) | S2 | Đầu tay (Y, Z) | Danh nghĩa Rộng×Dài×Cao (mm) | Worst-case (mm) | Biên worst Rộng/Dài/Cao (mm) | Giới hạn | Kết quả |
|---|---|---|---|---|---|---|---|---|
| Cất (R01) | 185 | 0° | (50,0 / 210,0) | 292×278×259 | 295×281×262 | 5 / 19,0 / 588 | ≤300×300×850 | **ĐẠT** |
| Gắp bóng trạm chờ | 187,4 | −30° | (72,7 / 116,3) | 292×278×246 | 295×281×249 | 5 / 219,0 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Thả bóng cam (chữa cháy) | 337,5 | −26,5° | (−67,0 / 59,4) | 292×383,6×246 | 295×386,6×249 | 5 / 113,4 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R1 (CAD Z=5) | 339,7 | −26,3° | (−69,5 / 59,5) | 292×386,1×246 | 295×389,1×249 | 5 / 110,9 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R2 (CAD Z=80) | 304,8 | −15° | (−59,4 / 131,1) | 292×373,8×246 | 295×376,8×249 | 5 / 123,2 / 601 | 1 chiều ≤500 | **ĐẠT** |
| Đặt bóng xanh R3 (CAD Z=110) | 341,4 | −8,6° | (−102,6 / 158,9) | 292×415,0×249,5 | 295×418,0×252,5 | 5 / 82,0 / 597,5 | 1 chiều ≤500 | **ĐẠT** |
| Cắm cờ (lỗ CAD −204,5) ⚠️ | 416 | +10,3° | (−174,3 / 284,4) | 292×493,5×320 | 295×496,5×323 | 5 / 3,5 / 527 | 1 chiều ≤500 | **ĐẠT (CÓ ĐIỀU KIỆN V-29)** |
| Khóa góc dương (L_max=418) | 418 | +11° | (−175,3 / 289,8) | 292×494,8×325 | 295×497,8×328 | 5 / 2,2 / 522 | 1 chiều ≤500 | **ĐẠT** |

**✅ SỬA CODE LỆNH 04 (02/12/2026) — hiệu chỉnh +11 mm tay đã BỎ:** `computeLiveR01` nay
tính đúng mép sau nhất = max(260, 271) = **271** (thân/bích servo S2) và mặt trước nhất ở
góc dương = **góc má kẹp** (arm-local y=−33, z=−(L+30)), không còn hardcode 260 hay chỉ
tính mũi ngón. Bảng trên là số đo mesh thật (audit §3 + measure script), khớp
`computeLiveR01` trên mọi tư thế. L_max(+11°) thật là **433,2 mm** → khóa cứng **433 mm**
(số cũ 440 FAIL R01: dài thật 503,7/worst 506,7). **Hệ quả (Lệnh 04 — ĐÃ CŨ, xem Lệnh 05
dưới đây):** tư thế khóa góc dương lúc đó chỉ còn biên worst **0,2 mm** (499,8/500) —
khóa là trần phần mềm, không phải tư thế làm việc; tư thế cắm cờ còn **1,5 mm** — cả
hai đều dưới dung sai sân R07 ±25 mm, xem cảnh báo biên dưới đây. **LỆNH 06 (số đúng
hiện tại, theo bảng trên): khóa biên worst 2,2 mm (497,8/500), cờ biên worst 3,5 mm
(496,5/500).** Dư cao R3: mesh 249,5 mm, công thức `computeLiveR01` cho 248 mm (−1,5 mm,
không đáng kể so với giới hạn 850 mm — ghi chú trong code).

**✅ LỆNH 05 (02/12/2026) — điểm trước nhất thật đổi thành góc má V bóng + mép đế cờ:**
mặt trước nhất ở góc dương nay là **góc xa-dưới má V bóng** (arm-local y=−32,
z=−(L+28,14)), sau đó là mép đế cờ Ø30 (y=−111,31, z=−(L+11,56)) — cả hai đã bổ sung
vào `getMaxSafeArmLengthMm` + `computeLiveR01` (công thức khớp mesh trong 0,2 mm).
R01 mới: **cờ 493,5/496,5 (biên worst 3,5 mm), khóa 494,8/497,8 (biên worst 2,2 mm)**.
Lưu ý mesh-vs-live ở R1/R2/R3: mesh (386,1/373,8/415,0) còn mang cờ trong kẹp (audit
không tháo cờ sau khi cắm), live (376,4/368,2/411,7) không tính cờ — đúng timeline thật
(cờ đã cắm trước khi đặt R1/R2/R3); cả hai đều <500 mm nên kết luận ĐẠT không đổi.
Bảng L_max §2 cập nhật theo hàm mới: −15°→453,1; −10°→444,4; −5°→437,4; 0°→432,8;
+5°→431,8; +10°→434,3; +10,3°→434,5 (yếu tố giới hạn: −15°/−10° thân servo S3,
−5°…+10,3° góc má V bóng).

**✅ LỆNH 06 (02/12/2026) — đệm kẹp 15 mm (d=27) rút toàn bộ bảng L 15 mm, R01 dài
KHÔNG đổi:** hằng số kẹp +15 mm (đệm C11-3) dời gốc kẹp ra xa 15 mm nên mọi tư thế
làm việc dùng L ngắn hơn 15 mm mà đầu kẹp vẫn ở đúng điểm cũ: gắp 204,6→**187,4**,
FIRE 225→**337,5** (tư thế FIRE mới: bóng Y=−80, Z=25), R1 354,7→**339,7**,
R2 319,8→**304,8**, R3 356,4→**341,4**, cờ 431→**416**, khóa 433→**418**.
R01 dài mỗi tư thế KHÔNG đổi (cờ 493,5/496,5, khóa 494,8/497,8, R1 386,1, R2 373,8,
R3 415,0, FIRE 383,6/386,6 — audit §3 + probe `computeLiveR01` Lệnh 06 khớp mesh
7/7 tư thế). Live Lệnh 06 khớp mesh cả khi mang cờ (R1 386,1/R2 373,8/R3 415,0 —
số live Lệnh 05 không cờ 376,4/368,2/411,7 đã cũ; audit giữ cờ trong kẹp ở mọi tư thế
nên số live mang cờ là số bảo thủ, timeline thật cờ đã cắm trước khi đặt bóng).
Bảng L_max §2 cập nhật theo khung mới: −35°→268,5; −30°→309,6; −25°→368,9;
−20°→443,1; −15°→432,2; −10°→425,5; −5°→422,4; 0°→417,8; +5°→416,8; +10°→419,3;
+10,3°→419,5; +11°→418,0 (khóa); +15°→418,0 (yếu tố giới hạn: −20°/−15°/−10° góc
TRÊN thân servo S3 (y=+26, N-P1-21), −5°…+10,3° góc má V bóng, −35° khóa sàn).
Hằng số mặt trước Lệnh 06: góc má V bóng arm-local z=−(L+43,14) (cộng 15 mm đệm so với
−(L+28,14) Lệnh 05); góc gờ kẹp z=−(L+38); góc thân servo S3 z=−(L+38), y=+26 khi θ<0,
y=+4 khi θ≥0 (N-P1-21).

**Ghi chú từng tư thế:**
- **Cất:** dài thực 278 mm (không phải 260 mm như bảng cũ vòng 1, cũng không còn 267 mm
  như bảng trước khi dời tuyến S2); mặt trước nhất là con lăn tới Y=−7; mặt sau nhất nay
  là bích servo S2 tới Y=271 (xem ghi chú Lệnh 04 trên); cao thực 259 mm (đỉnh pinion S1,
  không phải 450 mm như bảng cũ vòng 1, cũng không còn 284 mm như bảng Lệnh 03 — số 284
  là công thức cũ `tipZ+74` ước quá cao 25 mm).
- **R1 (Lệnh 06 — R1-a):** tư thế mới **L=339,7, −26,3°** (đệm 15 mm rút L 15 mm so với
  354,7 Lệnh 05, đầu kẹp ở đúng điểm cũ; lùi xe 55 mm khi đặt R1, rãnh dầm 40 mm cắt
  thật, vát đoạn 3 sâu 7 mm); biên góc **4,7°** tới giới hạn vận hành −31° (số cũ
  Lệnh 04: 308,2/−30,7°, biên 4,3° tới −35°). Đầu tay (−69,5 / 59,5); tâm bóng
  (−82,6 / 25,0), đáy bóng Z=5 (bảng Lệnh 05 ghi nhầm đầu tay R1 là tâm bóng);
  R01 mesh 386,1 (live 386,1 mang cờ — xem ghi chú mesh-vs-live trên).
- **Cắm cờ:** tâm cờ (−205,3 / 264,6) lệch tâm lỗ CAD (−204,5) chỉ 0,8 mm; đế cờ Ø30 rơi vào lỗ
  Ø45 **sâu 45 mm (CAD, theo luật — Lệnh 05 sửa từ 30 mm)**. **L cờ = 416 mm đo tới ĐIỂM KẸP**
  (Lệnh 06 rút 15 mm theo đệm; quyết định ông chủ 02/12/2026 chốt N-P1-01 là L điểm kẹp);
  số **446,7 mm là L tới GỐC CỔ TAY, không phải L điểm kẹp — không dùng 446,7 làm L
  trong bảng này.** Số cũ "tổng dài 481,1 mm (worst 484,1)" trong bản trước suy từ 446,7
  nên đã **bỏ**; số đúng là dài tới mặt trước nhất **493,5 mm (worst 496,5 mm)** theo
  `computeLiveR01` Lệnh 05 (góc má V bóng, mép sau Y=271) — Lệnh 06 giữ nguyên.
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
- ⚠️ **Cảnh báo biên R07:** dung sai sân ±25 mm ăn vào biên cắm cờ — biên worst tư thế cờ nay
  3,5 mm và tư thế khóa nay 2,2 mm (Lệnh 06 — giữ nguyên từ Lệnh 05), đều **nhỏ hơn 25 mm**. Cắm cờ chỉ an toàn khi lái căn mặt
  trước **vuông góc với mép chân núi** (gap=0) và V-29 đo lỗ trong khoảng **≤204,7 mm (ngưỡng toàn hệ,
  Lệnh 05)** — số cũ "195–214 mm", ">237 mm mới phải tính lại" và "≤206 mm (worst) / ≤209 mm
  (danh nghĩa)" là SAI. Nếu lỗ >204,7 mm thì rút ngắn L cờ theo công thức
  L_cờ = 416 − max(0, lỗ − 204,5); trần khóa 418 − max(0, lỗ − 204,7).
  **Ngưỡng 204,7 mm và hệ quả lỗ 220 mm → L_cờ = 400,5 mm, dài worst 481,2 mm (không vượt) là theo
  công thức liên động Lệnh 06** (`getMaxSafeArmLengthMm`: mặt trước = góc má V bóng + mép đế cờ,
  mép sau Y=271; đã kiểm lại bằng tính tay độc lập từ hàm trong code + đo mesh) — **CHƯA đo thật V-29,
  không dùng làm số chốt.**

## 2. Bảng L_max theo góc — liên động cứng L-theo-góc (§4.2, P0-09)

Khóa cứng, không chỉ cảnh báo — thực thi trong code (`clampSafeArmLength`):
**L ≤ 418 mm khi S2 ≥ +11°; L ≤ 268,5 mm khi S2 ≤ −35°.** Với mọi góc S2: mặt trước nhất
(góc má V bóng / góc thân servo S3) ≤ 500 mm và đầu kẹp / đáy bóng ≥ 0. Bảng dưới lấy từ
hàm `getMaxSafeArmLengthMm` trong code (Lệnh 06, đo mesh thật; giới hạn vận hành S2 nay
−31°, −35° chỉ còn giới hạn cơ khí).

| Góc S2 | L_max (mm) | Yếu tố giới hạn |
|---|---|---|
| −35° | 268,5 | Khóa cứng chống chạm sàn (L ≤ 268,5 mm — cầm bóng Ø40, d=27) |
| −30° | 309,6 | Giới hạn tránh chạm sàn Z ≥ 0 (bóng Ø40) |
| −25° | 368,9 | Giới hạn tránh chạm sàn Z ≥ 0 (bóng Ø40) |
| −20° | 443,1 | Giới hạn R01 ≤ 500 mm (góc TRÊN thân servo S3, y=+26 — N-P1-21) |
| −15° | 432,2 | Giới hạn R01 ≤ 500 mm (góc TRÊN thân servo S3, y=+26 — N-P1-21) |
| −10° | 425,5 | Giới hạn R01 ≤ 500 mm (góc TRÊN thân servo S3, y=+26 — N-P1-21) |
| −5° | 422,4 | Giới hạn R01 ≤ 500 mm (góc má V bóng) |
| 0° | 417,8 | Giới hạn R01 ≤ 500 mm (góc má V bóng) |
| +5° | 416,8 | Giới hạn R01 ≤ 500 mm (góc má V bóng) |
| +10° | 419,3 | Giới hạn R01 ≤ 500 mm (góc má V bóng) |
| +10,3° | 419,5 | Giới hạn R01 ≤ 500 mm (góc má V bóng) — tư thế cắm cờ |
| +11° | 418,0 | Khóa cứng R01 góc dương (L ≤ 418 mm) |
| +15° | 418,0 | Khóa cứng R01 góc dương (L ≤ 418 mm) |

**Kiểm chứng liên động là bắt buộc (tính tay + đo mesh 02/12/2026, Lệnh 06):**
- Không khóa, L=460 ở +11° cho dài danh nghĩa **536,0 mm / worst 539,0 mm > 500 mm — FAIL**
  (tính từ công thức mặt trước §1: góc má V bóng arm-local y=−32, z=−(L+43,14); số cũ 527 mm
  theo công thức Lệnh 05, đệm 15 mm dời mặt trước ra thêm ~12 mm).
- Không khóa, L=460 ở −35° cho đầu tay **Z=−53,9 mm — chạm sàn**; bóng kẹp chìm tới
  Z≈−110 mm (đáy bóng, tính từ hình học Lệnh 06; số cũ −47,3 mm là đo mesh Lệnh 03,
  hình học cũ d=12 — đã bỏ).
- Liên động phanh: khi tay đang duỗi mang bóng, giới hạn giảm tốc phanh tối đa ~2 m/s²,
  dừng êm ≥0,3 s (phanh từ 0,58 m/s trong 0,10 s cho 5,8 m/s² > tới hạn lật 4,09 m/s²).

## 3. Liên động nhả cờ S3 (P0-15, §C.6 R-C6)

S3 **CHỈ** được mở nhả cờ khi **L ≥ 415 mm VÀ S2 trong [8°..14°]** (+11° ± 3°, bao gồm +10,3° CAD).
- Tư thế cắm cờ (L=416, +10,3°): **đủ điều kiện nhả**.
- Mọi tư thế khác (L<415 hoặc S2 ngoài 8°..14°): **khóa nhả cờ**.
- Nút nhả cờ riêng trên PS2 (không chung nút thả bóng).

## 4. Mô-men giữ tĩnh S2 theo tỉ số THỰC 4:1 (Z48/Z12, m=1,25)

Tính theo công thức `computeLiveR01` — ngân sách worst-case tay 0,70 kg (CoG 45% L),
tỉ số thực 4,0:1, giới hạn làm việc 3,76 kg·cm (= 40% stall danh nghĩa 9,4 kg·cm).
**Số dưới đây là tính toán, chưa đo stall thật (V-9) và chưa cân tay thật (V-C8).**

| Tư thế | Mô-men servo, không cờ (kg·cm) | Mang cờ 50 g (kg·cm) | Mang cờ 80 g (kg·cm) | So với giới hạn 3,76 |
|---|---|---|---|---|
| Cất (L=185, 0°) | 1,67 | 1,93 | 2,09 | ĐẠT |
| Gắp bóng trạm chờ (L=187,4, −30°) | 1,46 | 1,69 | 1,83 | ĐẠT |
| Thả bóng cam FIRE (L=337,5, −26,5°) | 2,57 | 2,98 | 3,22 | ĐẠT |
| R1 (L=339,7, −26,3°) | 2,59 | 3,00 | 3,25 | ĐẠT |
| R2 (L=304,8, −15°) | 2,52 | 2,92 | 3,16 | ĐẠT |
| R3 (L=341,4, −8,6°) | 2,87 | 3,32 | 3,60 | ĐẠT |
| Cắm cờ (L=416, +10,3°) | 3,43 | 3,98 | **4,30** | ⚠️ **VƯỢT khi cờ 80 g** |
| Khóa góc dương (L=418, +11°) | 3,44 | 3,99 | **4,31** | ⚠️ **VƯỢT khi cờ 80 g** |

*(Tất cả các hàng tính trực tiếp bằng `computeLiveR01` Lệnh 06 — ngân sách worst-case tay
0,70 kg, CoG 45% L, tỉ số 4:1; tuyệt đối vẫn chờ V-9 đo stall thật và V-C8 cân tay thật.)*

**Trường hợp xấu nhất theo thẩm định môi trường (§4.4 Lệnh 02, tính lại Lệnh 06):** tay nằm ngang
duỗi hết L=460 mm → servo sau giảm tốc 4:1 = **3,50 kg·cm** (biên 1,07× so với giới hạn 3,76);
mang cờ 50 g → **4,06 kg·cm**; mang cờ 80 g → **4,39 kg·cm > 3,76 nếu stall thật = 9,4**
(chỉ đạt nếu stall thật ≥ 11,0 kg·cm → biên ~1,00×; tính bằng `computeLiveR01` Lệnh 06).
**Hệ quả bắt buộc:** đo stall MG996R thật (V-9) + cân tay thật (V-C8) trước khi chốt giảm
tốc. Quy tắc quyết (Lệnh 05, giữ nguyên Lệnh 06): giữ 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87`
(stall kg·cm, m_tay kg) — với tay 456 g khai: stall ≥ **7,76 kg·cm** (đính chính: 8,05
trong nghiên cứu là sai số học, tương ứng tay ~480 g — lấy công thức làm chuẩn). Nếu không
đạt thì S2 bắt buộc giảm tốc 5:1 (→ 3,44 kg·cm với cờ 80 g). Phương án khác:
tay + kẹp ≤0,60 kg (thay vì ≤0,70 kg). Cân tay + kẹp thật (V-C8) rồi tính lại với khối lượng
thật — khối lượng tay + kẹp trong code (456 g) chỉ là dự toán từ thể tích, chưa cân.

## 5. Bảng cổng — 4 TT + 5 servo, S5 dự phòng (§C.4, RE02)

| Cổng | Cơ cấu | Phần cứng | Vai trò | Trạng thái |
|---|---|---|---|---|
| M1 / M2 | Bánh lái trái / phải | 2× TT 1:48, bánh Ø65 | Lái vi sai (phanh êm ≥0,3 s, ≤2 m/s² khi tay duỗi) | Đang dùng |
| M3 | Con lăn hút gầm | 1× TT 1:48, lõi Ø34 bọc cao su = Ø44 | Cuốn bóng qua khe 46 mm; tự ngắt + báo còi khi kẹt >3 s | Đang dùng |
| M4 | Băng tải Racetrack | 1× TT 1:48 + 4 puli Ø20 | Băng 35 mm/s đưa bóng tới trạm chờ (~12,6 s/vòng, R=25 đã chốt) | Đang dùng |
| S1 | Duỗi / thụt tay 3 đoạn | MG996R 180° + pinion r=14 + cáp 2:1 | Thò/thụt 185→460 mm (khóa cứng L-theo-góc: ≤418 @+11°, ≤268,5 @−35°) | Đang dùng |
| S2 | Nghiêng tay (4:1 THẬT) | MG996R 180° + Z12→Z48 (m=1,25) | Góc vận hành −31°…+15° (cơ khí −35°); kiểm stall thật V-9 (dự phòng 5:1 nếu cần) | Đang dùng |
| S3 | Kẹp Phương án D (1 hàm động cong + 1 hàm cố định V-block) | SG90 180° (ngón Lf=23 mm, rộng phủ bì 49 mm) | Gắp Ø40 & cờ Ø10 (~12 N); khóa nhả cờ chỉ mở khi L≥415 & +11°±3°; kẹp phải đóng khi ở trong khe trạm 50 mm | Đang dùng |
| S4 | Cổng trượt đứng + cam nâng | SG90 180° + cam Ø45 lệch tâm 22,5 mm | Tấm PETG 44×28×3 trượt lên 45 mm (đóng Z 60..88, mở Z 105..133); trục cam TRÁI (140,66,121) né puli đồng bộ; audit 4 vòng: 0 va chạm cổng mới ở tư thế vận hành; còn chờ bench V-C4 (T2: tay đòn follower cam→tấm + độ cứng 2 trụ ray công-xôn 62 mm + gá kẹp thân servo S4) | Đang dùng — **Lệnh 06: tay xoay ĐÃ BỎ** (2 vấn đề Lệnh 05 — thanh chéo hở 0,17 mm, tay cổng quét sàn khi mở — đã xử lý bằng thiết kế cổng trượt mới) |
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
của nó; đã sửa theo §4.3 Lệnh 02). Số đo trong bảng §1 là số đo mesh 3D thật (Lệnh 06);
sau khi lắp robot thật phải đo lại bounding box thật ở từng tư thế (kể cả ngón kẹp, cờ, bánh xe)
và cập nhật bảng này.
