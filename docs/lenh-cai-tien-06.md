# LỆNH CẢI TIẾN 06 — BOT 3 / MẪU C: BỎ TAY XOAY S4 LÀM CỔNG TRƯỢT + DỜI S3/MÁ V CỜ + ĐƯỜNG THẢ THU L TRƯỚC + FIRE MỚI + ĐỆM 15 MM + SỬA CÔNG THỨC R01

- **Bot:** Bot 3 — Mẫu C (hút gầm + băng đường đua + tay thò thụt 3 đoạn), repo `ltliem89/fanroc-bot3`, app "Untitled" (metadata ghi Mẫu C), tài khoản `phuthienle722@gmail.com`.
- **Ngày lệnh:** 02/12/2026. **Người ra lệnh:** ông chủ (Lê).
- **Đội thực hiện:** nhóm agent Bot 3 (xây dựng + hồ sơ chế tạo + kiểm chứng độc lập). **KHÔNG push git** — ông chủ tự up lại từng con lên git sau khi đội giao bản xong.
- **KHÔNG cắt laser / in 3D hàng loạt** cho tới khi V-29 + bench V-C4 (cổng mới + đệm + má V cờ) đạt — chỉ làm 1 bộ thử sau khi cổng qua (xem §6).
- **Căn cứ:** `research_notes/fanroc-robot-design/vong2-bot3/nghien-cuu-lenh06.md` (429 dòng, §0–§9 + 2 phụ lục — TOÀN BỘ, mọi số trong lệnh này lấy từ đây, không bịa số; chỗ nào chưa đo ghi rõ **"chưa đo — phải đo thật"**) + script `vong2-bot3/sat_lenh06_bot3.py` (487 dòng, đã chạy lại — mọi số chốt dưới đây đều khớp output script) + `vong2-bot3/kiem-chung-doc-lap-lenh05.md` (baseline) + `docs/lenh-cai-tien-05.md` (mẫu cấu trúc lệnh) + brief `concepts_3_mau.md` §C + luật V4 (`~/workspace/downloads/fanroc/fanroc_text.txt`).
- **Kết quả Lệnh 05 (đã kiểm chứng độc lập): CHƯA ĐẠT — 12 P0 / 36 P1 / 26 P2. Điểm thật 0đ/95đ** (thu bị chặn N-P0-09 + cờ bị chặn N-P0-08 + thả bị chặn N-P0-10/N-P0-11 — ba mặt chặn độc lập, sửa một mặt không mở được điểm mặt khác). **Trần sau Lệnh 06 (nếu sửa hết P0 theo lệnh này): 95đ/215đ** (cờ 20 + cam 25 + R1 5 + R2 10 + R3 15 + thưởng đủ 3 rãnh 20 = 95đ robot; trận 215đ). Chi tiết §3.

## 0. DANH TÍNH — 5 DẤU (ĐÃ KIỂM TRƯỚC KHI VIẾT LỆNH — PASS 5/5)

| # | Dấu | Kết quả kiểm tra trực tiếp trên code local `~/workspace/fanroc-bot3` |
|---|---|---|
| 1 | Title App | `index.html:6` — "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt" ✓ |
| 2 | `SPEC_C` / `MODEL_C_MODULES` | Có; `MODEL_C_MODULES` 14 module (C01–C14) tại `src/data/thingbotSpecs.ts:663` ✓ |
| 3 | Cơ chế hút gầm + racetrack + tay 3 đoạn | Có (C03 con lăn hút gầm Ø44, C05 băng racetrack, C09/C10/C11 tay 3 đoạn) ✓ |
| 4 | Mã C01–C14, `SUB_PARTS_56` = 56 mục | `SUB_PARTS_56` = 56 mục (C01-1 … C14-…) tại `src/data/thingbotSpecs.ts:1015` ✓ |
| 5 | Repo | `ltliem89/fanroc-bot3` (thư mục local `~/workspace/fanroc-bot3`; không có `.git` local nên không đối chiếu được remote — tên repo lấy theo hồ sơ Lệnh 05 đã kiểm chứng; nếu thấy tên không khớp thì DỪNG LẠI, báo Mi na trước) ✓ |

## 1. QUYẾT ĐỊNH ĐÃ CHỐT (không ai được tự đổi)

### 1.1. Cổng S4 — BỎ tay xoay, làm CỔNG TRƯỢT ĐỨNG + cam nâng (N-P0-09)

1. **Nguyên nhân gốc (đã chứng minh):** pivot S4 ở spec **(X=204, Y=85, Z=88)**, bên PHẢI vách phải làn 2 (X 192,5..196). Tay xoay bắt buộc phải đi qua thể tích vách để từ vị trí đóng tới bất kỳ vị trí mở nào — lỗi bố trí, không phải lỗi góc mở hay độ dài tay. Tay xoay **mọi chiều đều LOẠI**: xoay xuống xuyên sàn từ 0,76 rad (6,83 mm @0,95) + xuyên vách từ 0,60 rad (10,31 mm @0,95) + đai làn 2 (4,15 mm); xoay lên thì bóng qua được (~30° cho +0,93 mm) nhưng tay vẫn xuyên vách ở mọi góc mở thực tế (mép dưới tay tại X=194,25 chỉ lên tới Z=90,2 @30° / 92,3 @40° / 98,9 @60° / 106,0 @70° — vẫn trong vách Z 60..108; chỉ thoát ở φ≈72° — không thực tế). Dời pivot sang trái (X≈148) cũng LOẠI (cần ~69° mới hở +0,4 mm, gốc tay cạ vách giữa). Xẻ rãnh vách/sàn/đai cũng LOẠI (cắt đai làn 2 đang chạy là phá băng tải).
2. **Cổng trượt đứng + cam lệch tâm — CHỐT:**
   - **Tấm trượt** (thay tay cổng 44×6×4): PETG **44 rộng (X 148..192) × 40 cao × 3 dày (Y 83,5..86,5)**. Khi đóng: Z 60..100 (chặn kín làn — bóng tâm Z=80, đỉnh 100, không lọt). Khi mở: nâng **45 mm** → Z 105..145; đáy tấm Z=105, hở đỉnh bóng (Z=100) **+5,0 mm**. Nâng 42 mm chỉ cho +2,0 mm — mỏng, KHÔNG chọn. Tấm hở vách giữa (X≤148,5) và vách phải (X≥192,5) mỗi bên 0,5 mm — khe ray; bóng Ø40 (X 150..190 khi tâm X=170) không lọt qua khe 0,5 mm.
   - **Khung ray (mới — 3 chi tiết PETG 5 mm):** 2 trụ đứng tại X=147 và X=193 (ngoài mép tấm 1 mm), từ Z=60 lên Z=145; 1 thanh ngang trên nối 2 trụ tại Z=142..147. Khung bắt vít/dán vào mặt ngoài 2 vách làn. Trụ có rãnh 3,2 mm (rộng hơn tấm 0,2 mm) cho mép tấm trượt trong. Trụ tại X=147/193 ngoài làn bóng (bóng X 150..190); thanh ngang Z=142..147 trên cao, không chạm nắp mica (Y≥165) hay cầu C07 (Y≥216).
   - **Dẫn động — cam lệch tâm (S4 SG90 giữ nguyên, không thêm cổng):** cam đĩa tròn **Ø45, lỗ trục lệch tâm 22,5 mm**, gắn trực tiếp lên trục S4. S4 quay **180°** → cam nâng tấm 45 mm (nâng = 2 × lệch tâm). Tốc độ: 180° × 0,12 s/60° = **0,36 s** mở. S4 dời từ (210, 75, 92) lên **(X≈200, Y=85, Z≈121)** — trục S4 dọc X, cam ở mặt phẳng Y=85, tì lên mép trên tấm (Z=100 khi đóng). Vỏ servo (22,5×12,2×22,8) tại X 198..220, Y 79..91, Z 110..132 — vùng này trống (gá S4 cũ ở Y 57..63 được tháo bỏ). Tấm tự hạ bằng trọng lực khi cam quay về (thêm lò xo nhẹ nếu bench thấy tấm kẹt trong ray). **Chốt an toàn:** bóng đẩy ngang vào tấm (lực băng ~8 N) được ray chịu, không truyền tới servo — cổng đóng là khóa cơ khí, không phụ thuộc mô-men giữ của servo.
   - **Trình tự vận hành mới:** tay gắp xong bóng ở trạm, nâng lên khỏi trạm → S4 quay 180° (0,36 s) → tấm nâng 45 mm → băng chạy, bóng tiếp theo từ Y≈105 vào trạm (Y=60), mất ~1,3 s ở 35 mm/s → S4 quay về 0° → tấm hạ, chặn bóng sau → tay quay lại gắp. Tổng thêm ~0,4 s/bóng — timeline 180 s vẫn đủ (đệm 40 s).
3. **Dự phòng — thanh răng + pinion (CHỈ khi cam không qua kiểm chứng bench):** thanh răng module 1,0 dài 45 mm gắn mép phải tấm + pinion **30 răng module 1,0 (Ø30, r=15)** trên trục S4; S4 quay **172°** cho đủ 45 mm (160° chỉ cho 41,9 mm — thiếu 3 mm). Nhược điểm: cần trục nối dài từ servo (X≈200) tới pinion (X≈192) + ổ đỡ — nhiều chi tiết hơn cam. **Không quay lại tay xoay trong bất kỳ trường hợp nào.**
4. **Bench cổng (gate V-C4 mở rộng, §5):** T1 trượt tay 20 lần (trượt nhẹ, không kẹt, tấm không lắc ngang >1 mm); T2 cam nâng 20 lần (hành trình 45 ±1 mm; đáy tấm khi mở Z=105 ±1 mm, hở bóng ≥4 mm; cam không trượt khỏi mép tấm); T3 bóng qua cổng mở 20/20 (0 kẹt, 0 bóng leo lên tấm; tấm đóng đẩy 10 lần, 0 lần lọt); T4 bóng đẩy cổng đóng 10 lần, lực ~8 N (tấm không nhích lên >0,5 mm; ray không nứt; servo không quay theo); T5 kẹp vs tấm ở pickup (SAT mesh + đo thật, mọi chi tiết kẹp hở tấm ≥1,5 mm — xem §2.1 mục 7).

### 1.2. Cột cờ vs S3 — dời S3 +15 mm theo +X + dời 4 má V cờ −4,09 mm theo z (N-P0-08)

1. **Nguyên nhân gốc:** trục cờ THẬT (đo mesh c13): cột Ø9,8 (r=4,9), dài 140 mm, đầu gripper-local (0, 54,11, −21,83), đáy (0, −83,63, +3,20), nghiêng −10,3° so với tay. Thân servo S3 tâm gripper-local (0, 40, −12), hộp x −6..+6, y 29..51, z −23..−1. Trục cờ tại y=29 → z=−17,27; y=40 → z=−19,27; y=51 → z=−21,26 — cả ba đều trong z thân servo, x=0 trong x −6..+6 → cột xuyên thân servo 22,41 mm. **Không sửa được bằng chỉnh má V hay nghiêng cột** — cột bắt buộc đi qua điểm (0, 40, −19,3).
2. **Dời S3 theo +X 15 mm — CHỐT:** servo tâm x=0 → **x=+15** (thân x 9..21). Cột x=0 r=4,9 → **hở 9−4,9 = +4,1 mm** (yêu cầu ≥1,5; dời tối thiểu 12,4 mm). gearTop (r=5, tâm x=15) hở +5,1 mm. Servo vs bóng: góc gần nhất (9,29,−12) cách tâm bóng 30,36 mm → **hở +10,36 mm** (tốt hơn trước dời +9,61). Các phương án khác đều LOẠI: dời +Z (lưng servo chui vào lỗ ống — đụng thành trên ống); dời −Z 25 mm (thoát cột nhưng R01 cờ tăng ~25 mm → ~520 > 500 FAIL); đổi hướng cột (cột nghiêng → kẹt miệng lỗ Ø45); dời −X 15 mm chỉ là DỰ PHÒNG (tay đòn dài 34 mm phải vắt qua đỉnh kẹp, gần trục cờ).
3. **Việc làm:**
   - Dời cụm S3 (servo + 2 tấm giá s3PlateL/R + tấm sau) **+15 mm theo gripper-local X** (tâm servo (0,40,−12) → (15,40,−12)); giá bắt vít vào thành ống đoạn 3 phải dời theo (mép vít ≥3 mm — kiểm lại sau dời).
   - Thiết kế lại tay đòn S3 → đuôi ngón: ngắn, từ (15,51,−12) tới (19,17,15), đi ngoài hình cầu, hở bóng ≥15 mm (tính lại ~36,8 mm tới tâm bóng, hở +16,8 mm).
   - **Dời 4 má V cờ (2 má hàm cố định + 2 má hàm động) −4,09 mm theo gripper-local z** (về tâm z=−16,09 tại y=22,5 — trục cờ thật tại cao độ má V), giữ nguyên x và góc 45°. Sau sửa: 2 mặt rãnh cách trục thật đều ~4,50 mm (đúng thiết kế), cột nằm giữa rãnh, không xuyên mặt nào. R01 không đổi (cột cờ không dời — chỉ má V dời theo cột).
   - SAT lại toàn bộ: cột vs servo (≥1,5 mm), cột vs má V (đối xứng 4,50/4,50), servo vs bóng (≥1,5 mm — hiện +10,36), tay đòn vs bóng/cột (≥1,5 mm).
   - Xuất lại STL c12-1 (thiết kế mới) — **KHÔNG in file cũ** (file cũ vẫn là má cũ Lệnh 03).
4. **C12 Phương án D KHÔNG đụng lại** (0 mm xuyên cứng đã xác minh ở Lệnh 05) — chỉ dời nguyên cụm S3 + má V cờ (§1.2) và đệm cổ tay (§1.5), không đổi hình dạng ngón.

### 1.3. Đường thả — THU L TRƯỚC, rồi mới nghiêng lên 0°, rồi duỗi tới đích (N-P0-10)

1. **Nguyên nhân gốc:** sim `damp` (`CadViewport.tsx:973-974`) nội suy THẲNG trong không gian (L, tilt) từ pickup tới R1/R2/R3/FIRE — không có waypoint. Đường thẳng xuyên stFront (hộp đặc X 146..196, Y 36,8..40,3, Z 60..92), dầm giữa (X 150..190, Y 4..24, Z 72..77), con lăn hút Ø44 tâm (Y=15, Z=46). Quét đường thẳng (clearance): pickup→R1 bóng min −28,61 mm; →R2 −21,50 mm; →R3 −21,30 mm; →FIRE cũ −21,70 mm. Ống tay cũng xuyên (R1: ống min −2,50 mm).
2. **⚠️ CẢNH BÁO — đề xuất cũ "nghiêng lên trước rồi mới thu L" (N-P1-28 của hội đồng Lệnh 05) là SAI — KHÔNG làm theo.** Tính lại bằng SAT: nghiêng lên ở L=204,6 giữ nguyên cho bóng xuyên góc trên-sau stFront **−10,37 mm** (cung quay bán kính 218,0 mm đi sát góc tường, cách pivot 227,7 mm → cung cách góc chỉ 9,7 mm < R bóng 20 mm). Thu L đồng thời cũng không cứu được (tốt nhất −7,01 mm khi thu về 185 trong lúc nghiêng — vẫn xuyên). **Quy tắc hình học:** khi bóng ở gần tường, bán kính cung quay của bóng phải ≤ (khoảng cách pivot→góc tường − 21,5 mm) thì mới qua được góc tường. Với góc stFront: bán kính ≤ 227,7−21,5 = **206,2 mm** ↔ **L ≤ 192,7 mm**. Nghĩa là **phải thu L về ≤192 mm trước khi nghiêng lên** — nghiêng ở L dài là sai về mặt hình học.
3. **Pickup mới: (L=202,4, θ=−30°) — dời từ (204,6, −30°)** vì pickup cũ tự nó đã chạm stFront −0,38 mm (bóng tâm Y=59,9, mép trước Y=39,9 vs mặt sau tấm Y=40,3). Dời L −2,2 mm đưa bóng tâm về Y=61,8, mép trước 41,8, **hở stFront +1,5 mm**. V kẹp rãnh V 90° tự căn bóng (độ lệch 1,8 mm nằm trong tầm bắt của rãnh V — kiểm chứng ở bench V-C4: gắp 10/10 từ vị trí lệch 2 mm). **Lưu ý:** 202,4 là L TRƯỚC đệm; sau đệm 15 mm (§1.5) pickup là **L=187,4** — xem bảng §1.5.
4. **Chuỗi waypoint — áp dụng cho MỌI lần thả (R1/R2/R3/FIRE):**
   - **W0 pickup (202,4, −30°)** — gắp xong. (Sau đệm: L=187,4.)
   - **W1 thu L (185, −30°)** — thu tay về cất ở góc giữ nguyên. Min clearance chặng này **+1,52 mm** (tại W0; dọc chặng chỉ tăng).
   - **W2 cất (185, 0°)** — nghiêng lên 0° ở L=185. Min clearance stFront **+9,09 mm**.
   - **W3 đích** — duỗi + nghiêng đồng thời tới R1/R2/R3/FIRE mới (nội suy thẳng từ W2, không cần waypoint giữa — đã quét sạch).
   - **Kết quả quét toàn đường (clearance bóng / ống):** pickup→cất→R1 (339,7, −26,3°): bóng **+1,52 mm**, ống **+3,88 mm** — ĐẠT; →R2 (304,8, −15°): bóng **+1,52 mm**, ống **+26,50 mm** — ĐẠT; →R3 (341,4, −8,6°): bóng **+1,52 mm**, ống **+26,50 mm** — ĐẠT; →FIRE mới (337,5, −26,5°): bóng **+1,52 mm**, ống **+2,97 mm** — ĐẠT. (Đối chiếu nghiêng-trước → R1/R2/R3: bóng −8,16 mm — FAIL.)
   - **Lưu ý biên mỏng:** bóng min +1,52 mm trên mọi đường đều là điểm W0 (pickup mới) — đường đi sau W0 thực tế dư biên lớn (+9 mm trở lên). +1,52 mm đã đủ tiêu chí ≥1,5 mm nhưng mỏng — đội phải đo thật kiểm chứng ở V-C4, không giấu biên mỏng. (Nếu muốn biên dày hơn, dời trạm chờ lùi 2 mm thay vì dời L pickup — nhưng đó là đổi kết cấu trạm C06, để hội đồng quyết ở Lệnh 06; không tự đổi.)
   - **Tư thế transit có bóng (N-P1-27):** cất có bóng (185, 0°) sau đệm 15 mm: bóng tâm (23,0, 185,0), hở mặt trước ống **+7,0 mm**, hở mặt trước cổ hạ đặc **+2,0 mm** — không còn BALL×c09/c10 (−1,97/−0,76 mm cũ). **Tư thế cất (185, 0°) dùng luôn làm transit — không cần tư thế transit riêng.** (Điều kiện: đệm 15 mm phải làm trước — xem §1.5.)
   - **Đường về (R1/R2/R3 → pickup → cất, không bóng):** đối xứng đường đi — cùng waypoint ngược lại (từ đích về W2, nghiêng về 0° ở L=185, rồi duỗi về pickup). Tay không bóng nhẹ hơn nhưng hình học ống giống hệt — quét SAT lại ở Lệnh 06, không giả định đối xứng.
5. **Giới hạn con lăn — tư thế (283, −31°) (N-P1-19) KHÔNG tới được — loại khỏi envelope vận hành:**
   - Bóng tại (283, −31°) ở (−17,8, 28,9) (d=27), cách trục con lăn (15, 46) chỉ 37,0 mm → xuyên con lăn −5,0 mm (cần ≥43,5 mm = 20+22+1,5). Đổi giới hạn −35°→−31° không đóng được vì lỗi không nằm ở góc cực trị mà ở đường đi của bóng cắt qua trục con lăn.
   - Quy tắc đúng: khoảng cách từ trục con lăn tới đường đi của bóng = |−220·sinθ − 164·cosθ| ≥ 43,5 mm ↔ **θ ≥ −27,3°**. Nghĩa là: **khi đang kẹp bóng và L > 200 mm, chỉ được duỗi/nghiêng ở θ ≥ −27°**. Góc −31° chỉ cho phép ở **L ≤ 200 mm** (vùng pickup) hoặc tay không. Tư thế (283, −31°) nằm trong vùng cấm → **loại khỏi envelope vận hành** (không phải tư thế đích, không đi qua, không dừng ở đó).
   - Các tư thế vận hành đều thỏa: pickup (187,4, −30°) hở con lăn +16,5 mm; R1 (339,7, −26,3°) +57,9 mm; R2 +66,4 mm; R3 +121,8 mm; FIRE (337,5, −26,5°) +55,3 mm.
   - **`armTiltMinDeg` = −31° giữ nguyên làm giới hạn CƠ KHÍ** (servo S2), nhưng **liên động phần mềm phải thêm ràng buộc con lăn: cấm (L > 200 mm VÀ θ < −27° VÀ đang kẹp bóng)**. Cài ràng buộc này vào `clampSafeArmLength` (hoặc hàm kiểm riêng, kiểm tra mọi tick sim — không chỉ ở điểm cuối), rồi SAT lại toàn bộ đường đi.
   - R1 mới (339,7, −26,3°) còn biên 0,7° tới giới hạn −27° — mỏng nhưng đủ (góc R1 do lùi xe 55 mm quyết định, không đổi được; nếu đo thật cho thấy tay võng làm góc thực lệch >0,5° thì lùi xe thêm 5 mm để góc R1 về −25,5°).
6. **Sim phải có waypoint:** `damp` hiện nội suy đồng thời L+tilt, không có waypoint — đổi thành **máy trạng thái waypoint** (W0→W1→W2→W3, mỗi chặng nội suy riêng, kiểm tra va chạm mỗi 10 mm — không nội suy thẳng (L,tilt) nữa). Xem §2.4.

### 1.4. FIRE mới (N-P0-11, 25đ)

1. **Nguyên nhân gốc:** FIRE cũ (L=225, θ=−28°) đặt bóng tâm ở (Y=37,5, Z=76,7) — ngay trong thể tích tấm stFront (Y 36,8..40,3, Z 60..92): bóng xuyên tấm −20,00 mm. FIRE cũ đặt bóng ở vùng tường — bóng cam phải ra TRƯỚC mũi xe (Y < 36,8) và ở độ cao Z thấp (đáy bóng Z=5, trên sàn) để lăn ra sân, nhưng tay ở L=225/−28° không với tới được vùng đó mà không đâm vào tường.
2. **Tư thế FIRE mới — CHỐT: bóng (Y=−80, Z=25), tư thế (L=337,5, −26,5°)** (d=27, sau đệm §1.5). Bóng **+11,69 mm**, ống **+2,97 mm** trên cả đường từ cất lẫn đường nâng-trước đầy đủ (bóng +1,52 mm ở điểm W0). R01 worst: mép trước bóng Y=−100 → **374 mm** (< 500, biên 126 mm). Lmax mới ở −26,5° ≈ **348,7 mm** — tư thế FIRE (337,5) còn biên **11,2 mm** tới liên động (mỏng — đo thật góc võng tay ở V-C4). Bóng lăn ra sân: từ (Y=−80, Z=25) bóng lăn về phía trước xe (Y giảm) trên sàn phẳng — không còn chướng ngại trước mũi xe. Không cần bắn (không có súng — đã bỏ theo brief).
3. **Các vị trí khác đều LOẠI vì ỐNG cạ dầm giữa (không phải chỉ do bóng):** (Y=−40) → tư thế (303,5, −29,6°), bóng −1,44 mm, ống **−2,50 mm**; (Y=−60) → (320,3, −28,0°), bóng +12,04 mm nhưng ống **−2,44 mm** (mép dưới ống Đoạn 3 chìm vào dầm giữa Z 72..77; dầm chỉ cao 10 mm nên không thể khoét rãnh sâu hơn). (Y=−20)/(Y=−30) cũng LOẠI (θ=−31,4°/−30,5° vượt giới hạn cơ khí −31°; bóng + ống đều xuyên). Chỉ (Y=−80) mới sạch cả bóng lẫn ống. Ranh giới nằm giữa Yt=−60 và Yt=−80 (ống min đổi dấu ở Yt≈−70); chọn −80 để có biên 2,97 mm thay vì biên ~0.
4. **Góc −26,5° nằm trong giới hạn con lăn (§1.3 mục 5: cần θ ≥ −27,3° khi L>200) với biên 0,8° — mỏng;** đo thật góc thực (độ võng tay) ở V-C4, nếu lệch >0,5° thì dời bóng mục tiêu ra −85 (θ=−26,0°, L≈342).
5. **Cập nhật brief §C.3:** tầm FIRE cũ (L 185–250, −20°…−35°) **không còn đúng** — thay bằng **(L 300–340, −26°…−30°)**. Lý do: bóng cam phải ra trước tường (Y ≤ −60), buộc L ≥ 320 và θ ≈ −26°…−28°; L<300 không bao giờ đưa bóng ra trước tường ở góc cho phép. **Ghi chú trong Lệnh 06:** sửa brief §C.3 (bản master + bản copy trong repo `docs/concepts_3_mau.md`) — không sửa lén, ghi rõ "đổi theo nghiên cứu Lệnh 06, đo lại bằng SAT".

### 1.5. Đệm cổ ống 15 mm (N-P0-07) — d=27

1. **Xác nhận: miệng ống RỖNG nhưng cổ hạ ĐẶC — vẫn là P0, không hạ xuống P1.** Ống Đoạn 3 (C11-1): profile đùn rỗng, ngoài 32×26, lỗ trong 27,6×21,6 — miệng ống rỗng thật. Nhưng **cổ hạ C11-2** (`geometryBuilders.ts:1488-1491`) là hộp **ĐẶC 30×38×4,5 mm** ở local z −180,5..−185 → arm-local z **−(L+0,5)..−(L+5,0)**, trải y −30..+8, X 155..185. Cổ hạ đặc nằm NGAY TRƯỚC mặt miệng ống (chỉ 0,5 mm) — bóng không thể "chui vào miệng rỗng" vì cổ hạ đặc chặn trước. Tâm bóng hiện tại (d=12): z=−(L+12) → cách mặt trước cổ hạ (z=−(L+5)) chỉ 7 mm → bóng (R=20) chìm vào cổ hạ 13,00 mm (hội đồng đo −8,00 mm theo độ sâu cạnh — cùng kết luận: xuyên).
2. **Đệm 10 mm KHÔNG ĐỦ — cần đệm 15 mm.** Công thức: clearance vs cổ hạ = (d − 5) − 20 → cần d ≥ 26,5 mm để có +1,5 mm biên. Đệm 10 mm (d=22) vẫn chìm **−3,00 mm** vào cổ hạ đặc (đề xuất cũ của hội đồng chỉ tính tới mặt ống z=−L mà quên cổ hạ đặc lồi ra 5 mm trước mặt ống). **Đệm 15 mm (d=27)** cho hở cổ hạ **+2,0 mm** và hở mặt ống **+7,0 mm**. Phương án xẻ cổ hạ thành 2 tấm bên: BÁC (bóng chìm vào cổ hạ theo "mũ" rộng ~37 mm — rộng hơn cả ống 32 mm; 2 tấm bên không đỡ được cổ hạ, bóng vẫn chìm vào khoảng giữa).
3. **Cách làm đệm 15 mm:**
   - **Tấm đệm (mới — C11-3):** tấm PETG **32×26×15 mm** (khớp tiết diện ống Đoạn 3), bắt giữa mặt ống (z=−L) và đế kẹp C12 (z=−(L+15)). 4 vít M3 qua tấm đệm vào thành ống + đế kẹp. Tấm đệm có lỗ rỗng giữa 20×14 mm (cho dây cáp S3/S4 đi qua — cáp hiện chạy trong ống rỗng, không được bịt kín).
   - **Dời cụm kẹp nguyên khối +15 mm theo trục tay** (toàn bộ C12: ngón, má V, S3, giá S3, tay đòn). Không đổi bất cứ kích thước nội bộ nào của kẹp (Option D giữ nguyên).
   - **Hệ quả lên R01 (phải sửa đồng bộ):** mọi hằng số z của kẹp trong công thức R01 tăng 15 mm (má V cờ −(L+38), má V kẹp −(L+38,14), hàm kẹp −(L+43), servo S3 −(L+38)); hằng số bóng trong công thức giới hạn sàn 12→27 (§2.2). R01 cất tăng ~15 mm (mesh 258,9 → ~274 — vẫn < 300, phải đo lại mesh sau sửa).
   - **Hệ quả lên khối lượng:** tấm đệm PETG 32×26×15 rỗng ~8 g + 4 vít ~4 g → tay nặng thêm ~12 g ở đầu xa — tải S2 tăng ~0,06 kg·cm (không đáng kể so với ngưỡng 7,76 kg·cm; vẫn phải cân lại ở V-C8).
   - **Ghi đệm = 15 mm vào hằng số duy nhất `GRIPPER_OFFSET_MM = 27` trong code** — không hard-code số 15 rải rác.
4. **BẢNG L MỚI sau đệm 15 mm (d=27) — dùng cho toàn bộ code/sim/timeline/brief:**

   | Tư thế | L cũ (d=12) | **L mới (d=27)** | θ | Ghi chú |
   |---|---|---|---|---|
   | Pickup | 204,6 | **187,4** | −30° | §1.3: pickup mới (202,4) là L TRƯỚC đệm; sau đệm L=202,4−15=**187,4**. Bóng tâm (Y=61,8, Z=81,1), hở stFront +1,5 mm |
   | R1 | 354,7 | **339,7** | −26,3° | Lùi xe 55 mm giữ nguyên |
   | R2 | 319,8 | **304,8** | −15° | |
   | R3 | 356,4 | **341,4** | −8,6° | |
   | Cờ (cắm) | 431 | **416** | +10,3° | R01 cờ không đổi (điểm kẹp dịch theo tay; đế cờ vẫn tới lỗ) — phải đo lại mesh |
   | Khóa (lock) | 433 | **418** | +11° | R01 khóa không đổi về nguyên tắc — đo lại mesh |
   | FIRE mới | — | **337,5** | −26,5° | §1.4 |
   | Cất (transit, có bóng) | 185 | **185** | 0° | L cất là độ dài tay (không gắn bóng) — không đổi; bóng hở cổ hạ +2,0 mm (§1.3 mục 4) |

   **Cảnh báo coupling:** L mới chỉ đúng khi đệm 15 mm đã lắp. Nếu đội Lệnh 06 đổi đệm (vd 14 mm), toàn bộ bảng trên phải tính lại (L mới = L cũ − đệm + 12).

### 1.6. Công thức R01 — dùng góc servo TRÊN (y=+26) khi θ<0, góc DƯỚI (+4) khi θ≥0 (N-P1-21)

1. **Nguyên nhân gốc:** thân servo S3: gripper-local y 29..51 → arm-local **y +4..+26**, mặt trước z=−(L+23). Code hiện tại dùng **góc DƯỚI (y=+4)** cho mọi θ. Nhưng khi θ<0 (tay nghiêng xuống), điểm vươn xa nhất theo Y là góc có y lớn nhất — tức **góc TRÊN (y=+26)**. Khi θ≥0 thì ngược lại, góc dưới (y=+4) vươn xa nhất.
2. **Sửa code:**
   - **`computeLiveR01`** (`thingbotSpecs.ts`): `servoCornerFrontYMm` — dùng **y=+26 khi θ<0, y=+4 khi θ≥0** (thay vì +4 cố định). Đồng thời cộng **15 mm vào mọi hằng số z của kẹp** (đệm §1.5) và đổi hằng số bóng 12→27.
   - **`getMaxSafeArmLengthMm`** (`r01LimitServo`): cùng sửa góc servo theo dấu θ + đệm 15 mm.
   - **Tính lại `L_MAX_INTERLOCK_TABLE` toàn bộ** theo công thức mới, ghi rõ trong comment: "góc servo trên khi θ<0".
   - **Lưu ý phụ:** `computeLiveR01` còn **đánh giá thấp độ dài R01 tới 7,5 mm ở nghiêng âm** (hiệu ứng 22×|sinθ| — chiều cao thân servo 22 mm xoay theo góc). Đội Lệnh 06 kiểm tra và cộng bù nếu đúng (đo mesh đối chiếu: R01 mesh vs live ở 3 góc âm).
3. **Lmax mới (đã xác thực — khớp hội đồng ở cả 3 số):**

   | θ | Lmax cũ (góc dưới) | **Lmax mới (góc đúng)** | Góc nào giới hạn? |
   |---|---|---|---|
   | −20° | 460,0 | **458,1** | Servo trên (y=+26) |
   | −15° | 453,1 | **447,3** (hội đồng 447,2 — lệch 0,1 do làm tròn) | Servo trên |
   | −10° | 444,4 | **440,5** | Servo trên |
   | −8,6° (R3) | — | 439,3 | Servo trên |
   | −5° | — | 437,4 | Má V cờ (không phải servo) |
   | −25° trở xuống | — | (giới hạn sàn chi phối, không phải servo) | Sàn |
   | ≥0° | — | (không đổi — góc dưới đúng) | Servo dưới |

   Góc servo trên chỉ chi phối ở **θ ∈ (−20,5°, −1°)**; ở θ ≤ −25° giới hạn sàn chi phối, ở −5° má V cờ chi phối (437,4).
4. **Vấn đề an toàn liên động (đã xác nhận bằng số):** tư thế (L=450, θ=−15°): công thức cũ cho worst R01 **496,9 mm → PASS** (cho phép). Công thức mới: **502,6 mm → FAIL**. **Liên động cũ có thể cho qua một tư thế vi phạm R01** — đây là lỗi an toàn liên động thật, không phải chỉ sai số ghi chép. Tư thế (L=447, θ=−15°): công thức mới cho **499,7 mm → PASS** (biên 0,3 mm — mỏng, nhưng đúng). Các tư thế vận hành đều nằm trong Lmax mới — và biên KHÔNG đổi sau đệm 15 mm (đệm làm cả L lẫn Lmax cùng dịch 15 mm): R1 (339,7, −26,3°) biên 11,5 mm; R2 (304,8, −15°) biên 127,5 mm; R3 (341,4, −8,6°) biên 82,9 mm; cờ (416, +10,3°) — góc dương, không đổi; FIRE (337,5, −26,5°) biên 11,2 mm (giới hạn sàn).

### 1.7. S2 — giữ 4:1 cho tới khi có stall thật + khối lượng tay thật (V-9 + V-C8)

1. **Giữ tỉ số S2 4:1 (Z48/Z12). Không tự chốt 5:1 khi chưa có V-9 + V-C8.**
2. **Quy tắc quyết (từ code, đã tính lại): giữ 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87`** (cờ 80 g; đơn vị kg·cm và kg). Với tay 456 g → **stall ≥ 7,76 kg·cm**. **Số 8,05 cũ là sai số học — lấy công thức làm chuẩn** (8,05 tương ứng tay ~480 g). Lưu ý `s2KeepFourToOne(7,76; 0,456)=false` do làm tròn float (0,4×7,76=3,104 < 3,1044) — biên.
3. Nếu stall < 7,76 (với tay 456 g) → **đổi 5:1** (phương án 5:1: Z50/Z10 module 1,25 giữ nguyên khoảng cách trục 37,5 mm nhưng bánh răng chủ 10 răng có nguy cơ undercut — phải kiểm tra độ bền răng; hoặc Z60/Z12 module 1,25 — khoảng cách trục 45 mm, vỏ hộp số dài thêm 7,5 mm — **ưu tiên nếu phải đổi**).
4. Lưu ý: ở tư thế cắm cờ (416, +10,3° sau đệm), mô-men S2 với tay 0,70 kg + cờ 80 g là 4,30 kg·cm > giới hạn làm việc 3,76 — **vượt nếu tay thật nặng tới ngân sách**. Với tay 456 g thì chỉ 3,10 ✓. Vì vậy V-C8 (cân tay thật) quan trọng ngang V-9. Đệm 15 mm thêm ~12 g ở đầu xa — cân lại ở V-C8.

## 2. VIỆC PHẢI SỬA Ở LỆNH 06 (từng mục — số chốt, tiêu chí đạt, gate đo)

### 2.1. Thiết kế lại cổng S4 thành cổng trượt đứng + cam (N-P0-09 — P0 nặng nhất, mở 55đ bóng + 20đ thưởng)

- **Nguyên nhân gốc + số chốt:** xem §1.1. Pivot (204, 85, 88); tay cũ 44×6×4; vách phải X 192,5..196, Y 85..210, Z 60..108; sàn Z 46..56; đai làn 2 X 149..191, Y 66..210, Z 57..60; bóng vào trạm tâm (170, 80), điểm tệ nhất dọc tuyến vào s≈282 (bóng tâm Y≈86,5) — đúng mặt phẳng Y của tay cổng; bóng cần cổng mở ~0,95 rad mới qua (clearance 0,00), ~1,00 rad mới có +1,29 mm.
- **Việc làm:**
  1. Tháo tay cổng xoay + gá S4 cũ (Y 57..63). Làm tấm trượt PETG 44×40×3 (X 148..192, Y 83,5..86,5; đóng Z 60..100, mở Z 105..145).
  2. Làm khung ray 3 chi tiết PETG 5 mm (2 trụ X=147/193, Z 60..145, rãnh 3,2 mm; 1 thanh ngang Z 142..147), bắt vít/dán vào mặt ngoài 2 vách làn.
  3. Làm cam lệch tâm Ø45 (lệch 22,5 mm), gắn trục S4; dời S4 lên (X≈200, Y=85, Z≈121), trục dọc X, cam ở mặt phẳng Y=85 tì mép trên tấm (Z=100 khi đóng). S4 quay 180° = 0,36 s mở.
  4. Cập nhật sim + lái theo trình tự §1.1 mục 2 (gắp xong → S4 mở 180° → băng chạy ~1,3 s → S4 về 0° → gắp tiếp). S4 chỉ mở khi trạm trống và bóng tới gần cửa (logic cũ giữ nguyên, chỉ đổi cơ cấu).
  5. **SAT lại bằng mesh** sau khi đổi cổng: quét toàn bộ đường mở cổng (mọi vị trí trượt, không chỉ 2 đầu mút) — tấm + khung ray vs vách/sàn/đai/nắp mica/cầu C07/kẹp ở pickup (E1, xem §2.5 mục N-P1-22).
- **Tiêu chí đạt:** bóng qua 20/20 (T3); tấm đóng khóa cứng (T4: đẩy 10 lần, 0 lọt, tấm không nhích >0,5 mm); không chạm vách/sàn/đai ở mọi vị trí trượt (SAT mesh 0 cặp); hành trình 45 ±1 mm (T2); trượt tay 20 lần không kẹt (T1).
- **Gate đo:** V-C4 (bench T1..T5, §5). **Dự phòng thanh răng–pinion chỉ khi cam thất bại ở bench** (§1.1 mục 3). **Không quay lại tay xoay.**

### 2.2. Dời S3 + má V cờ (N-P0-08 — P0 nặng nhất, mở 20đ cờ)

- **Việc làm:** theo §1.2 (dời cụm S3 +15 mm theo +X; tay đòn mới ngắn; dời 4 má V cờ −4,09 mm theo z về tâm z=−16,09; SAT lại toàn bộ; xuất lại STL c12-1 — KHÔNG in file cũ).
- **Tiêu chí đạt:** cột vs servo hở ≥1,5 mm (dự kiến +4,1 mm); má V cờ đối xứng 4,50/4,50 mm; servo vs bóng hở ≥1,5 mm (dự kiến +10,36 mm); tay đòn vs bóng/cột hở ≥1,5 mm; giữ cờ **5/5 lần** (bench V-C4: giữ cờ, không xoay/trượt).
- **Gate đo:** V-C4 (bench kẹp cờ sau sửa). **C12 Phương án D KHÔNG đụng lại** — chỉ dời nguyên cụm S3 + má V cờ và đệm cổ tay (§2.3), không đổi hình dạng ngón.

### 2.3. Đệm cổ ống 15 mm + bảng L mới (N-P0-07 — P0, đi kèm thu/thả)

- **Việc làm:** theo §1.5 (tấm đệm C11-3 PETG 32×26×15, lỗ rỗng giữa 20×14 cho cáp; 4 vít M3; dời cụm kẹp nguyên khối +15 mm theo trục tay; `GRIPPER_OFFSET_MM = 27` — hằng số duy nhất; mọi hằng số z của kẹp trong công thức R01 +15 mm; hằng số bóng 12→27; bảng L mới §1.5 mục 4 dùng cho toàn bộ code/sim/timeline/brief).
- **Tiêu chí đạt:** bóng hở cổ hạ ≥+1,5 mm ở mọi tư thế kẹp (dự kiến +2,0 mm; hở mặt ống +7,0 mm); gắp **10/10** sau đệm; R01 cất đo lại mesh ~274 mm (< 300).
- **Gate đo:** V-C4 (bench gắp 10/10 sau đệm — bóng không chạm cổ hạ ở mọi tư thế). **Đệm 10 mm KHÔNG ĐỦ (vẫn chìm −3,00 mm) — cấm dùng.** Phương án xẻ cổ hạ thành 2 tấm bên đã BÁC (§1.5 mục 2).
- **STL:** xuất lại c11-1 (thêm tấm đệm C11-3) + c12-1 (má V cờ mới §2.2) sau khi bench đạt — **KHÔNG in 2 file cũ**.

### 2.4. Đường thả waypoint + liên động con lăn + sim máy trạng thái (N-P0-10, N-P1-19, N-P1-27, N-P1-28)

- **Việc làm:**
  1. Đổi `POSE_PRESETS`: pickup (187,4, −30°), R1 (339,7, −26,3°), R2 (304,8, −15°), R3 (341,4, −8,6°), FIRE (337,5, −26,5°), cờ (416, +10,3°), khóa (418, +11°) — bảng §1.5 mục 4.
  2. Đổi sim `damp` thành **máy trạng thái waypoint** (W0→W1→W2→W3, §1.3 mục 4): mỗi chặng nội suy riêng, kiểm tra va chạm mỗi 10 mm — không nội suy thẳng (L,tilt) nữa. Áp dụng cho mọi lần thả (R1/R2/R3/FIRE) và đường về (waypoint ngược lại, quét SAT lại — không giả định đối xứng).
  3. Thêm liên động con lăn (§1.3 mục 5): cấm (L > 200 mm VÀ θ < −27° VÀ đang kẹp bóng) — kiểm tra mọi tick sim, không chỉ ở điểm cuối. `armTiltMinDeg` = −31° giữ nguyên làm giới hạn cơ khí. Tư thế (283, −31°) **loại khỏi envelope vận hành**.
  4. **⚠️ KHÔNG làm theo đề xuất cũ "nghiêng lên trước rồi mới thu L"** (§1.3 mục 2 — đã tính lại và SAI: bóng xuyên stFront −10,37 mm). Thứ tự đúng là **THU L TRƯỚC (về 185 ở −30°), rồi mới nghiêng lên**.
- **Tiêu chí đạt:** toàn đường pickup→cất→R1/R2/R3/FIRE: bóng ≥+1,5 mm, ống ≥+1,5 mm (SAT + bench chạy tay qua waypoint W0→W3 10 lần, 0 va chạm; đo thật khe hở stFront ở W0 ≥1,5 mm); tư thế cất có bóng (185, 0°) hở cổ hạ +2,0 mm (N-P1-27 đóng nhờ đệm).
- **Gate đo:** V-C4 (bench đường thả). Tư thế transit riêng KHÔNG cần — cất (185, 0°) dùng luôn làm transit.

### 2.5. Tư thế FIRE mới + cập nhật brief (N-P0-11, 25đ)

- **Việc làm:** theo §1.4 (bóng (Y=−80, Z=25), tư thế (337,5, −26,5°); `POSE_PRESETS.fire` mới; cập nhật brief §C.3 tầm FIRE thành (L 300–340, −26°…−30°) ở cả bản master và bản copy trong repo — ghi rõ "đổi theo nghiên cứu Lệnh 06, đo lại bằng SAT").
- **Tiêu chí đạt:** bóng đúng (Y=−80±5, Z=25) 10/10; bóng lăn ra sân 10/10; đường cất→FIRE: bóng +11,69 mm, ống +2,97 mm; R01 worst 374 mm (< 500).
- **Gate đo:** V-C4 (bench FIRE 10/10). **(Y=−40)/(Y=−60) đều LOẠI vì ỐNG cạ dầm (−2,50/−2,44 mm) — không làm theo.**

### 2.6. Sửa công thức R01 + bảng liên động (N-P1-21)

- **Việc làm:** theo §1.6 (`computeLiveR01` + `getMaxSafeArmLengthMm` dùng góc servo theo dấu θ; `L_MAX_INTERLOCK_TABLE` tính lại toàn bộ; kiểm tra hiệu ứng 22×|sinθ| và cộng bù nếu đúng; kiểm tra `computeLiveR01` ở góc +11° — xem N-P2-12 dưới đây).
- **Tiêu chí đạt:** công thức mới khớp mesh ±1 mm ở 3 góc âm (−20°/−15°/−10°: 458,1/447,3/440,5); liên động **chặn** (450, −15°) — công thức mới cho 502,6 FAIL (công thức cũ cho PASS 496,9 là lỗi an toàn); (447, −15°) PASS 499,7 (biên 0,3 mm — mỏng, ghi đúng); mọi tư thế vận hành trong Lmax mới (R1 biên 11,5 mm; R2 127,5 mm; R3 82,9 mm; FIRE 11,2 mm).
- **Gate đo:** đo mesh R01 đối chiếu sau sửa (CG-8).

### 2.7. Sửa nhỏ đồng bộ (N-P1-22..26, N-P2-12..17)

| Mã | Lỗi | Sửa ở Lệnh 06 | Ghi chú |
|---|---|---|---|
| N-P1-22 (E1) | Tấm dưới E1 vs tay cổng ĐÓNG xuyên 1,31 mm (hội đồng: đội đo +0,25 mm là sai) | **SAT lại bằng mesh sau khi đổi cổng trượt (§2.1)** — con số 0,3 mm cũ tính cho TAY cổng (dày Y 4 mm, Z 85..91); tấm trượt mới dày Y 3 mm (83,5..86,5) nhưng cao Z 60..100 → vùng chồng khác hẳn, **không được lấy số cũ**. Ước tính cần dời E1 0,3–1,0 mm theo +Y; chốt bằng mesh SAT ở Lệnh 06 | Tay cổng cũ bị thay thế nên E1 phải đo lại từ đầu |
| N-P1-23 | Gờ kẹp tiếp tuyến bóng biên +0,02 mm (in 3D ±0,2 mm ăn hết) | **Dời mặt trong gờ kẹp +1,5 mm theo X** (18,35→19,85): góc gần nhất tới tâm bóng 20,02→**21,40 mm (biên +1,40 mm)**; gờ còn rộng 4,25 mm (cũ 5,75), bề rộng ngoài kẹp không đổi 24,1 mm | Mép gờ vẫn giữ bóng được (V 90° bắt bóng ở rãnh, không phụ thuộc gờ); bench V-C4 gắp 10/10 sau sửa |
| N-P1-24 | Thanh chéo 23,98 mm | Sửa comment/code thành **23,48 mm** (0,5 mm là phần "dời về x=0,5" — không phải kích thước thanh) | Chỉ sửa số liệu |
| N-P1-26 | "Segment 3 là 38 mm"; "stFront và con lăn đều ≥5 mm" | **Segment 3 = 32 mm** (38 mm là Segment 2 — sửa comment); **c10-vs-stFront = 1,95 mm** (không phải ≥5 mm — sửa số liệu; 1,95 mm vẫn ĐẠT nhưng phải ghi đúng) | Chỉ sửa số liệu |
| N-P1-25 | `PETG_STL_LIST` c12-1 ghi "54×61×61 mm (ƯỚC)" | Sửa thành **"53,7×36×43 mm"** (số đo STL thật), **bỏ "(ƯỚC)"** | Chỉ sửa số liệu; c12-1 sẽ xuất lại sau §2.2 |
| N-P2-12 | Bảng §2.3 Lệnh 05 cột khóa sai | Cột "khóa" ở lỗ 206 mm: **498,3/501,3 FAIL** (không phải PASS như code `computeLiveR01(433, 11°, 206, true)` in ra 495/498). Sửa bảng + kiểm tra lại hàm `computeLiveR01` ở góc +11° (khả năng hàm dùng sai góc servo ở nghiêng dương — đối xứng với N-P1-21, kiểm tra cả 2 dấu) | Sửa bảng + kiểm tra hàm |
| **N-P2-13** | BUILD_NOTES §12.7 ghi pivot "(204,85,88)" — hội đồng cho là Y/Z hoán vị | **BÁO GIẢ — KHÔNG SỬA CODE.** Đã đọc trực tiếp `BUILD_NOTES_BOT3.md:981-988` và code: code là `gatePivot.position.set(toWorldX(204), toWorldY(88), toWorldZ(85))` — tham số thứ 2 là **toWorldY(88) = spec-Z**, thứ 3 là **toWorldZ(85) = spec-Y** → vị trí spec thật là **(X=204, Y=85, Z=88)**, khớp đúng BUILD_NOTES "(204,85,88)" theo thứ tự (X,Y,Z). Hội đồng đọc nhầm thứ tự tham số của `toWorld`. **Việc làm duy nhất:** thêm comment vào code chỗ `gatePivot` ghi rõ "tham số (204,88,85) theo (worldX,worldY,worldZ) = spec (X=204,Y=85,Z=88)" để lần sau không đọc nhầm | Đính chính hội đồng — không phải lỗi code |
| N-P2-14 | C06 spec rộng 75 mm, đo thật 79 mm | Sửa spec C06 thành **79 mm** (lệch 4,0 mm — sửa số liệu; kiểm tra xem 4 mm này có làm hẹp khe trạm 50 mm không: khe đo thật vẫn 50 mm thì chỉ sửa số liệu, nếu khe thực <50 mm thì báo lại hội đồng) | Sửa số liệu + kiểm tra khe trạm |
| N-P2-17 | `flagLengthForHoleMm` (rút ngắn cờ khi lỗ xa hơn) ngược trực giác | **Làm rõ 2 khái niệm trong comment + tên hàm:** (a) **LIMIT** — cờ tối đa cho phép ở lỗ đó (càng xa càng PHẢI DÀI để với tới, nhưng R01 càng dễ vượt → Lmax giảm); (b) **PLACEMENT COMMAND** — L tay cần duỗi để đầu cờ tới lỗ (càng xa càng DÀI). Hàm hiện tại trả về LIMIT, không phải lệnh đặt — đổi tên thành `flagMaxLengthForHoleMm` + ghi rõ trong comment. Ngưỡng 206,1/204,7 mm giữ nguyên (an toàn, đã xác thực) | Chỉ sửa tên + comment, không đổi số |
| N-P2-15 | Giải thích "va S3 cũ = thân chồng 4×4,5×12 mm" không chính xác | Đính chính trong BUILD_NOTES: va thật là bích + thân xuyên kiểu cạnh–mặt (bích edgePenDepth 12,00 mm; thân edgePenDepth 12,13 mm), trong khi thân hở 0,81 mm theo khoảng cách đỉnh | Chỉ sửa ghi chú |
| N-P2-16 | c07↔c08 khe 0,10 mm | Ghi nhận (tháp vs hộp số S2, pen=false, mọi tư thế) — khe hẹp, dưới ngưỡng audit 0,45 mm | Chỉ ghi nhận |
| N-P1-18 | Con lăn sượt mép vát C01 (sliver thật <1 mm ở góc trên-sau mép vát) | Giũa góc mép vát ~1 mm | Sửa nhỏ |
| N-P1-20 / N-P2-10 / N-P2-11 | Đã đóng ở Lệnh 05 | Kiểm tra lại khi tiện (không chặn): N-P1-20 (luật V4 không có khái niệm "bóng không rõ": điểm tính theo màu thật + vị trí thật sau 5 s ổn định, B.4.1/TABLE 6; chỉ sửa 3 ghi chú sai + cộng 5 s xác minh bằng mắt/bóng không rõ); N-P2-10/N-P2-11 đã đóng | Không chặn |

**Các lỗi P1/P2 baseline còn lại (chưa thuộc phạm vi Lệnh 05):** giữ nguyên, chưa kiểm lại từng mục — hội đồng vòng sau kiểm lại.

## 3. KẾT QUẢ KIỂM CHỨNG ĐỘC LẬP LỆNH 05 (baseline — chưa đạt)

**Verdict: CHƯA ĐẠT — 12 P0 / 36 P1 / 26 P2** (baseline Lệnh 04: 9/29/22 — đóng 2 P0, mới 5 P0).

| Mặt | Verdict | Lý do chính |
|---|---|---|
| 1. Tuân thủ brief/thông số | CHƯA ĐẠT | N-P1-08 (S2 chìa 11 mm), N-P1-19 ((283,−31°) vẫn xuyên), N-P1-23 (gờ +0,02 mm), N-P1-24/26 (số liệu không đồng bộ), N-P2-14 (C06 err 4,0 mm) |
| 2. Tuân thủ luật V4 | CHƯA ĐẠT | P0-10 (4 gate chưa đo); R01 tư thế ĐẠT nhưng **công thức liên động sai ở góc nghiêng âm** (N-P1-21); V-29 ngưỡng bảo thủ ✓ nhưng quy tắc `L_cờ` cần làm rõ (N-P2-17) |
| 3. Khả thi chế tạo cho học sinh | CHƯA ĐẠT | P0-02, P0-03 (37/56; 4 STL thiếu), N-P1-25 (`PETG_STL_LIST` c12-1 lỗi thời) |
| 4. Vận hành qua mô phỏng chạy thật | CHƯA ĐẠT | **Thu CHƯA ĐẠT** (N-P0-09 cổng S4 chặn thu) · **Thả CHƯA ĐẠT** (N-P0-10 đường thả xuyên tường/dầm/con lăn + N-P0-11 tư thế FIRE trong tường) · P0-12, P0-13 vẫn mở |
| 5. Chất lượng mô hình 3D | CHƯA ĐẠT | N-P0-07 (bóng vs cổ ống −8,00 mm), N-P0-08 (cột cờ vs servo 22,41 mm), 53 cặp audit chưa phân loại xong |
| 6. Tối ưu vật liệu & kiến trúc | CHƯA ĐẠT | N-P1-08 (bích S2 chìa 11 mm); cổng S4 thiết kế lỗi từ trước, chưa có phương án sửa |
| 7. Truyền động & di chuyển | CHƯA ĐẠT (một phần) | S1/S2 4:1 giữ ✓ (stall ≥ 7,76 kg·cm, đúng); băng 35 mm/s ✓; nhưng giới hạn −31° vẫn cho tư thế va chạm (N-P1-19); cổng S4 (truyền động phụ) bị chặn |

**Thu: CHƯA ĐẠT** — cổng S4 không mở đủ cho bóng vào trạm (N-P0-09) → không bóng nào vào được → mất toàn bộ 55đ bóng + 20đ thưởng.
**Thả: CHƯA ĐẠT** — đường sim trực tiếp xuyên tường/dầm/con lăn và tư thế FIRE nằm trong tường (N-P0-10/11).
**Cờ: CHƯA ĐẠT** — cột cờ xuyên thân servo S3 22,41 mm, kẹp không giữ được cờ (N-P0-08) → mất 20đ cờ (Lệnh 04 còn giữ được 20đ này).
**Điểm thật Lệnh 05: robot 0đ / 95đ; trận 120đ / 215đ** (chỉ còn điểm đồng đội). Trần sau sửa hết P0 (N-P0-07…N-P0-11): **95đ/215đ** (cờ 20 + R1 5 + R2 10 + R3 15 + cam 25 + thưởng đủ 3 rãnh 20).

**P0 còn mở (12):** P0-01 (preview kẹt — code Lệnh 05 chưa lên Vercel), P0-02 (DXF/SVG), P0-03 (STL 37/56), P0-05 (video), P0-10 (4 gate chưa đo), P0-12 (thu), P0-13 (thả), N-P0-07 (bóng vs cổ ống), N-P0-08 (cột cờ vs servo), N-P0-09 (cổng S4), N-P0-10 (đường thả), N-P0-11 (FIRE trong tường). Đóng ở Lệnh 05: N-P0-05 (điểm cuối R1), N-P0-06 (chi tiết cứng kẹp).

## 4. CÁCH KIỂM (cho hội đồng vòng sau + đội Lệnh 06)

1. **Danh tính (5 dấu):** title App chứa "Mẫu C"; `SPEC_C`/`MODEL_C_MODULES` 14 module C01–C14; cơ chế hút gầm + racetrack + tay 3 đoạn; mã C01–C14 (`SUB_PARTS_56` = 56 mục); repo `ltliem89/fanroc-bot3` — nếu thấy tên không khớp thì DỪNG LẠI, báo Mi na trước.
2. **Build:** `tsc --noEmit` **0 lỗi**; `vite build` pass; quét import/export 0 lỗi; 2 export Vercel còn nguyên (`sampleBallPathWorld`, `R01_POSE_AUDIT`).
3. **Đo xuyên bằng đo tam giác chính xác (KHÔNG dùng AABB):** audit in **MỌI cặp mesh** (không chỉ cặp đầu tiên — bài học N-P0-08: audit chỉ in cặp mesh đầu tiên mỗi cặp module nên bỏ sót cột cờ-vs-servo); quét toàn bộ đường đi (mọi tư thế trung gian dọc mọi đường chuyển + trạng thái mặc định khi build + trạng thái giữa các bóng), không chỉ tư thế cuối.
4. **Cổng trượt:** SAT mesh toàn bộ đường trượt + bench T1..T5 (§2.1); bóng qua 20/20; tấm đóng khóa cứng (đẩy 10 lần, 0 lọt).
5. **Cột cờ vs S3:** đo tam giác chính xác cột vs servo/má V/tay đòn; giữ cờ 5/5 (V-C4).
6. **Đường thả/FIRE:** chạy lại cả 2 script SAT (`sat_lenh06_bot3.py` + script kiểm chứng Lệnh 05) — quét toàn đường thả pickup→cất→R1/R2/R3/FIRE (bóng + ống), kiểm tra công thức R01 ở góc nghiêng âm, kiểm tra liên động chặn (450, −15°) và cấm (L>200 & θ<−27° & kẹp bóng).
7. **R01 ở CẢ tư thế cắm cờ VÀ tư thế khóa:** kiểm `computeLiveR01` + đo mesh thật — cờ (416, +10,3°), khóa (418, +11°) sau đệm; R1/R2/R3/FIRE theo bảng §1.5. **Không được nới lỏng liên động để "cứu" lỗ xa** — phải đo V-29 trước, rồi tính lại tay cờ nếu cần.
8. **Gate đo — thứ tự V-29 trước tiên, rồi V-1, V-C1, V-C2, V-9 (+V-C8), V-C4 — tất cả CHƯA ĐO, ghi rõ "chưa đo — phải đo thật", kế hoạch đo theo §5.**
9. **Mô phỏng:** sim vật lý **chạy thật chuỗi thu → truyền → thả trong 180 s** qua máy trạng thái waypoint (không chỉ đọc code); TCS đọc 2 lần + "không rõ" chạy thật (không dead code); quy tắc chấm bóng "không rõ" thống nhất (giữ code chấm theo màu thật + 5 s xác minh/bóng).
10. **Hồ sơ:** đếm file thật trên đĩa (không tin số README ghi) — STL c11-1/c12-1 mới (không in 2 file cũ); hồ sơ 37/56 → ≥45/56 (STL c11-1/c12-1 mới + khung cổng + đệm C11-3); BOM 12/12 khớp; bảng R01 hồ sơ đồng bộ tư thế Lệnh 06 + số mesh thật + ngưỡng V-29 (204,7 mm toàn hệ, không phải 206,10 mm).

## 5. GATE ĐO THẬT (V-29, V-1, V-C1, V-C2, V-C4, V-9/V-C8) + P0-01

### 5.1. Thứ tự ưu tiên đo

| Gate | Đo cái gì | Dụng cụ | Cách đo | Tiêu chí đạt | Chặn cái gì |
|---|---|---|---|---|---|
| **V-29 (ĐO ĐẦU TIÊN)** | Lỗ cờ trên 4 núi: khoảng cách lỗ→mép chân núi + độ sâu lỗ + góc tiếp cận | Thước kẹp điện tử (±0,1 mm) + thước thép + góc kế | Đo cả 4 núi, lấy **MAX** khoảng cách lỗ; đo độ sâu lỗ (luật: 45 mm, CAD đang ghi 30 mm — sai, sửa CAD); đo góc tiếp cận (xe phải vuông góc mép chân núi ±5° — tiếp cận xiên làm lỗ tới 262 mm) | Hệ an toàn khi **lỗ ≤ 204,7 mm** (ngưỡng toàn hệ — tư thế khóa, không phải tư thế cắm 206,1 mm). Nếu MAX > 204,7 mm: rút ngắn cờ theo công thức `L_cờ = 431 − max(0, lỗ − 204,5)` (biên 1,5 mm) hoặc `427,5 − max(0, lỗ − 204,5)` (biên 5,0 mm, đúng R-C4) — **tính lại theo L mới sau đệm (cờ 416/khóa 418)** | Mọi quyết định cờ + R01 + bảng L §1.5 (L cờ/khóa dịch theo lỗ) |
| V-1 | Mạch ThingBot + động cơ TT thật: kích thước, vị trí lỗ bắt vít, chiều cao | Thước kẹp + thước thép | Đo mạch thật (dài×rộng×cao, vị trí 4 lỗ vít), đo TT (70×22×18 mm chuẩn — đo lại), đo trục Ø5,4 mm | Số đo khớp mô hình ±1 mm; lỗ vít khớp gá | Gá mạch A01 + gá TT (không cắt trước khi đo) |
| V-C1 | Hút gầm: bóng vào trạm qua băng đường đua | Đếm tay + đồng hồ bấm giờ | Chạy băng 35 mm/s, cho 20 bóng vào từ đống → đếm số bóng vào trạm đúng vị trí (Y=60±5, X=170±5) | ≥18/20 vào đúng vị trí; thời gian pile→station ≤ 15 s | Điểm thu (55đ) |
| V-C2 | Đọc màu: phân loại bóng đúng | 20 bóng (5 mỗi màu: đỏ/xanh/trắng/cam) | Cho từng bóng qua cảm biến, ghi màu đọc được vs màu thật | ≥19/20 đúng; bóng sai màu được xử lý theo luật (đặt lại đúng rãnh — 5 s xác minh bằng mắt) | Điểm thả (30đ) |
| **V-C4 (mở rộng cho Lệnh 06)** | Bench cổng trượt + kẹp đệm + má V cờ + đường thả | Tấm/khung in thử + thước kẹp + đồng hồ | T1..T5 (§1.1 mục 4) + gắp 10/10 sau đệm + giữ cờ 5/5 + chạy tay qua waypoint W0→W3 10 lần (0 va chạm) + đo khe hở stFront ở W0 (≥1,5 mm) | Tất cả đạt | Cổng (§2.1), kẹp (§2.2, §2.3), đường thả (§2.4) |
| V-9 + V-C8 | Stall servo S2 + khối lượng tay | Cân điện tử (±1 g) + cân lực/kẹp đo stall (hoặc dữ liệu nhà sản xuất MG996R + đo dòng stall) | Cân từng đoạn tay (tổng m_arm); đo stall S2 (giữ trục, đo mô-men cực đại) | **Giữ tỉ số 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_arm + 0,87`** (m_arm tính bằng kg, stall bằng kg·cm). Với tay 456 g → stall ≥ **7,76 kg·cm** (số 8,05 cũ là sai số học — lấy công thức làm chuẩn). Nếu stall < 7,76 → đổi 5:1 | Quyết S2 4:1/5:1 (chưa quyết — Lệnh 05 chưa đo) |
| P0-01 | Code Lệnh 05 lên Vercel | — | **Ông chủ deploy lại Vercel** (app "Untitled") rồi mở link kiểm tra sim chạy, không lỗi console | Sim chạy, R01 hiển thị đúng, không lỗi | Xác nhận Lệnh 05 (không phải lỗi code — **không phải việc của đội**, ghi rõ để ông chủ làm) |

### 5.2. Lưu ý đo V-29 (quan trọng nhất)

- Đo **cả 4 núi** (sân có 4 núi, mỗi núi 1 lỗ cờ). Lỗ xa nhất quyết định — lấy MAX, không lấy trung bình.
- Khoảng cách lỗ→mép chân núi là khoảng cách **nội bộ của một khối núi cứng** — dung sai đặt sân ±25 mm (R07) **KHÔNG áp dụng** cho khoảng này (núi là 1 khối, lỗ và chân núi cùng khối).
- Độ sâu lỗ: luật V4 ghi **45 mm**; CAD TiFa ghi 30 mm — đo thật, nếu 45 mm thì sửa CAD (lỗi này không ảnh hưởng R01 vì cờ chỉ cắm 30 mm vào lỗ, nhưng ảnh hưởng độ vững cờ sau khi cắm).

## 6. VIỆC CÒN TẮC + ĐIỀU KIỆN DỪNG (chặn Lệnh 07 / chặn cắt-in loạt)

1. **Thiết kế cổng trượt (§2.1) + đệm 15 mm (§2.3) + dời S3/má V (§2.2)** — vẽ CAD mới, SAT bằng mesh (không chỉ SAT hình học — phải quét toàn bộ đường mở cổng + toàn bộ đường thả + mọi tư thế trung gian).
2. **Bench V-C4** (T1..T5 + gắp + giữ cờ + đường thả) — đạt mới được cắt.
3. **Code Lệnh 06:** (a) `GRIPPER_OFFSET_MM = 27` + bảng L mới (§1.5); (b) công thức R01 mới (§1.6) + `L_MAX_INTERLOCK_TABLE` mới; (c) liên động con lăn (§1.3 mục 5); (d) sim `damp` → **máy trạng thái waypoint** (W0→W1→W2→W3, mỗi chặng nội suy riêng, kiểm tra va chạm mỗi 10 mm); (e) POSE_PRESETS mới (pickup/R1/R2/R3/FIRE/cờ/khóa); (f) sửa nhỏ §2.7; (g) cập nhật brief §C.3 (FIRE) + CAD lỗ cờ 30→45 mm.
4. **SAT lại toàn bộ** (hội đồng Lệnh 07): quét toàn đường thả, toàn đường mở cổng, mọi tư thế trung gian, trạng thái mặc định, trạng thái giữa các bóng; audit in **MỌI cặp mesh** (không chỉ cặp đầu tiên — bài học N-P0-08); đo tam giác chính xác (không AABB).
5. **Cắt/in** (chỉ sau khi bench + SAT đạt): tấm đệm C11-3, tấm trượt + khung ray cổng, má V cờ mới, STL c11-1/c12-1 xuất lại. **KHÔNG in 2 file STL cũ** (c11-1 thiếu vát lõm, c12-1 má cũ).
6. **4 gate P0 chưa đo thật:** V-29, V-1, V-C1, V-C2 — **tất cả CHƯA ĐO**. **Cấm cắt/in loạt tới khi V-29, V-C1, V-C4 đạt.**
7. **Chưa xác minh chạy thật:** preview/app chưa chạy trên browser/Vercel (P0-01); **ông chủ cần deploy lại Bot 3 trên Vercel** để xác nhận bản Lệnh 05 (không phải việc của đội).
8. **Chưa đo:** V-3 (động cơ TT thật), V-C9 (CoG Z≤170 mm — code ghi 118 mm là ước tính), V-10/V-C3 (đai ~946 mm)/V-C6/V-30/M-m.
9. **Điều kiện dừng — KHÔNG cắt laser / in 3D hàng loạt cho đến khi V-29 + bench V-C4 (cổng mới, đệm, má V cờ) đạt;** chỉ làm 1 bộ thử sau khi cổng qua; xuất lại STL c11-1 và c12-1 sau thiết kế mới (không in 2 file cũ); đo R01 thật sau lắp ráp ở cả tư thế cắm cờ và tư thế khóa.
10. **Điểm kỳ vọng sau Lệnh 06 (nếu tất cả đạt): 95đ/215đ** — cờ 20đ (hoặc 40đ nếu đủ 3 bóng xanh 3 rãnh) + R1/R2/R3 + bóng cam. Điểm thật hiện tại 0đ/95đ.

### Cổng CG sau Lệnh 06 (dự kiến — theo `agent-nghien-cuu-cai-tien.md`)

| Mã | Cổng | Trạng thái sau Lệnh 06 (dự kiến) |
|---|---|---|
| CG-1 | LUẬT | V-29 đo xong ở bước đo đầu tiên (ngưỡng toàn hệ 204,7 mm giữ nguyên — công thức R01 mới không đổi ngưỡng này, chỉ đổi Lmax theo góc) |
| CG-2 | SỐ ĐO THẬT | V-1 đo xong ở bước đo đầu tiên |
| CG-3 | CẮT ĐƯỢC | V-C1 thử sau Lệnh 06 (đệm không ảnh hưởng trạm) |
| CG-4 | IN ĐƯỢC | V-C2 + má V cờ thử sau Lệnh 06 |
| CG-5 | MUA ĐƯỢC | V-C4 bench ở §5.1 (cổng mới + đệm + má V cờ + đường thả) |
| CG-6 | LẮP ĐƯỢC | V-9/V-C8 đo xong ở bước đo đầu tiên (quyết S2 4:1/5:1) |
| CG-7 | CHẠY ĐƯỢC | Hồ sơ 37/56 → ≥45/56 (STL c11-1/c12-1 mới + khung cổng + đệm) |
| CG-8 | KIỂM ĐƯỢC | Phản biện/test đề cho Lệnh 06 sau khi code xong; đo mesh R01 đối chiếu sau sửa công thức |

### Rủi ro còn lại (ghi rõ để hội đồng biết)

- **V-29 > 204,7 mm:** cờ phải rút ngắn (công thức §5.1) — L cờ/khóa trong bảng §1.5 dịch theo; nếu lỗ > 214 mm thì ngay cả rút ngắn cũng không đủ biên R-C4 5 mm (chỉ còn biên 1,5 mm) — phải cắm từ mép gần (nghiên cứu Lệnh 05 Bot 1: cắm từ mép gần cho biên 18,6 mm).
- **Biên mỏng — tất cả đều cần đo thật kiểm chứng, không được làm tròn lên:** pickup W0 (+1,52 mm), đệm cổ hạ (+2,0 mm), FIRE ống (+2,97 mm), R1 góc con lăn (0,7°), FIRE góc con lăn (0,8°), (447,−15°) R01 (0,3 mm), liên động (450,−15°) vừa đủ FAIL (502,6 mm).
- **S2 chưa quyết:** nếu stall < 7,76 kg·cm → đổi 5:1 → tốc độ tay chậm lại, timeline phải tính lại (chưa tính trong lệnh này — để Lệnh 07 sau khi đo).
- **Cổng trượt là thiết kế mới hoàn toàn** (chưa từng thử): nếu bench T1..T5 thất bại (tấm kẹt trong ray, cam trượt), chuyển sang dự phòng (f) thanh răng–pinion (§1.1 mục 3) — không quay lại tay xoay.

---
*Lệnh 06 — đội agent Bot 3, 02/12/2026. Không push git — ông chủ tự up lại từng con. Nghiên cứu: `research_notes/fanroc-robot-design/vong2-bot3/nghien-cuu-lenh06.md` (429 dòng, §0–§9 + 2 phụ lục). Script SAT: `vong2-bot3/sat_lenh06_bot3.py` (487 dòng, chạy `python3 sat_lenh06_bot3.py`). Kiểm chứng Lệnh 05: `research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh05.md` (CHƯA ĐẠT 12 P0 / 36 P1 / 26 P2, 0đ/95đ). Lệnh 05: `docs/lenh-cai-tien-05.md`.*
