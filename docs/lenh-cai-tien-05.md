# LỆNH CẢI TIẾN 05 — BOT 3 / MẪU C: THIẾT KẾ LẠI C12 THEO PHƯƠNG ÁN D + CHỐT RÃNH R1 (R1-a) + ĐO V-29 TRƯỚC TIÊN + SỬA GHI CHÚ BÓNG "KHÔNG RÕ" THEO LUẬT

- **Bot:** Bot 3 — Mẫu C (hút gầm + băng đường đua + tay thò thụt 3 đoạn), repo `ltliem89/fanroc-bot3`, app Studio "Untitled" (metadata ghi Mẫu C), tài khoản `phuthienle722@gmail.com`.
- **Ngày lệnh:** 02/12/2026. **Người ra lệnh:** ông chủ (Lê) — hướng "tối ưu và hiện thực được", không hỏi lại.
- **Đội thực hiện:** nhóm agent Bot 3 (xây dựng + hồ sơ chế tạo + kiểm chứng độc lập). **KHÔNG push git** — ông chủ tự up lại từng con lên git sau khi đội giao bản xong.
- **KHÔNG cắt laser / in 3D hàng loạt** tới khi đủ điều kiện dừng ở §6 (V-29, V-C1, V-C4 đạt).
- **Căn cứ:** `research_notes/fanroc-robot-design/vong2-bot3/nghien-cuu-lenh05.md` (TOÀN BỘ — mọi số trong lệnh này lấy từ đây, không bịa số; chỗ nào chưa đo ghi rõ **"chưa đo — phải đo thật"**) + `research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh04.md` (baseline Lệnh 04) + `docs/lenh-cai-tien-04.md` (mẫu cấu trúc lệnh) + brief `concepts_3_mau.md` §C + §7 + luật V4 (`~/workspace/downloads/fanroc/fanroc_text.txt`, 666 dòng).
- **Kết quả Lệnh 04 (đã kiểm chứng độc lập): CHƯA ĐẠT — 9 P0 / 29 P1 / 22 P2.** Điểm thật **20đ/140đ — chỉ còn cờ cắm đơn (20đ)**. Trần sau khi sửa xong kẹp + R1 là **95đ/215đ** (robot 95đ = cờ 20đ + 5 cam 25đ + R1 5đ + R2 10đ + R3 15đ + thưởng cờ đủ 3 rãnh lên 40đ; trận 215đ = robot + 120đ đồng đội). Chi tiết §3.

## 1. QUYẾT ĐỊNH ĐÃ CHỐT (không ai được tự đổi)

### 1.1. C12 — Phương án D là phương án chính; Phương án A chỉ là dự phòng; Phương án C CẤM làm lại

1. **C12 theo Phương án D — 1 hàm động cong (dog-leg) + 1 hàm cố định dạng V (V-block).** Hàm cố định (bên −X): khối V gắn chết vào cổ tay, mang má bóng −18,35 + rãnh V cờ −5,2. Hàm động (bên +X): 1 ngón cong duy nhất, trục pin Ø4 tại **(20, 0, +10)**, má bóng +18,35 + má cờ +5,2. Bỏ hẳn bánh răng đồng bộ. S3 dời lên trên ống tay tại **(0, 40, −5)**, truyền động bằng 1 tay đòn ngắn tới đuôi ngón.
2. **Ngón động bắt buộc cong (dog-leg / chữ C)** — ngón thẳng KHÔNG sửa được (xem §2.1): từ trục đi LÊN/RA NGOÀI khỏi quả bóng trước, rồi mới hạ xuống dọc theo phía ngoài hình cầu, rồi gập vào má kẹp ở DƯỚI đường xích đạo của bóng. Chỗ gập vào chỉ được phép ở dưới xích đạo (**z ≤ −20**).
3. **Số chốt Phương án D (hệ tọa độ: gốc tại tâm bóng khi kẹp; tâm bóng B = (0, 0, −12), R = 20 mm; biên an toàn yêu cầu ≥ 1,5 mm, tức khoảng cách bề mặt ≥ 21,5 mm):**
   - Trục hàm động: **(20, 0, +10)** — pin Ø4 cách tâm bóng 27,73 mm (**biên +7,73 mm**).
   - Thanh dọc: tâm **x = 24,1** (thanh 5,2 mm) **hoặc x = 23,0** (thanh 3 mm) — bề mặt cách tâm bóng 21,50 mm (**biên +1,50 mm**). Thanh 3 mm cho bề rộng ngoài nhỏ hơn (49,0 mm thay vì 53,4 mm — xem §2.1 về khe trạm).
   - Đoạn chéo trục → thanh (20, +10) → (24,1, 0): bề mặt 24,32 mm (**biên +4,32 mm**).
   - Gờ ngang dưới xích đạo: (24,1, −20) → (18,35, −20); góc dưới gờ (18,35, −23): 21,39 mm (**biên +1,39 mm**).
   - Má kẹp tại **(18,35, −20)**.
   - S3 tại (0, 40, −5): thân S3 cách tâm bóng 29,61 mm (**biên +9,61 mm**), bích S3 27,31 mm (**biên +7,31 mm**); tay đòn S3 → đuôi ngón đi ngoài hình cầu, khoảng cách nhỏ nhất 35,45 mm (**biên +15,45 mm**).
   - Giá S3 bắt vít vào thành ống đoạn 3 với **mép vít ≥ 3 mm**.
4. **Khôi phục rãnh V Ø40/Ø10 theo brief §C.3** (thay má PHẲNG hiện tại: `vPadBall` hộp 2,5×16×10, `vPadFlag` hộp 6×16×9): rãnh V 90° ôm bóng Ø40 (tự định tâm) và rãnh V ôm cột cờ Ø10.
5. **Má cao su chồng lấn ~0,5–1 mm** — má lót cao su, khi đóng mép rãnh chồng lấn bóng ~0,5–1 mm (kẹp đàn hồi, không giữ tiếp tuyến 0 mm như Lệnh 04 — tiếp tuyến 20,02 mm không phải là kẹp thật, không có lực kẹp). **Số này phải đo thật trên mẫu in thử** (gate V-C4, xem §5).
6. **Dự phòng Phương án A CHỈ khi kiểm kẹp V-C4 của D thất bại** (bóng trượt/xoay khi kẹp, hoặc lực kẹp một bên không đủ giữ cờ 80 g) — **không tự đổi**. Phương án A: 2 hàm cong đối xứng, trục (±16, 0, +10), giữ cặp bánh răng đồng bộ 12 răng module 1,0 (r = 6,9); S3 lên trên ống tay như D, truyền động bằng tay đòn chữ T + thanh đẩy xuống cả hai đuôi ngón. Số Phương án A: bánh răng 20,30 mm (biên chỉ **+0,30 mm** — dung sai in 3D ±0,2 mm ăn gần hết biên); pin 25,20 mm (+5,20); thanh dọc 21,50 mm (+1,50); chéo 23,68 mm (+3,68). Muốn biên bánh răng +1,53 mm thì trục (±18, 0, +10).
7. **Phương án C (chỉ dời S3/yoke/má cờ, giữ nguyên trục ngón (±12, 0, −6) và ngón thẳng) đã chứng minh KHÔNG ĐỦ — CẤM làm lại.** Trục cũ chỉ cách tâm bóng 13,42 mm (√(12² + 6²)), nằm TRONG quả bóng Ø40; pin thiếu 8,58 mm, bánh răng thiếu 13,48 mm; ngón thẳng xuyên ~4–5 mm dù trục đã dời; dời má cờ thì mất điểm kẹp cờ.
8. **Phương án B (càng kẹp treo trên — KHÔNG chọn, ghi để đối chiếu):** giá treo (gantry) trên cổ tay; hai ngón treo từ trục ngang trên cao (y ≈ +45), thả xuống hai bên bóng; S3 trên giá treo. Tính lại: 0 mm xuyên (ngón treo ngoài hình cầu, thanh dọc x ≥ 24,1). Không chọn vì là kết cấu mới hoàn toàn, nhiều chi tiết, khó căn chỉnh — độ khó chế tạo cao nhất trong 4 phương án; giá treo + ngón làm kẹp cao thêm ~45 mm (R01 cao hiện 320 mm, giới hạn 850 mm — vẫn đủ; tư thế xếp gọn hiện 258,9 mm — vẫn đủ, nhưng phải kiểm lại cả hai nếu sau này quay lại phương án này). Bề rộng ngoài 53,4 mm như A/D.
8. **Ràng buộc giữ nguyên cho mọi phương án:** điểm kẹp (grip point) không đổi → cờ 495,5/498,5 mm và khóa R01 496,8/499,8 mm không đổi; kẹp đóng 41,7 mm (tại má kẹp) vừa khe trạm 44 mm; kẹp PHẢI ĐÓNG trong khe trạm (không được mở trong khe); má cờ ±5,2; S2 −35°…+15°, tỉ số 4:1 (chờ V-9, xem §1.4); khối lượng tay + kẹp ≤ 0,70 kg (V-C8 — **chưa đo**).

### 1.2. R1 — theo R1-a (lùi xe 55–60 mm + rãnh dầm nông ~5 mm)

1. **Lùi xe 55–60 mm khi đặt R1** (robot đứng xa chân núi hơn, tay vươn dài hơn để tới cùng điểm kẹp). **Vạch dấu trên sân tập** (băng dính tại 55 mm từ chân núi) — lái căn khoảng lùi bằng mắt theo vạch này.
2. **Rãnh dầm nông ~5 mm** (2,31 mm xuyên theo mô hình + 2 mm biên; **đo mesh lại sau khi dựng** — nếu đo mesh cho −0,6 mm thì rãnh 3 mm là đủ). **Sâu vát đoạn 3 từ 6 mm lên 7 mm** (dự phòng con lăn).
3. **KHÔNG cắt rãnh stFront.** stFront giữ nguyên vai trò chắn bóng chờ + đỡ cổng S4.
4. R1-b (cắt cả 2 rãnh theo thông số hiện có, không lùi) và R1-c (dời/chia dầm và stFront khỏi đường ống) **không chọn**: R1-b cắt rãnh dầm sâu 20 mm (xuyên suốt chiều cao dầm ở giữa — dầm mất hoàn toàn tiết diện giữa) và rãnh stFront sâu 19 mm (chỉ còn dải đáy Z 60..73 + 2 trụ biên 3/5 mm); R1-c đắt nhất, rủi ro cao nhất (dời dầm = thiết kế lại khung gầm trước; dời stFront = mất tường chắn bóng chờ). Chỉ quay lại R1-b/R1-c nếu V-C4 cho thấy dầm không chịu được rãnh.

### 1.3. V-29 — tham số hóa L cờ / trần khóa theo lỗ đo thật; ngưỡng toàn hệ ~204,7 mm

1. **PHÁT HIỆN MỚI (nghiên cứu Lệnh 05): tư thế khóa (433, +11°) chặt hơn tư thế cắm cờ (431, +10,3°) 1,4 mm.** Ngưỡng đúng của toàn hệ là **lỗ ≤ ~204,7 mm** (tư thế khóa), **KHÔNG dùng ngưỡng cũ 206,10 mm làm ngưỡng hệ thống** — 206,10 mm chỉ là ngưỡng của riêng tư thế cắm cờ.
2. **Tham số hóa theo lỗ đo thật (ghi vào code sau khi đo V-29):**
   - `L_cờ = 431 − max(0, lỗ − 204,5)` → giữ biên worst 1,5 mm với mọi lỗ.
   - `L_cờ = 427,5 − max(0, lỗ − 204,5)` → **bản đúng R-C4**, giữ biên worst 5,0 mm với mọi lỗ (rút ngắn L cờ 3,5 mm: cột cờ Ø10 trong lỗ Ø45 có độ chơi hướng kính 17,5 mm — cột lệch tâm 3,5 mm vẫn rơi vào lỗ, hở mép 12,5 mm, nghiêng ≤ atan(3,5/45) = **4,4°**, luật cho phép nghiêng tới 45°).
   - `Lmax(+11°) khóa = 433 − max(0, lỗ − 204,7)` → khóa không bao giờ vượt worst.
3. **Mặc định an toàn khi chưa đo: giữ L = 431.** Không tự rút ngắn L cờ khi chưa có số đo V-29.
4. **Quyết định theo lỗ đo được:**
   - Lỗ ≤ 204,7 mm: giữ L = 431, chấp nhận có điều kiện vi phạm 5 mm của R-C4 (luật chỉ yêu cầu ≤ 500 mm; biên worst 1,5 mm là biên thật, đã gồm dung sai) — nhưng **bắt buộc đo R01 thật sau khi lắp ráp** (thước kẹp/thước thép, robot ở tư thế cắm cờ + tư thế khóa, sai số ≤ ±1 mm) để xác nhận biên.
   - Lỗ 204,7–206,1 mm: cắm cờ được nhưng **không được đẩy tay tới khóa (433, +11°)** — hạ trần khóa theo công thức trên.
   - Lỗ > 206,1 mm: rút ngắn L cờ theo công thức trên (ưu tiên bản 427,5 để đúng R-C4) và tính lại toàn bộ interlock.
   - Lỗ 214 mm → cờ Bot 3 **VƯỢT 7,8/9,1 mm** (worst): cắm cờ worst 507,8, khóa worst 509,1; kể cả danh nghĩa (504,8/506,1) cũng đã vượt 500 — **phải sửa thiết kế, không có cách "chấp nhận" nào**.
5. **Sửa CAD sâu lỗ cờ 30 mm → 45 mm theo luật.** (CAD hiện 30 mm — lệch luật.)
6. Số cũ đều SAI, không dùng lại: ">227 mm" (sai) và "195–214 mm" (sai — khoảng này lấy từ giả định brief cũ ~200±20 mm, chưa từng đo thật). **L cờ 446,7 mm là gốc cổ tay, không phải điểm kẹp** — không dùng lại số này ở bất cứ đâu (xem §2.5).

### 1.4. S2 — giữ 4:1 cho tới khi có stall thật + khối lượng tay thật (V-9 + V-C8)

1. **Giữ tỉ số S2 4:1 (Z48/Z12). Không tự chốt 5:1 khi chưa có V-9 + V-C8.**
2. **Quy tắc quyết (từ code, đã tính lại): giữ 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87`** (cờ 80 g; đơn vị kg·cm và kg). Với tay 456 g → **stall ≥ 8,05 kg·cm**.
3. Bảng tra (cờ 80 g, 4:1) — khối lượng tay tối đa: stall 9,4 → 590 g; 9,0 → 557 g; 8,5 → 516 g; 8,0 → 476 g; 7,5 → 435 g; 7,0 → 394 g. Ở 5:1: stall 9,4 → 737 g; 8,0 → 594 g.
4. Nếu stall < 8,05 (với tay 456 g) → **đổi 5:1**. Phương án 5:1: (i) Z50/Z10 module 1,25 — giữ nguyên khoảng cách trục 37,5 mm (không sửa vỏ hộp số) nhưng bánh răng chủ 10 răng có nguy cơ undercut — phải kiểm tra độ bền răng; (ii) Z60/Z12 module 1,25 — khoảng cách trục 45 mm, vỏ hộp số dài thêm 7,5 mm (an toàn hơn, **ưu tiên nếu phải đổi**).
5. Lưu ý: ở tư thế cắm cờ (431, +10,3°), mô-men S2 với tay 0,70 kg + cờ 80 g là 4,30 kg·cm > giới hạn làm việc 3,76 — **vượt nếu tay thật nặng tới ngân sách**. Với tay 456 g thì chỉ 3,10 ✓. Vì vậy V-C8 (cân tay thật) quan trọng ngang V-9.

### 1.5. Bóng "không rõ" (N-P1-20) — GIỮ code sim chấm theo màu thật; phương án 0đ là TRÁI LUẬT — cấm làm

1. **GIỮ code sim chấm theo màu thật** (`CadViewport.tsx:778` — `if (b.color === "orange") orangePlaced += 1` — **không sửa dòng này**). Đây là code ĐÚNG LUẬT: luật V4 **không có khái niệm bóng "không rõ"** — điểm tính theo **màu thật + vị trí thật** của bóng sau 5 s ổn định (B.4.1, BẢNG 6: bóng cam trong Vùng Lửa = 5đ; bóng xanh ở R1/R2/R3 = 5/10/15đ; bóng đặt sai vị trí = −3đ). P09 Cách 2 — robot tự phân loại bằng cảm biến màu HOẶC "do người lái quan sát và điều khiển": mắt người lái là **phương pháp phân loại hợp luật**.
2. **Chỉ sửa 3 ghi chú sai + BUILD_NOTES:** ghi chú tại `CadViewport.tsx:779` (cạnh dòng chấm), `buzzerNote` (ghi chú còi), tiêu đề App (hiện "unknown" màu xám — đổi thành "chưa rõ — lái xác minh bằng mắt"), và `BUILD_NOTES §11.5(a)` — tất cả sửa thành: "bóng cảm biến đọc không rõ vẫn tính điểm theo màu thật + vị trí thật; người lái xác minh bằng mắt tại trạm".
3. **Thêm 5 s xác minh bằng mắt/bóng vào sim:** mỗi bóng "không rõ" tốn **5 s** xác minh bằng mắt (FIFO dừng, timeline mất 5 s/bóng). Sim hiện cho +5đ và không mất thời gian — tức giả định lái luôn xác minh đúng ngay lập tức; chi phí thật là mất thời gian xác minh + rủi ro đặt sai chỗ (đặt bóng xanh vào Vùng Lửa hoặc bóng cam lên núi = −3đ + mất giá trị bóng).
4. **Phương án (b) 0đ (bóng "không rõ" không tính điểm) là TRÁI LUẬT — cấm làm.** Phương án (c) cấm đặt bóng "không rõ" cũng loại (không có căn cứ luật; tự làm mất điểm).
5. Xử lý trong trận thật: lái nhìn màu thật qua nắp mica ở trạm trước khi ra lệnh đặt; nếu không nhìn rõ thì dừng băng 5 s, mở nắp kiểm tra (không chạm bóng — chỉ nhìn). FIFO trong sim giữ nguyên trạng thái "unknown" làm cờ cảnh báo cho lái, không dùng làm căn cứ chấm điểm.

## 2. VIỆC PHẢI SỬA Ở LỆNH 05 (từng mục — số chốt, tiêu chí đạt, gate đo)

### 2.1. Thiết kế lại C12 theo Phương án D (N-P0-06 tàn dư — P0 nặng nhất)

- **Nguyên nhân gốc (đã chứng minh bằng số):** trục ngón hiện tại (±12, 0, −6) chỉ cách tâm bóng **13,42 mm — NẰM TRONG quả bóng Ø40**. Mọi chi tiết gắn trên trục (bánh răng, má, thân ngón) đều xuyên bóng. Yêu cầu tối thiểu (biên 1,5 mm): pin Ø4 cần trục cách tâm ≥ 20 + 2 + 1,5 = **23,5 mm**; bánh răng r = 6,9 cần ≥ 20 + 6,9 + 1,5 = **28,4 mm**. Dời trục chỉ theo X là KHÔNG ĐỦ: trục (±18, 0, −6) cho 18,97 mm — vẫn thiếu 4,53 mm cho pin. Phải dời **về phía sau (Z dương, về phía ống tay)** + ra ngoài (X).
- **Hiện trạng đo lại độc lập (mở = 0):** S3 flange xuyên 18,0 mm (cách tâm 2,00); S3 body xuyên 17,0 mm (3,00); vPadFlag (má cờ) xuyên 14,8 mm (5,20); Yoke xuyên 14,5 mm (5,50); jGear xuyên 13,4 mm (6,61/6,65 đo tam giác chính xác — hội đồng báo 5,21 là đo hộp bao AABB, xem §4.3); armPart (thân ngón) xuyên 6,1 mm (13,90); S3 gearTop xuyên 3,4 mm (16,64); vPadBall (má bóng) tiếp tuyến 20,02 mm — xuyên 0, đã sửa ở Lệnh 04.
- **Mục tiêu C12: 0 mm xuyên bóng.** Số chốt sau thiết kế mới: pin **+7,73 mm**; thanh dọc **+1,50 mm**; thân S3 **+9,61 mm**; đoạn chéo +4,32 mm; bích S3 +7,31 mm; tay đòn +15,45 mm; góc dưới gờ +1,39 mm.
- **Việc làm:**
  1. Ngón động cong (dog-leg) theo số §1.1 mục 3: trục (20, 0, +10), thanh dọc tâm x = 24,1 (thanh 5,2 mm) hoặc x = 23,0 (thanh 3 mm), gờ ngang dưới xích đạo (z ≤ −20), má kẹp tại (18,35, −20).
  2. Khôi phục rãnh V Ø40/Ø10 theo brief §C.3; má lót cao su, chồng lấn đàn hồi ~0,5–1 mm khi đóng — **đo thật trên mẫu in thử**.
  3. S3 dời lên trên ống tay tại (0, 40, −5); giá S3 bắt vít vào thành ống đoạn 3 với mép vít ≥ 3 mm; tay đòn S3 → đuôi ngón đi ngoài hình cầu (khoảng cách nhỏ nhất 35,45 mm).
  4. Hàm cố định (bên −X): khối V gắn chết vào cổ tay, mang má bóng −18,35 + rãnh V cờ −5,2.
- **Khe trạm 44 mm — kiểm bắt buộc:** thanh ngón cong ở x = ±24,1 (thanh 5,2 mm) cho bề rộng ngoài **53,4 mm**; thanh 3 mm (tâm x = 23,0) cho **49,0 mm**. Cả hai đều > 44 mm — NHƯNG ràng buộc 44 mm chỉ áp dụng ở **chiều cao của thành khe trạm** (nơi kẹp chìm vào khe để tới bóng). Phần rộng của ngón cong nằm ở **nửa trên kẹp** (gripper-local z từ −12 trở lên, tức trên mặt phẳng xích đạo bóng). Đội thiết kế phải kiểm chứng trong CAD ở tư thế gắp (L = 204,6, nghiêng −30°): vị trí thế giới của thanh ngón so với mép trên thành khe — nếu thanh nằm trên mép thành thì ĐẠT; nếu chạm thành thì (i) làm thanh mỏng 3 mm, hoặc (ii) nới rộng khe trạm (khe là chi tiết của robot, không phải của sân — nới lên 50 mm vẫn giữ được bóng Ø40), hoặc (iii) hạ thấp điểm kẹp. **Đây là điểm kiểm V-C4 bắt buộc trước khi in.**
- **Tiêu chí đạt:** đo lại toàn bộ khoảng cách xuyên bằng **đo tam giác chính xác** (không dùng AABB): 0 mm xuyên bóng ở open = 0; kẹp thử **10/10 bóng không rơi/không xoay**; giữ cờ **5/5 lần** (gate V-C4, xem §5).
- **Cập nhật STL:** c11-1 (thiếu vát lõm) và c12-1 (hàm cũ) phải xuất lại sau thiết kế mới — **KHÔNG in 2 file cũ** (xem §2.5).

### 2.2. Chốt rãnh R1 theo R1-a (N-P0-05 tàn dư + N-P1-18)

- **Hiện trạng (đo mesh trực tiếp của hội đồng — chuẩn ở d = 0):** tư thế đặt R1: L = 308,2, nghiêng −30,7°, điểm kẹp (−27,56, 25,03). Dầm trước xuyên **16,5 mm**; stFront xuyên **16,8 mm** (riêng đáy vát Đoạn 3 xuyên 6,9 mm); con lăn sượt **0,35 mm** (N-P1-18 — đáy ống Z = 64,5 vs mặt trụ 64,9 tại Y ≈ 3,7; số "69,5 mm" của builder Lệnh 04 là SAI phương pháp).
- **Rãnh hiện có trong code — đã đúng kích thước, chỉ chờ đo rồi cắt:** stFrontSlot X 149..191 (rộng 42), Z 73..92 (sâu 19) — Đoạn 2 rộng 38 (X 151..189) → hở 2,0 mm mỗi bên; đáy Đoạn 2 Z = 74,7 → rãnh sâu tới Z = 73, hở 1,7 mm. frontBeamSlot X 152..188 (rộng 36), Z 72..82 (sâu 20 = toàn chiều cao dầm) — Đoạn 3 rộng 32 (X 154..186) → hở 2,0 mm mỗi bên. **Không có CSG trong code** — rãnh hiện chỉ là thông số; đội Lệnh 05 phải hiện thực rãnh vào mesh (cắt thật trong CAD) rồi đo lại bằng đo tam giác chính xác, không chỉ đổi thông số.
- **Tính lại khi lùi xe d mm (mô hình vát đoạn 3 là phẳng +6 mm, lệch ~1,7 mm so với đo mesh — số đo mesh trực tiếp là chuẩn ở d = 0; xu hướng theo d đáng tin ±2 mm):**

  | Lùi d (mm) | L (mm) | Nghiêng | Dầm (mm) | stFront (mm) | Con lăn (mm) | R01 worst (mm) |
  |---|---|---|---|---|---|---|
  | 0 | 308,1 | −30,69° | −18,22 | −16,94 | −1,27 | 325,5 |
  | 10 | 316,4 | −29,80° | −13,28 | −13,98 | **+3,67** | 335,3 |
  | 50 | 350,3 | −26,66° | −5,88 | **+0,56** | +11,02 | 374,4 |
  | 60 | 359,0 | −25,97° | −2,31 | **+3,64** | +14,57 | 384,2 |

  Lùi 10 mm đã hết cạ con lăn; lùi 50–60 mm thì **stFront hết xuyên hẳn** (chỉ còn rãnh dầm, và rãnh dầm nông đi từ ~18,5 mm xuống ~5 mm). R01 ở mọi d đều ≤ 384,2 < 500 ✓. L ở mọi d đều nhỏ hơn Lmax của interlock tại góc đó (vd d = 60: L = 359,0 < Lmax(−25,97°) ≈ 372) ✓.
- **Việc làm (R1-a):** đặt R1 ở d = **55–60 mm** (vạch dấu trên sân tập); cắt **rãnh dầm sâu ~5 mm** (đo mesh lại sau khi dựng — nếu đo mesh cho −0,6 mm thì rãnh 3 mm là đủ); **sâu vát đoạn 3 từ 6 mm lên 7 mm**; **KHÔNG cắt rãnh stFront**.
- **Tiêu chí đạt:** sau rãnh, dầm hở ≥ +2 mm; stFront hở +3,6 mm; con lăn hở +14,6 mm; R01 384 < 500; tư thế (308,2 → ~359, −30,7° → ~−26°) không còn cặp xuyên với stFront/dầm trước/con lăn (trước sửa: 6 cặp xuyên thật + sượt con lăn 0,35 mm).
- **Gate đo:** V-C4 cho rãnh dầm trước khi cắt (xem §5): (1) liệt kê mọi vít/đường truyền lực qua dầm trong CAD — vít nào nằm trong vùng rãnh thì phải dời trước khi cắt (mép vít ≥ 3 mm tới mép rãnh); (2) thử uốn vật lý trên chi tiết đã cắt rãnh: đẩy ngang 10 N vào một thành bên, đo võng tại đầu cắt ≤ 2 mm; (3) vát đoạn 3 sâu 7 mm: chiều cao ống còn lại ≥ 19 mm, không nứt sau 10 chu kỳ chịu tải. **V-C1 chỉ cần nếu sau này quay lại R1-b** (R1-a không cắt stFront nên không cần): trên mẫu thật xếp 8 bóng vào làn 2, đẩy hàng chờ về phía trước 10 lần, mỗi lần lực đẩy ~5 N — tiêu chí: bóng trước không trượt qua dải đáy Z 60..73 lần nào (0/10 lần thoát); bóng không kẹt vào rãnh.

### 2.3. Đo V-29 trước tiên + tham số hóa L cờ / trần khóa (P0-10)

- **Đo trước tiên trong mọi gate** — V-29 quyết định cờ sống/chết.
- **Cách đo thật:** (1) đặt robot (hoặc thước chuẩn 300 mm) sát chân núi — mặt trước robot chạm chân núi; (2) đo khoảng cách vuông góc từ mặt chân núi tới **tâm lỗ cờ** (không phải mép lỗ); (3) đo Ø lỗ (luật: Ø45 mm) và sâu lỗ (luật: 45 mm; CAD hiện 30 mm — lệch luật, phải sửa CAD lên 45 mm); (4) đo cao độ mặt trên núi và độ phẳng (lỗ có bị nghiêng không); (5) đo khoảng trống trước chân núi (robot có chỗ đứng không).
- **Dụng cụ:** thước thép/cuộn (±1 mm), thước kẹp (đo Ø lỗ, sâu lỗ), thước thủy (độ phẳng mặt trên núi), máy đo khoảng cách laser (nếu có, ±1 mm).
- **Đo trên CẢ 4 ngọn núi** (nếu tiếp cận được) — luật R07 cho phép vị trí các thành phần sân sai lệch ±25 mm, nhưng **khoảng cách lỗ–chân núi là kích thước nội bộ của một khối núi cứng, không chịu ±25 mm đó** (25 mm là sai số đặt khối núi trên sân, không phải sai số lỗ trong khối). Lấy **giá trị LỚN NHẤT** trong các núi đo được làm đầu vào thiết kế. Nếu chỉ đo được 1 núi (núi tập ở trường), ghi rõ "chưa đo 3 núi còn lại — phải đo thật trước ngày thi".
- **Tiêu chí đạt:** biết khoảng lỗ với sai số ≤ ±2 mm. Quyết định theo lỗ đo được (§1.3 mục 4). **Không cắt/in hàng loạt cho đến khi V-29 đạt.**
- **Bảng đối chiếu (tính lại độc lập từ `computeLiveR01`, dung sai worst-case +3 mm, lỗ danh nghĩa 204,5 mm):**

  | Lỗ (mm) | Cắm cờ: danh nghĩa / worst (mm) | Khóa: danh nghĩa / worst (mm) | Kết luận |
  |---|---|---|---|
  | 195 | 495,5 / 498,5 | 496,8 / 499,8 | ĐẠT (biên worst 1,5 / 0,2) |
  | 200 | 495,5 / 498,5 | 496,8 / 499,8 | ĐẠT |
  | 204,5 | 495,5 / 498,5 | 496,8 / 499,8 | ĐẠT |
  | 206,00 | 496,9 / 499,9 | 498,3 / **501,3** | Cắm cờ ĐẠT, **khóa VƯỢT worst 1,3** |
  | 206,10 | 497,0 / **500,0** (biên) | 498,4 / 501,4 | Cắm cờ đúng biên 500,0; khóa vượt |
  | 207 | 497,9 / 500,9 | 499,2 / 502,2 | **Cả hai VƯỢT worst** |
  | 209 | 499,9 / 502,9 | 501,2 / 504,2 | Vượt |
  | 214 | 504,8 / 507,8 | 506,1 / 509,1 | **Vượt 7,8 / 9,1** |
  | 220 | 510,7 / 513,7 | 512,0 / 515,0 | Vượt 13,7 |

- **Lưu ý cho đội Bot 1 (không phải repo này):** cờ Bot 1 ở lỗ 214 mm là 500,0 mm, biên 0 — nguy hiểm; Bot 1 còn chưa kiểm tra tư thế khóa của mình — cần tính ngay tư thế khóa bằng cùng phương pháp (computeLiveR01 + dung sai +3 mm), và đo V-29 chung với Bot 3.

### 2.4. Bóng "không rõ" (N-P1-20) — sửa ghi chú + thêm 5 s xác minh

- Việc làm theo §1.5: sửa 3 ghi chú sai + `BUILD_NOTES §11.5(a)`; thêm luật sim: mỗi bóng "không rõ" tốn **5 s** xác minh bằng mắt (FIFO dừng, timeline mất 5 s/bóng). **Không sửa dòng chấm `CadViewport.tsx:778`.** Không làm phương án 0đ (trái luật — cấm).
- Tiêu chí đạt: code + ghi chú + BUILD_NOTES nói cùng một quy tắc (bóng cam thật trong Vùng Lửa = +5đ); sim tối đa vẫn là **95đ**, không phải 90đ.

### 2.5. Đồng bộ hồ sơ + dọn số liệu cũ

- **Xuất lại STL c11-1 và c12-1 sau thiết kế mới — KHÔNG in 2 file cũ.** c11-1 vẫn là ống trơn (chưa có vát lõm đáy 6 mm — nay vát sâu 7 mm theo §2.2); c12-1 vẫn là má cũ Lệnh 03 (chưa đồng bộ má mới ±18,35 mm — nay là thiết kế Phương án D). 4 file STL thiếu (C04-5, C06-4, C12-2, C12-3) vẫn chờ đo (C04-5 chờ V-10; C06-4 chờ V-9) hoặc thiết kế lại C12 (C12-2, C12-3) — ghi rõ lý do từng mã trong README §5.2 như Lệnh 04.
- **Sửa mọi chỗ còn ghi số cũ:** L cờ **446,7 mm là gốc cổ tay, không phải điểm kẹp** (lệch lỗ 16,3 mm) — không còn "446" nào trong `src/` (đã đạt ở Lệnh 04, giữ nguyên); sâu lỗ cờ **30 mm → 45 mm** theo luật; **ngưỡng 206,10 mm KHÔNG làm ngưỡng hệ thống** (chỉ là ngưỡng riêng tư thế cắm cờ — ngưỡng hệ là ~204,7 mm, xem §1.3); BUILD_NOTES §9 vẫn giữ số R01 cũ Lệnh 03 ("cờ 487,6 / khóa 495,4, biên khóa 1,6 mm") mà không có trỏ đính chính sang §11 — thêm trỏ đính chính; §11.10 ghi "file cuối 808 dòng" nhưng file thực tế 812 dòng — sửa số đếm dòng.
- **Dọn 2 chuỗi "~0,2 m/s" cũ (N-P2-10):** `PORT_BUDGET` M4 ("~0,2 m/s … ~2,1 s/vòng") và gate V-C2 ("ở ~0,2 m/s") — trái với tốc độ đã chốt **35 mm/s** (~12,6 s/vòng). Sửa theo 35 mm/s.
- **Sửa phương pháp audit (N-P2-09):** số jGear cũ của hội đồng (5,21 / 2,84) là đo hộp bao AABB, không phải đo mesh thật (6,61/6,65 đo tam giác chính xác; khi mở hàm jGear 6,70, không phải 2,84 — bánh răng quay tại chỗ quanh trục của nó, không thể tiến lại gần bóng). Audit cần sửa phương pháp đo khoảng cách thành **tam giác chính xác** và bổ sung raycast đa hướng thay cho raycast 1 hướng + đếm chẵn lẻ (thất bại ở mép tấm có rãnh/lỗ). Tổng cặp xuyên thật là **33, không phải 40** (cặp c01↔c03 là báo giả — 0/64.000 điểm bề mặt đai trong sàn đặc). Chạy lại audit sau khi sửa phương pháp để có tổng cặp thật.
- **Đính chính baseline R3 (N-P2-11):** 2,5 mm (415,6 → 413,1 mm) là hiệu RÒNG của đổi dấu hàm + dời má bóng ra ngoài, không phải chỉ do đổi dấu (đổi dấu riêng trên hình học Lệnh 04 cho 417,1 mm) — ghi đúng trong BUILD_NOTES.
- **R-C4 vi phạm quy tắc 5 mm:** biên worst của tư thế cắm cờ là **1,5 mm với MỌI lỗ ≤ 204,5 mm** (vì dung sai +3 mm đã tính sẵn trong worst; lỗ nhỏ hơn không làm worst nhỏ đi) — quy tắc 5 mm bị vi phạm bởi chính tư thế cắm cờ, không phải chỉ khi lỗ lớn. Lệnh 04 đã "chấp nhận có điều kiện" — chấp nhận đó vẫn để lại vi phạm 5 mm. Phương án sửa: rút ngắn L cờ 3,5 mm (431 → 427,5) cho biên worst 5,0 mm đúng quy tắc (xem §1.3 mục 2).

## 3. KẾT QUẢ KIỂM CHỨNG ĐỘC LẬP LỆNH 04 (baseline — chưa đạt)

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

**Thu: CHƯA ĐẠT** — kẹp không giữ được bóng Ø40 (N-P0-06 tàn dư).
**Thả: CHƯA ĐẠT** — tư thế thả đã đúng, nhưng tay va trạm ở R1 (N-P0-05) và kẹp không giữ được bóng (N-P0-06).
**Điểm thật (đã đính chính): robot 20đ / trận 140đ — chỉ còn cờ cắm đơn (20đ).** Trần sau khi sửa xong kẹp + R1 vẫn là **95đ / 215đ**.
- Cờ cắm đơn = 20đ (40đ đòi cả 3 rãnh đều có ≥1 bóng xanh đã đặt — chưa có bóng nào đặt được khi kẹp hỏng).
- 5 cam = 25đ; R1 = 5đ; R2 = 10đ; R3 = 15đ (tổng robot 95đ; trận 215đ).

**P0 đã đóng ở Lệnh 04 (2):** N-P0-03 (liên động R01 góc dương), N-P0-04 (liên động sàn).
**P0 còn mở (9):** P0-01 (preview chưa chạy thật), P0-02 (DXF/SVG), P0-03 (STL 37/56 + c11-1/c12-1 lỗi thời), P0-05 (video), P0-10 (4 gate), P0-12 (thu), P0-13 (thả), N-P0-05 (R1), N-P0-06 (kẹp).

## 4. LỖI MỚI / TÀN DƯ CHUYỂN SANG LỆNH 05 (theo thứ tự ưu tiên)

### 4.1. P0 còn mở — tàn dư (2)

**N-P0-06 (tàn dư) — Cụm kẹp C12 cần thiết kế lại (nặng nhất).** Xem §2.1 — sửa theo Phương án D ở Lệnh 05.

**N-P0-05 (tàn dư) — Tay va trạm ở tư thế R1.** Xem §2.2 — sửa theo R1-a ở Lệnh 05.

### 4.2. P1 mới (3, từ kiểm chứng Lệnh 04)

| Mã | Nội dung | Sửa ở Lệnh 05 |
|---|---|---|
| N-P1-18 | Con lăn vẫn sượt 0,35 mm ở R1 (đáy vát thật tại Y=15 là 71,2 mm, điểm sượt thật tại Y≈3,7 — số "69,5 mm" của builder sai phương pháp) | R1-a: lùi xe 10 mm đã hết cạ; lùi 55–60 mm + sâu vát đoạn 3 lên 7 mm (§2.2) |
| N-P1-19 | Tư thế cực trị đã kẹp (283, −35°) vẫn có 10 cặp va chạm — liên động sàn chỉ chặn độ dài, không ngăn được tay quét qua dầm/con lăn/trạm ở góc cực trị | Quyết góc S2 tối thiểu cho phép khi đã kẹp (hẹp hơn −35°, vd khoảng −31° — còn biên trên R1 −30,7°) hoặc ghi rõ −35° chỉ là giới hạn cơ khí, không phải tư thế vận hành — và rãnh R1 khi chốt phải tính cả đường quét tới −35° nếu giữ giới hạn này |
| N-P1-20 | Bóng "không rõ" vẫn được +5đ — code chấm theo màu thật, trái ghi chú "không tính điểm" và BUILD_NOTES "tối đa 90" | Quyết theo §1.5: GIỮ code chấm theo màu thật (đúng luật), sửa ghi chú + thêm 5 s xác minh/bóng (§2.4) |

### 4.3. P2 mới (3, từ kiểm chứng Lệnh 04)

| Mã | Nội dung |
|---|---|
| N-P2-09 | Audit báo giả c01↔c03 (0/64.000 điểm bề mặt đai trong sàn đặc) — tổng audit thật là 33 cặp, không phải 40. Sửa phương pháp audit: đo tam giác chính xác + raycast đa hướng (§2.5) |
| N-P2-10 | Còn 2 chuỗi "~0,2 m/s" (PORT_BUDGET M4, gate V-C2) — dọn theo tốc độ chốt 35 mm/s (§2.5) |
| N-P2-11 | Baseline R3 415,6 mm là hiệu ròng đổi dấu + dời má, không phải chỉ đổi dấu (đổi dấu riêng cho 417,1 mm) — ghi đúng trong BUILD_NOTES (§2.5) |

### 4.4. Xuyên nhau còn lại (audit §4 — tổng thật 33 cặp, không phải 40)

- Tư thế vận hành (22 cặp xuyên thật): R1 6 cặp (xem §2.2); pickup gồm c06↔c12 kẹp vs tấm chặn mũi lấn ~1,6 mm theo Y (có từ trước); tư thế đã kẹp (283,−35°) 10 cặp (N-P1-19); R3/Cờ đối chiếu lại từng cặp ở Lệnh 05.
- Phân rã 25%/50%/75% (11 cặp trên đường tách): tiếp xúc trên đường tách (xem lại khe hở tách ở Lệnh 05).
- Lắp ráp: c04↔c05 dốc/puli; c05↔c06 vách làn/đế trạm; c09↔c10 rack ~1,2 mm; c11↔c12; c12↔c13 cột cờ sượt yoke ~0,5 mm — xuyên thật (nhỏ).

### 4.5. Phát hiện phụ từ nghiên cứu Lệnh 05 (ghi lại cho hội đồng)

1. Số jGear của hội đồng là đo AABB, không phải đo mesh thật (5,21 so với 6,61 chính xác; 2,84 so với 6,70 khi mở) — audit cần sửa phương pháp đo (§2.5).
2. Brief quy định rãnh V nhưng code dùng má phẳng (§1.1 mục 4) — Lệnh 05 khôi phục rãnh V.
3. CAD sâu lỗ cờ 30 mm, luật ghi 45 mm — sửa CAD (§1.3 mục 5).
4. Mô hình vát đoạn 3 (phẳng +6 mm) lệch ~1,7 mm so với đo mesh — khi tính rãnh dầm phải đo mesh lại sau khi dựng, không tin mù mô hình (§2.2).
5. Tư thế khóa chặt hơn tư thế cắm cờ 1,4 mm (§1.3) — mọi bot đều phải kiểm tra tư thế khóa, không chỉ tư thế cắm cờ.
6. R-C4 bị vi phạm bởi chính tư thế cắm cờ (biên worst 1,5 mm với mọi lỗ ≤ 204,5) — không phải chỉ khi lỗ lớn (§2.5).

## 5. CÁCH KIỂM (cho hội đồng vòng sau + đội Lệnh 05)

1. **Danh tính (5 dấu):** title App chứa "Mẫu C"; `SPEC_C`/`MODEL_C_MODULES`; cơ chế hút gầm + racetrack + tay 3 đoạn; mã mảnh C01–C14 (`SUB_PARTS_56` = 56 mục); concepts copy `docs/concepts_3_mau.md` §C — diff với master chỉ chạm §C + hàng §7 liên quan + header ghi chú; master không sửa. Mọi tên repo trong hồ sơ phải là `fanroc-bot3` — nếu thấy tên không khớp thì DỪNG LẠI, báo Mi na trước.
2. **Build:** `tsc --noEmit` **0 lỗi**; `vite build` pass; quét import/export 0 lỗi; 2 export Vercel còn nguyên (`sampleBallPathWorld`, `R01_POSE_AUDIT`).
3. **Đo xuyên bằng đo tam giác chính xác (KHÔNG dùng AABB — số jGear cũ đo AABB là sai phương pháp):** đo mesh sau khi thiết kế lại C12 — servo/yoke/má cờ/bánh răng/thân ngón đều ngoài khối bóng Ø40; mục tiêu **0 mm xuyên bóng** (pin +7,73; thanh dọc +1,50; thân S3 +9,61 — xem §2.1); má bóng tiếp tuyến ở trạng thái đóng + chồng lấn cao su ~0,5–1 mm đo thật trên mẫu in thử; kẹp đóng vừa khe trạm 44 mm (41,7 mm); kẹp PHẢI ĐÓNG khi ở trong khe trạm.
4. **Kiểm kẹp V-C4 trước khi in hàng loạt:** kẹp thử **10/10 bóng không rơi/không xoay**; giữ cờ **5/5 lần**; đo lại toàn bộ khoảng cách xuyên bằng đo tam giác chính xác; kiểm tra thanh ngón với thành khe trạm ở tư thế gắp (L = 204,6, nghiêng −30° — xem §2.1).
5. **R1:** tư thế đặt R1 ở d = 55–60 mm (L ≈ 350–359, nghiêng ≈ −26,7°…−26,0°) không còn cặp xuyên với stFront/dầm trước/con lăn; rãnh dầm đã cắt thật trong CAD (có CSG/mesh, không chỉ tham số) và đo lại bằng đo tam giác chính xác; vát đoạn 3 sâu 7 mm, chiều cao ống còn lại ≥ 19 mm.
6. **R01 ở CẢ tư thế cắm cờ VÀ tư thế khóa:** kiểm `computeLiveR01` + đo mesh thật — cất 278,0/281,0; cờ 495,5/498,5 (biên worst 1,5 mm); khóa (433, +11°) 496,8/499,8 (biên worst 0,2 mm); R1 322,5/325,5 (ở d = 0 — đối chiếu lại ở d = 55–60 mm: R01 worst ≈ 374–384 < 500); R2 369,1/372,1; R3 413,1/416,1. **Không được nới lỏng liên động để "cứu" lỗ xa** — phải đo V-29 trước, rồi tính lại tay cờ nếu cần.
7. **Gate đo — thứ tự V-29 trước tiên, rồi V-1, V-C1, V-C2, V-9 (+V-C8), V-C4 — tất cả CHƯA ĐO, ghi rõ "chưa đo — phải đo thật", kế hoạch đo theo nghiên cứu §5:**
   - **V-29 — Khoảng lỗ cờ (TRƯỚC TIÊN):** đo gì / dụng cụ / tiêu chí đạt xem §2.3. Biết lỗ với sai số ≤ ±2 mm.
   - **V-1 — Kích thước board ThingBot:** đo board dài×rộng, 4 lỗ bắt (vị trí + Ø), chiều cao chồng (board + pin + dây), vị trí cổng (USB, nguồn, servo, cảm biến). Dụng cụ: thước kẹp (±0,1 mm), thước thép. Tiêu chí đạt: rãnh gá điều chỉnh ±15 mm ôm được board thật (lỗ bắt trùng ±1 mm, cổng không chạm thành gá). **Chưa đo — phải đo thật** (số hiện tại lấy từ shop online, chưa xác minh).
   - **V-C1 — Hút gầm:** 20 bóng (1 lớp + 2 lớp), hút từ mép đống bóng, robot chạy thẳng vào. Dụng cụ: 20 bóng Ø40 thật, núi thật (hoặc mô hình núi đúng kích thước), đồng hồ bấm giờ. Tiêu chí đạt: **20/20 bóng vào, 0 kẹt**, bánh xe không nhấc > 10 mm, không đẩy bóng văng ra ngoài. Nếu đạt < 20/20 → ghi rõ bóng nào kẹt ở đâu, sửa cửa hút rồi đo lại.
   - **V-C2 — Đọc màu:** 20 bóng lăn qua cảm biến ở tốc độ băng 35 mm/s (10 cam + 10 xanh, trộn lẫn); ghi lại màu cảm biến đọc vs màu thật. Dụng cụ: băng tải thật + cảm biến màu thật + 20 bóng. Tiêu chí đạt: **≥ 19/20 đúng mỗi màu**, hai cảm biến (nếu có 2) đồng thuận ≥ 19/20. Nếu không đạt → **bắt buộc dừng-đọc 0,5 s/bóng** (timeline phải hấp thụ +0,5 s × 8 bóng = 4 s mỗi lượt — vẫn trong dự phòng 40 s) và dùng mắt lái làm phân loại dự phòng (P09 Cách 2).
   - **V-9 + V-C8 — S2 tỉ số 4:1 hay 5:1 (QUYẾT ĐỊNH CHUNG):** V-9 đo mô-men stall thật của MG996R (tay đòn + cân lò xo, hoặc đồng hồ đo mô-men). **Chưa đo — phải đo thật.** V-C8 đo khối lượng thật của tay + kẹp (cân điện tử, tháo tay ra cân; mô hình code ghi 456 g; ngân sách 0,70 kg). **Chưa đo — phải đo thật.** Quyết theo quy tắc §1.4: giữ 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87`; với tay 456 g → stall ≥ **8,05 kg·cm**.
   - **V-C4 — Kiểm định kết cấu (cho C12 mới + rãnh R1):** (1) kẹp thử 10/10 bóng + giữ cờ 5/5 (§2.1); (2) rãnh dầm: vít còn mép ≥ 3 mm, thử uốn 10 N võng ≤ 2 mm (§2.2); (3) thanh ngón cong vs thành khe trạm ở tư thế gắp (§2.1); (4) đo lại toàn bộ khoảng cách xuyên bằng đo tam giác chính xác (không dùng AABB). Tiêu chí đạt: 0 cặp xuyên thật; kẹp 10/10; cờ 5/5; võng ≤ 2 mm.
8. **Mô phỏng:** sim vật lý **chạy thật chuỗi thu → truyền → thả trong 180 s** (không chỉ đọc code); TCS đọc 2 lần + "không rõ" chạy thật (không dead code); còi kẹt chỉ khi bóng thật sự không di chuyển; quy tắc chấm bóng "không rõ" thống nhất theo §1.5 (giữ code chấm theo màu thật + 5 s xác minh/bóng); đếm theo vị trí thật; 2 nút PS2 hiện khi `simPlaying`.
9. **Hồ sơ:** đếm file thật trên đĩa (không tin số README ghi) — STL phải đủ 12 file đo bbox khớp spec Lệnh 05 (c11-1 phải có vát lõm sâu 7 mm, c12-1 phải là thiết kế Phương án D); README 37/56; 4 file thiếu (C04-5, C06-4, C12-2, C12-3) phải có hoặc ghi rõ lý do; bảng R01 hồ sơ đồng bộ tư thế Lệnh 05 + số mesh thật + ngưỡng V-29 mới (~204,7 mm toàn hệ, không phải 206,10 mm).
10. **Audit:** chạy `scripts/audit_cad.ts` bằng tsx **sau khi sửa phương pháp đo thành tam giác chính xác + raycast đa hướng**; §1 max dim err ≤ 0,5 mm; §3 đo mesh thật (đã sửa visibility); §4 liệt kê từng cặp còn lại + phân loại (tiếp xúc thiết kế / xuyên thật / báo giả — tổng thật 33, không phải 40).

## 6. VIỆC CÒN TẮC + ĐIỀU KIỆN DỪNG (chặn Lệnh 06 / chặn cắt-in loạt)

1. **Thiết kế lại C12 theo Phương án D (N-P0-06 tàn dư, gate V-C4)** — P0 nặng nhất; không sửa thì chỉ được cờ 20đ. Dự phòng Phương án A CHỈ khi kiểm kẹp V-C4 của D thất bại. Phương án C cấm làm lại.
2. **Chốt rãnh R1 theo R1-a sau khi đo V-C4** (N-P0-05 tàn dư); vát đoạn 3 sâu 7 mm (N-P1-18); quyết góc S2 tối thiểu khi đã kẹp (N-P1-19).
3. **Đo V-29 trước tiên** (ngưỡng toàn hệ ~204,7 mm; biên khóa chỉ 0,2 mm) rồi chốt L cờ / trần khóa theo công thức §1.3; sửa CAD sâu lỗ 30 → 45 mm.
4. **Quyết S2 4:1/5:1 sau khi đo V-9 + V-C8** (§1.4 — stall thật + khối lượng tay thật).
5. **4 gate P0 chưa đo thật:** V-29, V-1, V-C1, V-C2 — **tất cả CHƯA ĐO**. **Cấm cắt/in loạt tới khi V-29, V-C1, V-C4 đạt.**
6. **Hồ sơ:** xuất lại STL c11-1/c12-1 theo hình học Lệnh 05 (không in 2 file cũ); dọn 2 chuỗi "~0,2 m/s" (N-P2-10); sửa phương pháp audit (N-P2-09); trỏ đính chính BUILD_NOTES §9.
7. **Chưa xác minh chạy thật:** preview/app chưa chạy trên browser/Vercel (P0-01); ông chủ cần deploy lại Bot 3 trên Vercel (tài khoản ltliem89-4995) để xác nhận bản sửa 2 lỗi build.
8. **Chưa đo:** V-3 (động cơ TT thật), V-C9 (CoG Z≤170 mm — code ghi 118 mm là ước tính), V-10/V-C3 (đai ~946 mm)/V-C4/V-C6/V-30/V-C8/M-m.
9. **Điều kiện dừng — KHÔNG cắt laser / in 3D hàng loạt cho đến khi V-29, V-C1, V-C4 đạt;** xuất lại STL c11-1 và c12-1 sau thiết kế mới (không in 2 file cũ); đo R01 thật sau lắp ráp ở cả tư thế cắm cờ và tư thế khóa.
10. **Điểm kỳ vọng sau Lệnh 05 (nếu tất cả đạt): 95đ/215đ** — cờ 20đ (hoặc 40đ nếu đủ 3 bóng xanh 3 rãnh) + R1/R2/R3 + bóng cam. Điểm thật hiện tại 20đ/140đ chỉ là cờ cắm đơn.

---
*Lệnh 05 — đội agent Bot 3, 02/12/2026. Không push git — ông chủ tự up lại từng con. Nghiên cứu: `research_notes/fanroc-robot-design/vong2-bot3/nghien-cuu-lenh05.md`. Kiểm chứng Lệnh 04: `research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh04.md`. Lệnh 04: `docs/lenh-cai-tien-04.md`.*
