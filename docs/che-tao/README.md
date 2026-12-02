# HỒ SƠ CHẾ TẠO — BOT 3 (MẪU C: HÚT GẦM + BĂNG TẢI NGANG + TAY THÒ THỤT 3 ĐOẠN)

- **Bot:** Bot 3 — Mẫu C (mẫu chính) — app Studio "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt"
  — repo `fanroc-bot3` — tài khoản Studio: phuthienle722@gmail.com
- **Ngày làm hồ sơ:** 02/12/2026, trên nền code head `2e1501b` (đã sửa 2 lỗi build Vercel + Lệnh 01/02).
- **Nguồn số duy nhất:** `src/data/thingbotSpecs.ts` (`SPEC_C`, `SUB_PARTS_56`, `MODEL_C_MODULES`,
  `LASER_SHEETS`, `PETG_STL_LIST`, `BOM_ITEMS`, `PORT_BUDGET`, `VERIFICATION_GATES`,
  `ASSEMBLY_STAGES`, `R01_POSE_AUDIT`, `L_MAX_INTERLOCK_TABLE`) + `docs/lenh-cai-tien-02.md` +
  `docs/BUILD_NOTES_BOT3.md` + `concepts_3_mau.md` (§C + §7) +
  `nghien-cuu-cai-tien-nen-tang.md` (CG-1..CG-8).
- **Phạm vi:** chỉ HỒ SƠ CHẾ TẠO cho học sinh làm được ngoài đời thật. Không viết/sửa code app,
  không chấm verdict, không kiểm chứng code.
- **Quy tắc cứng:** không bịa số đo, không bịa giá, không bịa kích thước. Chỗ chưa đo ghi
  "chưa đo — phải đo thật" + dạng tham số. Cua U giữ "chờ quyết", không tự chọn R=25 hay R≈40,
  không dời làn. **CẤM cắt laser / in 3D trước khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).**

## 1. Mục lục hồ sơ

| File | Nội dung |
|---|---|
| [README.md](README.md) | File này — mục lục + đối chiếu 8 cổng CG-1..CG-8 + danh sách chưa đo + chờ quyết |
| [laser/README-laser.md](laser/README-laser.md) | Bảng 7 tấm laser + tấm chưa vẽ + mảnh phẳng thiếu tấm |
| [laser/sheet_c01_1_san-bung.svg](laser/sheet_c01_1_san-bung.svg) | Sàn bụng C01-1 — 240×222, Formex 10 mm, 6 lỗ M3 + 4 ô puli |
| [laser/sheet_c01_4_ma-truoc.svg](laser/sheet_c01_4_ma-truoc.svg) | Hai má trước C01-4 — 260×62, Formex 10 mm, lỗ Ø6,4 + 4 lỗ M3 |
| [laser/sheet_c01_3_dam-vat-tuong-sau.svg](laser/sheet_c01_3_dam-vat-tuong-sau.svg) | Dầm vát C01-3 + tường sau C01-2 — 220×66, Formex 10 mm, 4 lỗ M3 |
| [laser/sheet_c04_1_doc-phieu.svg](laser/sheet_c04_1_doc-phieu.svg) | Dốc + tường dốc + phễu C04-1..3 — 110×140, Formex 10 mm, 4 lỗ M3 |
| [laser/sheet_c07_1_tru-thap.svg](laser/sheet_c07_1_tru-thap.svg) | Hai trụ tháp + giằng chéo C07-1/3 — 140×192, Formex 10 mm, lỗ Ø16 + 4 lỗ M3 |
| [stl/DANH-MUC-PETG.md](stl/DANH-MUC-PETG.md) | Danh mục 11 chi tiết PETG + file STL có/chưa có + lý do |
| [stl/c03-1_loi-con-lan.stl](stl/c03-1_loi-con-lan.stl) | Lõi con lăn C03-1 — Ø34×196, lỗ trục Ø6 |
| [stl/c03-5_goi-truc-con-lan.stl](stl/c03-5_goi-truc-con-lan.stl) | Gối trục con lăn C03-5 ×2 — 10×28×28, lỗ Ø22 (chuẩn 606ZZ, chờ đo thật) |
| [stl/c05-5_puli-20.stl](stl/c05-5_puli-20.stl) | Puli dẫn động C05-5 ×4 — Ø20×40, lỗ trục Ø4 |
| [stl/c09-1_ong-doan-1.stl](stl/c09-1_ong-doan-1.stl) | Ống tay Đoạn 1 C09-1 — 180×44×38, thành 2,5 |
| [stl/c10-1_ong-doan-2.stl](stl/c10-1_ong-doan-2.stl) | Ống tay Đoạn 2 C10-1 — 180×38×32, thành 2,5 |
| [stl/c11-1_ong-doan-3.stl](stl/c11-1_ong-doan-3.stl) | Ống tay Đoạn 3 C11-1 — 180×32×26, thành 2,2 |
| [bom/BOM-gia-that.md](bom/BOM-gia-that.md) | BOM 12 món + tổng phần đã có giá 1.337.000₫ (chưa chốt tổng tuyệt đối) |
| [bom/BOM.csv](bom/BOM.csv) | BOM dạng CSV |
| [lap-trinh-tu-lap.md](lap-trinh-tu-lap.md) | Trình tự lắp 10 bước (mảnh + ốc M3 + dụng cụ + thứ tự + kiểm tra) |
| [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) | Bảng R01 8 tư thế + bảng L_max liên động + mô-men S2 + bảng cổng 4 TT + 5 servo |

## 2. Đối chiếu 8 cổng CG-1..CG-8

| Cổng | Yêu cầu | Trạng thái | Bằng chứng trong hồ sơ này |
|---|---|---|---|
| CG-1 LUẬT | Mọi đề xuất viện dẫn mã luật V4; R01 đo ở mọi tư thế, datum xấu nhất + worst-case + R07 ±25 mm | **CHƯA ĐẠT** | Bảng R01 8 tư thế + L_max + mô-men S2 trong [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) — nhưng số là tính từ công thức code, chưa đo thật; cua U chưa quyết (R=25/R≈40) nên đường băng + sức chứa chưa chốt; biên cắm cờ 20,4 mm < R07 ±25 mm (xem §4). |
| CG-2 SỐ ĐO THẬT | Số chưa đo ghi "chưa đo — phải đo thật" + cách đo + dụng cụ + tiêu chí đạt | **CHƯA ĐẠT** | Danh sách 14 mảnh chưa đo ở §3 (V-29, V-1, V-3, V-9, V-10, V-C1, V-C4...). 4 gate P0 chặn cắt đều CHƯA ĐO THẬT. Không có số bịa trong hồ sơ này. |
| CG-3 CẮT ĐƯỢC | Mọi mảnh phẳng có bản vẽ laser (DXF/SVG) kèm tọa độ lỗ M3, dung sai ±0,5 mm, vật liệu + độ dày | **MỘT PHẦN** | 5/7 tấm có SVG ([laser/](laser/)). Thiếu: tấm cua U (chờ quyết), tấm khay mạch (chưa đo V-1), 3 mảnh phẳng C01-5/C06-1/C06-2 chưa có tấm trong `LASER_SHEETS`. Kerf CHƯA ĐO. Đường bao từng chi tiết trong tấm gộp chưa có trong nguồn chuẩn — cần DXF từ mô hình 3D. |
| CG-4 IN ĐƯỢC | Mọi chi tiết PETG có file STL + danh sách (tên, SL, kích thước, hướng in/support, khổ máy tối thiểu) | **MỘT PHẦN** | 6/11 mục có STL thật ([stl/](stl/)). Thiếu: bánh răng Z48/Z12, pinion S1, thanh răng, cổ hạ 25 mm, cụm kẹp (phức tạp — cần xuất từ CAD), gá/chụp cảm biến + gá servo (chưa đo V-9/V-10). Ống tay 180 mm cần máy ≥200×200 mm. |
| CG-5 MUA ĐƯỢC | BOM có giá thật từng món (tên, SL, kích thước, vật liệu, ốc M3, đơn giá, tổng) | **MỘT PHẦN** | BOM 12 món trong [bom/BOM-gia-that.md](bom/BOM-gia-that.md): 10 món có giá tham khảo VN 2026 trong code, 2 món chưa có giá (cắt laser, mạch ThingBot). Tổng phần đã có giá 1.337.000₫ — **tổng tuyệt đối CHƯA CHỐT**. Giá trong code là giá tham khảo, chưa phải báo giá thật. |
| CG-6 LẮP ĐƯỢC | Trình tự lắp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); lỗ bắt khớp nhau; không có bước "lắp không được" | **MỘT PHẦN** | 10 bước trong [lap-trinh-tu-lap.md](lap-trinh-tu-lap.md), đã tách riêng C09/C10/C11/C12. Chưa kiểm chứng khi lắp thật. Đối chiếu lỗ bắt 2 mặt mới làm được một phần: tấm C01-1 chỉ ghi 6 lỗ M3 trong khi bước 1 ghi 20 ốc; lỗ trên chi tiết PETG và tấm C05/C06/C14 chưa có bản vẽ đầy đủ. |
| CG-7 CHẠY ĐƯỢC | Chuỗi hút → truyền → phân loại → thả chứng minh bằng phép thử vật lý với bóng thật (V-C1 20/20, V-C2 ≥19/20, V-C3 kẹt 0/20, V-C4 10/10, V-30 5/5) | **CHƯA ĐẠT** | Chưa có phép thử thật nào được làm. Hồ sơ này chỉ ghi tiêu chí đạt bằng số + cách thử cho từng phép (V-C1..V-C7, V-30, V-C8, V-C9, V-35) trong các file liên quan — kết quả thử phải bổ sung sau khi đo. |
| CG-8 KIỂM ĐƯỢC | Bảng kiểm R01 ở mọi tư thế (số đo từ mô hình thật + biên an toàn) + bảng cổng (đúng 4 TT + 5 servo, S5 dự phòng) + bảng tự kiểm tra 24 mục ở phụ lục luật V4 | **MỘT PHẦN** | Bảng R01 8 tư thế + bảng cổng trong [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) — số R01 tính từ công thức code, chưa đo mesh 3D/robot thật. **Bảng tự kiểm tra 24 mục luật V4 chưa có trong hồ sơ này** (không có trong nguồn chuẩn đã đọc) — cần bổ sung từ phụ lục luật V4. |

**Kết luận chung:** hồ sơ chế tạo đạt mức **MỘT PHẦN** — đủ để học sinh bắt đầu chuẩn bị vật tư
và in/cắt các chi tiết đã chốt, nhưng **CHƯA ĐỦ để cắt/in toàn bộ robot**: còn 14 mảnh chưa đo,
3 mảnh chờ quyết cua U, 2 món chưa có giá, kerf chưa đo, và chưa có phép thử thật nào.
Cấm cắt/in loạt trước khi đo xong 4 gate P0.

## 3. "Chưa đo — phải đo thật" (14 mảnh + các gate)

### 3.1. 14 mảnh CHƯA ĐO trong bảng 56 mảnh (Lệnh 02 §3)

| Mã mảnh | Chi tiết | Chặn bởi | Cách đo / tiêu chí đạt |
|---|---|---|---|
| C02-1 | Bánh xe Ø65 ×2 — vị trí trục Y | V-3 | Đo vị trí Y thật trên khung lắp (thước/kẹp, sai số ≤1 mm); rộng tổng 292, biên worst 5 mm, không nới bánh ra ngoài thêm |
| C02-2 | Gá động cơ TT ×2 | V-3 | Đo L×W×H, trục, mẫu lỗ trên động cơ thật trong KIT (số chuẩn 70×22×18 mm, trục Ø5,4 mm chỉ tham khảo); gá để rãnh điều chỉnh, không khoan cố định trước V-3 |
| C02-3 | Trục bánh + khớp nối ×2 | V-3 | Đo theo trục động cơ thật; ghi Ø trục + chiều dài vào BOM |
| C03-6 | Dây đai M3 | V-3 (sau lắp) | Đo chiều dài thực trên cụm lắp sau khi dời dầm/puli (thước dây, ≤1 mm); đai chạy khe trái ngoài dầm, không xuyên dầm |
| C04-4 | Khía chống lăn ngược trên dốc | V-C1 | Vẽ khía dạng tham số (tạm 1,5 mm); chốt kích thước sau thử V-C1 với bóng thật; tiêu chí: bóng không lăn ngược khi con lăn dừng (20/20 bóng vào rãnh, kẹt 0) |
| C04-6 | Chụp che sáng cảm biến | V-10 | Đo kích thước module GY-31 thật; chụp không che mắt đọc, không chạm bóng qua |
| C05-7 | Motor M4 + gá | V-3 | Đo kích thước TT thật; gá theo số đo thật, không khoan cố định trước V-3 |
| C06-4 | Gá servo S4 | V-9 | Đo kích thước SG90 thật + kiểm tra 180°/360° trước khi cắt gá |
| C08-4 | Gá servo S2 (MG996R) | V-9 | Đo kích thước MG996R thật; gá trong khe trụ X 156–196, Y 218–256, Z 152–192 |
| C09-4 | Servo S1 (MG996R) + gá | V-9 | Đo MG996R thật trước khi cắt gá; S1 tâm X=170 |
| C12-2 | Rãnh V kép (Ø40 / Ø10) — độ sâu | V-C4 | Đo độ sâu rãnh V khi vẽ + thử gắp trạm 10/10; tiêu chí: tiếp xúc dưới xích đạo (tự khóa) hoặc chứng minh giữ được bằng ma sát |
| C12-4 | Servo S3 (SG90) + gá | V-9 | Đo SG90 thật trước khi cắt gá; lực kẹp ~12 N |
| C14-1 | Khay mạch + rãnh trượt ±15 mm | V-1 | Đo L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng trên mạch thật; không khoan lỗ cố định trước V-1 |
| C14-2 | Pin 2 cell 18650 + khay pin | V-C9 | Đo cell thật, ghi tọa độ pin/mạch vào bản vẽ; kiểm CoG Z ≤170 mm sau khi lắp pin/mạch |

### 3.2. Các phép đo/thử còn lại (theo `VERIFICATION_GATES` + §C.7)

| Mã | Nội dung | Mức | Tiêu chí đạt | Chặn cắt? |
|---|---|---|---|---|
| V-29 | Đo vị trí lỗ cờ thật trên cả 4 núi (9 hạng) | P0 | Lỗ 195–214 mm vuông góc, Ø45, sâu ≥30 mm; nếu >237 mm PHẢI tính lại toàn bộ tay cờ | CÓ |
| V-1 | Đo kích thước thật mạch ThingBot | P0 | Khay rãnh trượt 30 mm (±15 mm); KHÔNG khoan lỗ cố định trước khi đo xong | CÓ |
| V-C1 | Thử hút gầm với đống 20 bóng | P0 | 20/20 bóng vào rãnh, kẹt 0, không lăn ngược, xe không bênh bánh >10 mm | CÓ |
| V-C2 | Thử đọc màu FIFO trên 20 bóng lăn liên tục | P0 | ≥19/20 đúng mỗi màu, 2 lần đọc đồng ý ≥19/20; trượt → dừng-đọc 0,5 s/bóng | CÓ |
| V-2/V-3 | Đo điện áp cổng TT ở 8,4 V & kích thước TT thật | P0 | Chốt nhánh tốc độ A (0,58 m/s) hay B (0,44 m/s) và chốt lỗ gá TT | CÓ |
| V-9 | Đo kích thước & stall thật MG996R/SG90 | P1 | Nếu stall MG996R <9,4 kg·cm → BẮT BUỘC tăng giảm tốc S2 lên 5:1 | Không |
| V-C3 | Thử mockup cua U băng tải (CHỜ DUYỆT R=25, Y=210) | P1 | 0/20 bóng kẹt/văng ở cua; trượt → đổi băng thẳng 5–6 bóng | Không |
| V-C4 | Thử gắp bóng Ø40 ở trạm chờ bằng ngón ngắn ≤30 mm | P1 | 10/10 lần gắp chắc, không lệch hàng đợi; KHÔNG dài ngón quá 36 mm | Không |
| V-C6 | Đo võng đầu tay & độ trượt mẫu in PETG | P1 | Võng ≤5 mm ở R3; lệch ngang ≤7,5 mm ở cờ; trượt êm không kẹt ở khe 0,50 mm/bên | Không |
| V-C8/V-C9 | Cân tay+kẹp & đo CoG Z + phanh êm | P1 | Tay+kẹp ≤0,70 kg (khuyến nghị ≤0,60 kg), CoG Z ≤170 mm, không lật khi phanh ≤2 m/s² | Không |
| V-30 | Thử cắm cờ 5/5 trên núi thật | P0 | 5/5 lần đế Ø30 lọt lỗ Ø45, cột nghiêng ≤26,6° (đạt ≤45° luật) | Không |
| V-10 | Chuẩn TCS3200 tĩnh (làm chuẩn trước V-C2) | P1 | Bóng đứng yên ≥19/20 đúng mỗi màu | Không |
| V-C5/V-C7/V-35 | Đặt rãnh 5/5 mỗi rãnh; giữ/nhả cờ 5/5; hút 20 bóng liên tục kẹt 0 | P1 | Theo §C.7 / nghiên cứu nền §C.3 | Không |

## 4. "Chờ ông chủ quyết" — CUA U (3 mảnh)

| Mã mảnh | Chi tiết | Vấn đề chờ quyết |
|---|---|---|
| C05-1 | Băng tải racetrack | Bán kính cua + tâm cua: **R=25 hay R≈40** — 2 làn tâm X=120/170 cách nhau 50 mm → bán kính đường tâm cua bắt buộc = 25 mm; số "~40 mm" trong §C.3 không thể đúng cùng lúc với vị trí 2 làn |
| C05-2 | Sàn cua U | Kích thước theo R chốt; với R=25 + tâm Y=230 thì mép ngoài Y=277 mm > khung Y≤260 (vượt 17 mm) |
| C05-3 | Vách cua U | Cao ≥45 mm, dẫn liên tục quanh cua; nếu R=25 thì mép trong r=3 mm (gần như góc nhọn) là điểm phải thử kẹt V-C3 |

**Phương án khuyến nghị — ghi rõ là "đề xuất chờ duyệt", KHÔNG phải số chốt:** chấp nhận **R=25,
dời tâm cua về Y≈210–213** (mép ngoài Y=257–260, vừa khung; tổng đường đi ~419,5 mm, ~10,5 chỗ
bóng; làn 1 ngắn còn 83 mm, làn 2 còn 153 mm; sức chứa vận hành 8 bóng vẫn đủ nhưng đệm chỉ còn
~2,5 chỗ trống). Phương án còn lại (nới 2 làn ra 80 mm để được R~40) đổi nhiều tọa độ nhất,
không khuyến nghị. **Studio KHÔNG tự chọn, không tự dời làn, không tự sửa §C.3.**
Dù ông chủ chọn cách nào, §C.3 phải sửa theo: ghi R chốt, sửa tâm cua, sửa tổng đường đi
(~454 mm nếu giữ tâm Y=230, hoặc ~420 mm nếu dời tâm về Y≈210–213), sửa sức chứa, và ghi rõ
mép trong r=3 mm (nếu R=25) là điểm cần thử kẹt V-C3.
**Phép quyết định: V-C3** — 20 bóng qua đường đua đầy đủ, kẹt 0/20 mới được giữ thiết kế racetrack;
trượt → chuyển sang băng tải thẳng + sức chứa 5–6 bóng.

## 5. Độ phủ hồ sơ trên 56 mảnh (39 CHỐT / 14 CHƯA ĐO / 3 CHỜ QUYẾT)

### 5.1. Đếm tổng

| Loại hồ sơ | Số mảnh | Ghi chú |
|---|---|---|
| Có file SVG tấm laser (khung tấm + tọa độ lỗ theo `LASER_SHEETS`) | 9 | C01-1, C01-2*, C01-3, C01-4, C04-1*, C04-2*, C04-3*, C07-1*, C07-3* (* = trong tấm gộp, đường bao từng chi tiết chưa có trong nguồn chuẩn — cần DXF từ mô hình 3D) |
| Có file STL thật | 6 | C03-1, C03-5**, C05-5, C09-1***, C10-1***, C11-1*** (** lỗ Ø22 theo chuẩn catalogue 606ZZ, chờ đo thật; *** ống hộp đầy đủ, nhưng rãnh rack/cáp, thanh răng, cổ hạ chưa có trong STL — xem stl/DANH-MUC-PETG.md) |
| Mua sẵn, có trong BOM (tên + SL + giá hoặc "chưa có giá") | 10 | C02-1, C02-3, C03-2, C03-4, C03-6†, C13-1, C13-2, C13-3, C14-2†, C14-3 († = trong BOM nhưng kích thước/vị trí chưa đo) |
| **Tổng có tài liệu chế tạo dạng file (SVG/STL/BOM)** | **25 / 56** | |
| **Chưa có file chế tạo nào** | **31 / 56** | Xem §5.2 |

### 5.2. 31 mảnh chưa có file chế tạo nào

| Mã mảnh | Chi tiết | Lý do / cần gì |
|---|---|---|
| C01-5 | Mép vát bụng trước 30° | Chưa có tấm trong `LASER_SHEETS` — xác nhận cách cắt/vát với Studio |
| C02-2 | Gá động cơ TT ×2 | CHƯA ĐO (V-3) — đo TT thật rồi vẽ STL |
| C03-3 | Cánh gạt con lăn ×8 | Bề dày/bề rộng gờ chưa ghi — xuất từ CAD |
| C04-4 | Khía chống lăn ngược | Tham số tạm 1,5 mm — chốt sau thử V-C1 |
| C04-5 | Cụm TCS3200 + gá | CHƯA ĐO (V-10) — đo GY-31 thật rồi vẽ STL |
| C04-6 | Chụp che sáng cảm biến | CHƯA ĐO (V-10) — như trên |
| C05-1 | Băng tải racetrack | CHỜ QUYẾT cua U (R=25 hay R≈40) |
| C05-2 | Sàn cua U | CHỜ QUYẾT cua U |
| C05-3 | Vách cua U | CHỜ QUYẾT cua U |
| C05-4 | Vách rãnh làn 1/2 | Trong tấm sheet_c05_u — CHỜ QUYẾT cùng tấm |
| C05-6 | Nắp khay mica trong | Trong tấm sheet_c05_u — CHỜ QUYẾT cùng tấm |
| C05-7 | Motor M4 + gá | CHƯA ĐO (V-3) |
| C06-1 | Đế trạm chờ | Chưa có tấm trong `LASER_SHEETS` |
| C06-2 | Vách trạm chờ | Chưa có tấm trong `LASER_SHEETS` |
| C06-3 | Ngón chặn S4 | CHƯA ĐO (V-9, cùng mục STL với C06-4) |
| C06-4 | Gá servo S4 | CHƯA ĐO (V-9) |
| C07-2 | Đế tay / gối ổ trục | Không có trong `PETG_STL_LIST`; kích thước đầy đủ chưa ghi |
| C08-1 | Bánh bị động Z48 | Phức tạp — cần xuất từ CAD (biên dạng răng chưa ghi) |
| C08-2 | Pinion S2 Z12 | Phức tạp — cần xuất từ CAD |
| C08-3 | Hộp số + nắp hộp số | Không có trong `PETG_STL_LIST` — cần xuất từ CAD |
| C08-4 | Gá servo S2 (MG996R) | CHƯA ĐO (V-9) |
| C09-2 | Pinion S1 r=14 + khớp thanh răng | Bánh răng — cần xuất từ CAD |
| C09-3 | Cáp đồng bộ 2:1 + 2 puli | Chiều dài cáp + Ø puli chưa ghi |
| C09-4 | Servo S1 (MG996R) + gá | CHƯA ĐO (V-9) |
| C10-2 | Thanh răng Đoạn 2 | Biên dạng răng + chiều dài chưa ghi — xuất từ CAD |
| C11-2 | Cổ tay hạ 25 mm | Kích thước đầy đủ chưa ghi — xuất từ CAD |
| C12-1 | Ngón kẹp trái/phải ×2 | Phức tạp — cần xuất từ CAD |
| C12-2 | Rãnh V kép (Ø40/Ø10) | CHƯA ĐO (V-C4) — độ sâu rãnh V |
| C12-3 | Chiều rộng toàn cụm kẹp | Phức tạp — cần xuất từ CAD (cùng cụm kẹp C12-1) |
| C12-4 | Servo S3 (SG90) + gá | CHƯA ĐO (V-9) |
| C14-1 | Khay mạch + rãnh trượt ±15 mm | CHƯA ĐO (V-1) — tấm laser chưa vẽ |

## 6. Mâu thuẫn / điểm mở còn lại (đã phát hiện khi làm hồ sơ — cần xác minh, không tự sửa)

| # | Vấn đề | Nguồn mâu thuẫn | Ảnh hưởng |
|---|---|---|---|
| 1 | Chiều dài sàn bụng: 222 mm hay 260 mm? | `LASER_SHEETS` + `SUB_PARTS` ghi 240×222; bảng §3 Lệnh 02 ghi 240×260 | Tấm C01-1 — xác nhận với Studio trước khi cắt |
| 2 | Lỗ Ø16 "lắp bạc đạn 606ZZ" trên tấm C07-1 | Bạc đạn 606ZZ chuẩn có Ø ngoài 22 mm — lỗ Ø16 không lắp được ổ Ø22 | Trụ tháp C07-1 — xác minh: Ø16 là lỗ trục hay ổ bi lắp bằng gá khác? Không tự sửa thành Ø22 |
| 3 | Số lỗ M3 trên tấm C01-1 (6) ít hơn số ốc bước lắp 1 (20× M3×16) | `LASER_SHEETS` vs `ASSEMBLY_STAGES` | Đối chiếu lỗ bắt 2 mặt (P0-11) trước khi cắt |
| 4 | Khung tấm C01-4 (260×62) không khớp kích thước từng má (Y 0–36, Z 24–72) | `LASER_SHEETS` vs `SUB_PARTS` | Đường bao từng má cần DXF từ mô hình 3D |
| 5 | Giá động cơ TT 32.000₫/cái (b05) — chưa rõ đã gồm 2 bánh Ø65 chưa; TT chỉ bán trong KIT 2.999.000₫ theo nghiên cứu 30/11/2026 | `BOM_ITEMS` vs nghiên cứu ThingBot | Xác nhận giá mua lẻ/mua kit trước khi mua |
| 6 | Giá mạch ThingBot chưa có trong BOM; nghiên cứu cũ ghi 959.000₫ (30/11/2026) | `BOM_ITEMS` (null) vs nghiên cứu ThingBot | Xác nhận lại giá hiện tại; chưa đưa vào tổng |
| 7 | Mô-men S2 mang cờ 80 g ở tư thế cắm cờ: 4,29–4,30 kg·cm > giới hạn làm việc 3,76 kg·cm (nếu stall thật = 9,4) | Lệnh 02 §4.4 + `computeLiveR01` | Đo stall thật V-9; nếu stall <9,4 thì bắt buộc lên giảm tốc 5:1 |
| 8 | Biên worst cắm cờ 20,4 mm < dung sai sân R07 ±25 mm | Bảng R01 + nghiên cứu nền §A.1 | Cắm cờ có điều kiện: V-29 + căn vuông góc chân núi |
| 9 | Số đo R01 trong hồ sơ này tính từ công thức code, chưa đo mesh 3D/robot thật | `R01_POSE_AUDIT` vs `audit_cad.ts` (chưa chạy) | Chạy `audit_cad.ts` + đo thật sau lắp rồi cập nhật bảng R01 |
| 10 | Bảng tự kiểm tra 24 mục luật V4 chưa có trong hồ sơ này | Lệnh 02 §2 CG-8 | Bổ sung từ phụ lục luật V4 |

## 7. Thứ tự việc cần làm tiếp (đề xuất)

1. **Ông chủ quyết cua U (R=25 hay R≈40)** — chặn 3 mảnh C05-1/2/3 + tấm sheet_c05_u.
2. **Đo 4 gate P0 chặn cắt:** V-29 (lỗ cờ 9 hạng), V-1 (mạch ThingBot), V-C1 (hút gầm 20/20),
   V-C2 (đọc màu ≥19/20) — xong mới được cắt laser / in 3D loạt.
3. **Xác minh 4 mâu thuẫn #1–#4** (sàn 222/260, lỗ Ø16/606ZZ, 20 ốc vs 6 lỗ, khung tấm C01-4)
   với Studio trước khi cắt.
4. **Đo V-3 + V-9** (kích thước TT/servo thật + stall MG996R) — chặn cắt gá động cơ/gá servo
   và quyết định giữ 4:1 hay lên 5:1 cho S2.
5. **Lấy báo giá thật:** công cắt laser (b03) + mạch ThingBot (b08) + xác nhận giá TT/bánh (b05)
   — xong mới chốt tổng BOM tuyệt đối.
6. **Xuất CAD → STL** cho 7 chi tiết phức tạp (Z48/Z12, pinion S1, thanh răng, cổ hạ, cụm kẹp,
   cánh gạt) + DXF đường bao từng chi tiết trong các tấm gộp.
7. **Làm các phép thử** V-C3 (cua U 20 bóng), V-C4 (gắp trạm 10/10), V-C6 (võng ≤5 mm),
   V-C8 (cân tay+kẹp), V-C9 (CoG Z), V-30 (cắm cờ 5/5) — cập nhật hồ sơ theo kết quả thật.
