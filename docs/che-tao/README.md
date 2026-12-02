# HỒ SƠ CHẾ TẠO — BOT 3 (MẪU C: HÚT GẦM + BĂNG TẢI NGANG + TAY THÒ THỤT 3 ĐOẠN)

- **Bot:** Bot 3 — Mẫu C (mẫu chính) — app Studio "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt"
  — repo `fanroc-bot3` — tài khoản Studio: phuthienle722@gmail.com
- **Ngày làm hồ sơ:** 02/12/2026, trên nền code head `2e1501b` (đã sửa 2 lỗi build Vercel + Lệnh 01/02).
  **Cập nhật Lệnh 03 (02/12/2026, agent hồ sơ):** 7/7 tấm laser có SVG + DXF, 11/11 mục PETG
  có STL (3 mục còn CHƯA ĐẠT), BOM đồng bộ 12/12 món, bảng R01 theo L cờ 431 (điểm kẹp),
  cua U R=25 ĐÃ CHỐT, đối chiếu lỗ M3 + bảng khối lượng mới.
  **Đồng bộ cuối Lệnh 03 (02/12/2026):** khớp S1/S2 đồng trục xong (N-P0-01/N-P0-02) theo
  số cuối của agent xây dựng (`BUILD_NOTES_BOT3.md` §10.1–10.2, build pass); pinion S1
  (C09-2) đã có STL; độ phủ **37/56**; bảng R01 hiệu chỉnh +11 mm (mép sau nhất nay là
  bích S2 Y=271 — `computeLiveR01` hardcode 260, cần sửa code).
  **Cập nhật Lệnh 05 (02/12/2026, agent hồ sơ):** C12 thiết kế lại theo Phương án D
  (1 hàm động cong + 1 hàm cố định V-block, 0 mm xuyên bóng) + R1-a (lùi xe 55 mm,
  rãnh dầm 40 mm cắt thật, vát đoạn 3 sâu 7 mm, KHÔNG cắt rãnh stFront) + V-29
  ngưỡng toàn hệ **204,7 mm** + lỗ cờ sâu **45 mm** + S2 vận hành **−31°…+15°**
  (giữ 4:1 theo quy tắc quyết, xem §3.2) + khe trạm nới **44→50 mm** + bóng
  "không rõ" tính điểm theo màu thật, mỗi bóng tốn **5 s** xác minh bằng mắt
  (sim tối đa **95đ**); **xuất lại STL c11-1 (vát lõm 7 mm) và c12-1 (Phương án D)
  — KHÔNG in 2 file cũ**; độ phủ vẫn **37/56** (C12-2/C12-3 nay có lý do mới theo
  Phương án D, xem §5.2); **2 vấn đề cổng S4 chờ quyết Lệnh 06/hội đồng** (xem §8
  mục 6 mới).
  **Cập nhật Lệnh 06 (02/12/2026, agent xây dựng):** cổng S4 tay xoay ĐÃ BỎ — cổng
  TRƯỢT ĐỨNG + cam Ø45 nâng 45 mm, trục cam dời sang TRÁI (140,66,121) né puli đồng bộ
  (audit 4 vòng: 0 va chạm cổng mới ở tư thế vận hành); S3 dời +15 mm theo +X, 4 má V cờ
  dời −4,09 mm theo z (z=−16,09); đệm kẹp 15 mm (d=27) rút toàn bộ bảng L 15 mm —
  L cờ **416** (điểm kẹp), khóa **418**, R1 **339,7**/−26,3°, R2 **304,8**, R3 **341,4**,
  FIRE mới **337,5**/−26,5° (bóng Y=−80, Z=25); đường thả waypoint W0→W3 (thu L trước
  rồi nghiêng); xuất lại STL c11-1 (200,0×32,0×26,0, +tấm đệm C11-3), c12-1
  (68,4×36×43, Phương án D + S3 +15X), c06-3 (106,5×45,0×110,0, cổng trượt mới) —
  **KHÔNG in 3 file cũ**; độ phủ **38/57** (thêm C11-3, xem §5); tiếp xúc cam→tấm
  follower + độ cứng trụ ray CHƯA CHỐT (bench V-C4 T2).
- **Nguồn số duy nhất:** `src/data/thingbotSpecs.ts` (`SPEC_C`, `SUB_PARTS_56`, `MODEL_C_MODULES`,
  `LASER_SHEETS`, `PETG_STL_LIST`, `BOM_ITEMS`, `PORT_BUDGET`, `VERIFICATION_GATES`,
  `ASSEMBLY_STAGES`, `R01_POSE_AUDIT`, `L_MAX_INTERLOCK_TABLE`) + `docs/lenh-cai-tien-02.md` +
  `docs/BUILD_NOTES_BOT3.md` + `docs/VERIFICATION_BOT3.md` + `concepts_3_mau.md` (§C + §7) +
  `nghien-cuu-cai-tien-nen-tang.md` (CG-1..CG-8).
- **Phạm vi:** chỉ HỒ SƠ CHẾ TẠO cho học sinh làm được ngoài đời thật. Không viết/sửa code app,
  không chấm verdict, không kiểm chứng code.
- **Quy tắc cứng:** không bịa số đo, không bịa giá, không bịa kích thước. Chỗ chưa đo ghi
  "chưa đo — phải đo thật" + dạng tham số. **Cua U R=25, tâm Y=210 ĐÃ CHỐT (ông chủ 02/12/2026)
  — không tự đổi R hay dời làn. L cờ = 416 mm đo tới ĐIỂM KẸP (Lệnh 06 rút 15 mm theo
  đệm; số 446,7 mm là L tới gốc cổ
  tay, SAI nếu dùng làm L — đã sửa mọi chỗ trong hồ sơ còn dùng 446,7 làm L). S2 giữ 4:1,
  CHỜ V-9 + V-C8 (quy tắc quyết Lệnh 05: giữ 4:1 khi và chỉ khi
  `0,4·stall ≥ 4,90·m_tay + 0,87` — với tay 456 g thì stall ≥ **7,76 kg·cm**;
  đính chính: nghiên cứu Lệnh 05 ghi 8,05 là SAI SỐ HỌC, tương ứng tay ~480 g —
  lấy CÔNG THỨC làm chuẩn, không lấy 8,05).**
  **CẤM cắt laser / in 3D trước khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).**

## 1. Mục lục hồ sơ

| File | Nội dung |
|---|---|
| [README.md](README.md) | File này — mục lục + đối chiếu 8 cổng CG-1..CG-8 + danh sách chưa đo + mâu thuẫn |
| [laser/README-laser.md](laser/README-laser.md) | Bảng 7 tấm laser + tấm cấm cắt + mảnh phẳng thiếu tấm + hình dạng cua U R=25 |
| [laser/sheet_c01_1_san-bung.svg](laser/sheet_c01_1_san-bung.svg) + [sheet_c01_1.dxf](laser/sheet_c01_1.dxf) | Sàn bụng C01-1 — 240×222, Formex 10 mm, 6 lỗ M3 + 4 ô puli |
| [laser/sheet_c01_4_ma-truoc.svg](laser/sheet_c01_4_ma-truoc.svg) + [sheet_c01_4.dxf](laser/sheet_c01_4.dxf) | Hai má trước C01-4 — 260×62, Formex 10 mm, lỗ Ø6,4 + 4 lỗ M3 |
| [laser/sheet_c01_3_dam-vat-tuong-sau.svg](laser/sheet_c01_3_dam-vat-tuong-sau.svg) + [sheet_c01_3.dxf](laser/sheet_c01_3.dxf) | Dầm vát C01-3 + tường sau C01-2 — 220×66, Formex 10 mm, 4 lỗ M3 |
| [laser/sheet_c04_1_doc-phieu.svg](laser/sheet_c04_1_doc-phieu.svg) + [sheet_c04_1.dxf](laser/sheet_c04_1.dxf) | Dốc + tường dốc + phễu C04-1..3 — 110×140, Formex 10 mm, 4 lỗ M3 |
| [laser/sheet_c05_u.svg](laser/sheet_c05_u.svg) + [sheet_c05_u.dxf](laser/sheet_c05_u.dxf) | Vách rãnh + nắp mica + sàn cua U C05-2..4/6 — 196×170, Mica 5 mm, R=25 ĐÃ CHỐT, cấm cắt tới khi V-C3 đạt (MỚI Lệnh 03) |
| [laser/sheet_c07_1_tru-thap.svg](laser/sheet_c07_1_tru-thap.svg) + [sheet_c07_1.dxf](laser/sheet_c07_1.dxf) | Hai trụ tháp + giằng chéo C07-1/3 — 140×192, Formex 10 mm, lỗ Ø16 + 4 lỗ M3 |
| [laser/sheet_c14_1.svg](laser/sheet_c14_1.svg) + [sheet_c14_1.dxf](laser/sheet_c14_1.dxf) | Khay mạch C14-1 — 76×110, Mica 5 mm, 4 rãnh trượt 30×3,4 mm, cấm cắt tới khi V-1 xong (MỚI Lệnh 03) |
| [laser/DOI-CHIEU-LO-M3.md](laser/DOI-CHIEU-LO-M3.md) | Đối chiếu lỗ bắt M3 hai mặt (P0-11): 26 lỗ + 4 rãnh có trên bản vẽ so với 83 ốc — 53 ốc chưa có lỗ đối chiếu (MỚI Lệnh 03) |
| [laser/gen_dxf_bot3.py](laser/gen_dxf_bot3.py) | Script sinh 7 file DXF từ đúng số `LASER_SHEETS` (MỚI Lệnh 03) |
| [stl/DANH-MUC-PETG.md](stl/DANH-MUC-PETG.md) | Danh mục 11 chi tiết PETG + file STL có/chưa có + lý do |
| [stl/c03-1_loi-con-lan.stl](stl/c03-1_loi-con-lan.stl) | Lõi con lăn C03-1 — Ø34×196, lỗ trục Ø6 |
| [stl/c03-5_goi-truc-con-lan.stl](stl/c03-5_goi-truc-con-lan.stl) | Gối trục con lăn C03-5 ×2 — 10×28×28, lỗ Ø22 (chuẩn 606ZZ, chờ đo thật) |
| [stl/c04-6_chup-che-sang.stl](stl/c04-6_chup-che-sang.stl) | Chụp che sáng TCS3200 C04-5/6 — 26×40×38, hộp mở đáy, CHƯA ĐẠT chờ V-10 (MỚI Lệnh 03) |
| [stl/c05-5_puli-20.stl](stl/c05-5_puli-20.stl) | Puli dẫn động C05-5 ×4 — Ø20×40, lỗ trục Ø4 |
| [stl/c06-3_ngon-chan-S4.stl](stl/c06-3_ngon-chan-S4.stl) | Ngón chặn S4 + gá SG90 C06-3/4 — KHỐI BAO 44×24×16, CHƯA ĐẠT chờ V-9, KHÔNG IN (MỚI Lệnh 03) |
| [stl/c08-1_banh-rang-Z48.stl](stl/c08-1_banh-rang-Z48.stl) | Bánh răng bị động S2 Z48 C08-1 — Ø62,5×8, lỗ trục Ø6 (MỚI Lệnh 03) |
| [stl/c08-2_pinion-Z12.stl](stl/c08-2_pinion-Z12.stl) | Pinion chủ động S2 Z12 C08-2 — Ø17,5×8, chưa có lỗ spline (MỚI Lệnh 03) |
| [stl/c09-1_ong-doan-1.stl](stl/c09-1_ong-doan-1.stl) | Ống tay Đoạn 1 C09-1 — 180×44×38, thành 2,5 |
| [stl/c10-1_ong-doan-2.stl](stl/c10-1_ong-doan-2.stl) | Ống tay Đoạn 2 C10-1 — 180×38×32, thành 2,5 |
| [stl/c11-1_ong-doan-3.stl](stl/c11-1_ong-doan-3.stl) | Ống tay Đoạn 3 C11-1 — 180×32×26, thành 2,2 |
| [stl/c12-1_cum-kep.stl](stl/c12-1_cum-kep.stl) | Cụm kẹp 2 ngón rãnh V kép C12-1..3 — 42×40×44, rãnh V tạm chờ V-C4 (MỚI Lệnh 03) |
| [stl/gen_stl_bot3.py](stl/gen_stl_bot3.py) | Script sinh 5 file STL mới từ đúng số `PETG_STL_LIST` (MỚI Lệnh 03) |
| [bom/BOM-gia-that.md](bom/BOM-gia-that.md) | BOM 12 món + tổng phần đã có giá 1.337.000₫ (chưa chốt tổng tuyệt đối) — đã đối chiếu 12/12 món với code (Lệnh 03) |
| [bom/BOM.csv](bom/BOM.csv) | BOM dạng CSV (đồng bộ hoàn toàn với `BOM_ITEMS`) |
| [bom/KHOI-LUONG.md](bom/KHOI-LUONG.md) | Bảng khối lượng 14 module (tổng 2.384 g) + tay/kẹp 456 g + lệch 17 g với vòng 1 + điều kiện S2 5:1 (MỚI Lệnh 03) |
| [lap-trinh-tu-lap.md](lap-trinh-tu-lap.md) | Trình tự lắp 10 bước (mảnh + ốc M3 + dụng cụ + thứ tự + kiểm tra) — bước 5/6 ĐÃ ĐỒNG BỘ đồng trục S1/S2 (đồng bộ cuối Lệnh 03) |
| [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) | Bảng R01 8 tư thế + bảng L_max liên động + mô-men S2 + bảng cổng 4 TT + 5 servo — đã sửa theo L cờ 416 (điểm kẹp) + N-P2-02 (Lệnh 03) |

## 2. Đối chiếu 8 cổng CG-1..CG-8

| Cổng | Yêu cầu | Trạng thái | Bằng chứng trong hồ sơ này |
|---|---|---|---|
| CG-1 LUẬT | Mọi đề xuất viện dẫn mã luật V4; R01 đo ở mọi tư thế, datum xấu nhất + worst-case + R07 ±25 mm | **CHƯA ĐẠT** | Bảng R01 8 tư thế + L_max + mô-men S2 trong [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) — đã đồng bộ quyết định mới (L cờ 416 điểm kẹp, cua U R=25, bích S2 Y=271 sau khi dời tuyến +6 mm; Lệnh 06: cờ 493,5/496,5, khóa 494,8/497,8, R1 mới 339,7/−26,3° lùi xe 55 mm, ngưỡng V-29 toàn hệ 204,7 mm, lỗ cờ sâu 45 mm); số là **số đo mesh 3D thật** (audit §3 + probe `computeLiveR01` Lệnh 06, live khớp mesh 7/7 tư thế), chưa đo thật trên robot; biên cắm cờ **3,5 mm** và tư thế khóa **2,2 mm**, đều < R07 ±25 mm (xem §4). |
| CG-2 SỐ ĐO THẬT | Số chưa đo ghi "chưa đo — phải đo thật" + cách đo + dụng cụ + tiêu chí đạt | **CHƯA ĐẠT** | Danh sách 14 mảnh chưa đo ở §3 (V-29, V-1, V-3, V-9, V-10, V-C1, V-C4...). 4 gate P0 chặn cắt đều CHƯA ĐO THẬT. Không có số bịa trong hồ sơ này. |
| CG-3 CẮT ĐƯỢC | Mọi mảnh phẳng có bản vẽ laser (DXF/SVG) kèm tọa độ lỗ M3, dung sai ±0,5 mm, vật liệu + độ dày | **MỘT PHẦN** | 7/7 tấm có SVG + DXF ([laser/](laser/), sinh từ đúng số `LASER_SHEETS`, đã kiểm tra cấu trúc + tọa độ lỗ/rãnh). Còn thiếu: đường bao từng chi tiết trong các tấm gộp (cần DXF từ mô hình 3D); 2 tấm cấm cắt (C05_u chờ V-C3, C14_1 chờ V-1); 3 mảnh phẳng C01-5/C06-1/C06-2 chưa có tấm trong `LASER_SHEETS`. Kerf CHƯA ĐO. |
| CG-4 IN ĐƯỢC | Mọi chi tiết PETG có file STL + danh sách (tên, SL, kích thước, hướng in/support, khổ máy tối thiểu) | **MỘT PHẦN** | 11/11 mục có STL thật, tổng 12 file ([stl/](stl/)), bbox đo lại khớp spec (xem [stl/DANH-MUC-PETG.md](stl/DANH-MUC-PETG.md) §2 — pinion S1 đã có file riêng). Nhưng 3 mục còn CHƯA ĐẠT để in: chụp C04-6 (chờ V-10 kiểm vừa GY-31), khối bao C06-3 (chờ V-9 vẽ lại), kẹp C12-1 (rãnh V + chồng lấn cao su 0,5 mm chờ đo thật V-C4); Z12 và pinion S1 chưa có lỗ spline (chờ V-9 đo spline thật). **Lệnh 05:** 2 file đã xuất lại theo hình học mới — c11-1 có vát lõm đáy sâu 7 mm (bbox 180×32×26, thể tích 40.232,7 mm³), c12-1 là cụm kẹp Phương án D (bbox 53,7×36×43, chỉ PETG); 4 mã C04-5/C06-4/C12-2/C12-3 vẫn chưa có file riêng (xem §5.2 — C12-2/C12-3 nay có lý do mới theo Phương án D). Ống tay 180 mm cần máy ≥200×200 mm. |
| CG-5 MUA ĐƯỢC | BOM có giá thật từng món (tên, SL, kích thước, vật liệu, ốc M3, đơn giá, tổng) | **MỘT PHẦN** | BOM 12 món trong [bom/BOM-gia-that.md](bom/BOM-gia-that.md): đã đối chiếu 12/12 món với `BOM_ITEMS` bằng script (khớp hoàn toàn); 10 món có giá tham khảo VN 2026 trong code, 2 món chưa có giá (cắt laser, mạch ThingBot). Tổng phần đã có giá 1.337.000₫ — **tổng tuyệt đối CHƯA CHỐT**. Giá trong code là giá tham khảo, chưa phải báo giá thật. Khối lượng đối chiếu trong [bom/KHOI-LUONG.md](bom/KHOI-LUONG.md) (tổng 2.384 g khai tay, lệch 17 g với vòng 1 chưa giải thích được). |
| CG-6 LẮP ĐƯỢC | Trình tự lắp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); lỗ bắt khớp nhau; không có bước "lắp không được" | **MỘT PHẦN** | 10 bước trong [lap-trinh-tu-lap.md](lap-trinh-tu-lap.md), đã tách riêng C09/C10/C11/C12. **Bước 5/6 ĐÃ ĐỒNG BỘ đồng trục S1/S2 (N-P0-01/N-P0-02 xong)** — số lắp cuối + cách kiểm đồng trục đã ghi trong từng bước. Đối chiếu lỗ bắt 2 mặt trong [laser/DOI-CHIEU-LO-M3.md](laser/DOI-CHIEU-LO-M3.md): 26 lỗ + 4 rãnh có trên bản vẽ so với 83 ốc — 53 ốc chưa có lỗ đối chiếu; lỗ trục pinion Ø10 (Y=241, Z=172,98) đã đồng bộ (§5) nhưng **chưa có trên tấm laser C07-1** — bổ sung trước khi cắt. Chưa kiểm chứng khi lắp thật. |
| CG-7 CHẠY ĐƯỢC | Chuỗi hút → truyền → phân loại → thả chứng minh bằng phép thử vật lý với bóng thật (V-C1 20/20, V-C2 ≥19/20, V-C3 kẹt 0/20, V-C4 10/10, V-30 5/5) | **CHƯA ĐẠT** | Chưa có phép thử thật nào được làm. Hồ sơ này chỉ ghi tiêu chí đạt bằng số + cách thử cho từng phép (V-C1..V-C7, V-30, V-C8, V-C9, V-35) trong các file liên quan — kết quả thử phải bổ sung sau khi đo. |
| CG-8 KIỂM ĐƯỢC | Bảng kiểm R01 ở mọi tư thế (số đo từ mô hình thật + biên an toàn) + bảng cổng (đúng 4 TT + 5 servo, S5 dự phòng) + bảng tự kiểm tra 24 mục ở phụ lục luật V4 | **MỘT PHẦN** | Bảng R01 8 tư thế + bảng cổng trong [r01/R01-moi-tu-the.md](r01/R01-moi-tu-the.md) — số R01 là số đo mesh 3D thật Lệnh 05 (mép sau Y=271, mặt trước góc má V bóng + mép đế cờ), chưa đo trên robot thật; tư thế khóa góc dương nay còn biên worst **2,2 mm** (cờ 3,5 mm) — cần hội đồng xem lại. **Bảng tự kiểm tra 24 mục luật V4 chưa có trong hồ sơ này** (không có trong nguồn chuẩn đã đọc) — cần bổ sung từ phụ lục luật V4. |

**Kết luận chung:** hồ sơ chế tạo đạt mức **MỘT PHẦN** — đủ để học sinh bắt đầu chuẩn bị vật tư
và in/cắt các chi tiết đã chốt, nhưng **CHƯA ĐỦ để cắt/in toàn bộ robot**: còn 14 mảnh chưa đo,
3 mục STL còn CHƯA ĐẠT, 2 món chưa có giá, kerf chưa đo, 53 ốc M3 chưa có lỗ đối chiếu,
lỗ trục pinion Ø10 chưa có trên tấm laser C07-1, và chưa có phép thử thật nào. Đồng trục
S1/S2 đã xong — không còn bước lắp nào chờ đồng bộ. Cấm cắt/in loạt trước khi đo xong 4 gate P0.

## 3. "Chưa đo — phải đo thật" (14 mảnh + các gate)

### 3.1. 14 mảnh CHƯA ĐO trong bảng 57 mảnh (Lệnh 02 §3; Lệnh 06 thêm C11-3 đã có số đo STL)

| Mã mảnh | Chi tiết | Chặn bởi | Cách đo / tiêu chí đạt |
|---|---|---|---|
| C02-1 | Bánh xe Ø65 ×2 — vị trí trục Y | V-3 | Đo vị trí Y thật trên khung lắp (thước/kẹp, sai số ≤1 mm); rộng tổng 292, biên worst 5 mm, không nới bánh ra ngoài thêm |
| C02-2 | Gá động cơ TT ×2 | V-3 | Đo L×W×H, trục, mẫu lỗ trên động cơ thật trong KIT (số chuẩn 70×22×18 mm, trục Ø5,4 mm chỉ tham khảo); gá để rãnh điều chỉnh, không khoan cố định trước V-3 |
| C02-3 | Trục bánh + khớp nối ×2 | V-3 | Đo theo trục động cơ thật; ghi Ø trục + chiều dài vào BOM |
| C03-6 | Dây đai M3 | V-3 (sau lắp) | Đo chiều dài thực trên cụm lắp sau khi dời dầm/puli (thước dây, ≤1 mm); đai chạy khe trái ngoài dầm, không xuyên dầm |
| C04-4 | Khía chống lăn ngược trên dốc | V-C1 | Vẽ khía dạng tham số (tạm 1,5 mm); chốt kích thước sau thử V-C1 với bóng thật; tiêu chí: bóng không lăn ngược khi con lăn dừng (20/20 bóng vào rãnh, kẹt 0) |
| C04-6 | Chụp che sáng cảm biến | V-10 | Đo kích thước module GY-31 thật; chụp không che mắt đọc, không chạm bóng qua. **Lệnh 03:** đã có STL tạm 26×40×38 (CHƯA ĐẠT — GY-31 31×31 không vừa chiều 26 mm, chờ đo thật rồi vẽ lại) |
| C05-7 | Motor M4 + gá | V-3 | Đo kích thước TT thật; gá theo số đo thật, không khoan cố định trước V-3 |
| C06-4 | Gá servo S4 | V-9 | Đo kích thước SG90 thật + kiểm tra 180°/360° trước khi cắt gá. **Lệnh 03:** đã có STL khối bao 44×24×16 (CHỈ LÀ KHỐI BAO, KHÔNG IN — SG90 không vừa trong đó với thành in được) |
| C08-4 | Gá servo S2 (MG996R) | V-9 | Đo kích thước MG996R thật; gá trong khe trụ X 156–196, Y 218–256, Z 152–192 |
| C09-4 | Servo S1 (MG996R) + gá | V-9 | Đo MG996R thật trước khi cắt gá; S1 tâm X=170 |
| C12-2 | Rãnh V kép (Ø40 / Ø10) — 8 má cao su | V-C4 | **Lệnh 05 — rãnh V nay nằm trong V-block/hàm động của file c12-1 mới** (2 má cao su nghiêng ±45°/hàm; má bóng 2×14×14 mm, má cờ 2×5×14 mm; mặt trong cách tâm bóng 19,5 mm / cách trục cờ 4,5 mm — chồng lấn đàn hồi 0,5 mm, **CHƯA ĐO**). Má cắt từ tấm cao su, không có file STL riêng; chốt sau thử gắp trạm 10/10 + giữ cờ 5/5; tiêu chí: tiếp xúc dưới xích đạo (tự khóa) hoặc chứng minh giữ được bằng ma sát. |
| C12-4 | Servo S3 (SG90) + gá | V-9 | Đo SG90 thật trước khi cắt gá; lực kẹp ~12 N. **Lệnh 05:** S3 dời lên trên ống tay tại **(0, 40, −12)** (nghiên cứu ghi (0, 40, −5) nhưng vị trí đó va cổ hạ C11-2 nên code dời xuống −12); giá S3: 2 tấm ngang y 26..29 + dải sau; tay đòn S3→đuôi ngón đi ngoài hình cầu. |
| C14-1 | Khay mạch + rãnh trượt ±15 mm | V-1 | Đo L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng trên mạch thật; không khoan lỗ cố định trước V-1. **Lệnh 03:** đã có SVG + DXF (4 rãnh trượt 30×3,4 mm) nhưng **CẤM CẮT tới khi V-1 xong** |
| C14-2 | Pin 2 cell 18650 + khay pin | V-C9 | Đo cell thật, ghi tọa độ pin/mạch vào bản vẽ; kiểm CoG Z ≤170 mm sau khi lắp pin/mạch |

### 3.2. Các phép đo/thử còn lại (theo `VERIFICATION_GATES` + §C.7)

| Mã | Nội dung | Mức | Tiêu chí đạt | Chặn cắt? |
|---|---|---|---|---|
| V-29 | Đo vị trí lỗ cờ thật trên cả 4 núi (9 hạng) | P0 | Lỗ ≤**204,7 mm** (ngưỡng toàn hệ, Lệnh 05 — tư thế khóa chặt hơn tư thế cắm cờ 1,4 mm; 206,10 mm chỉ là ngưỡng RIÊNG tư thế cắm cờ, KHÔNG dùng làm ngưỡng hệ); Ø45, sâu **45 mm** theo luật (CAD cũ 30 mm là SAI); nếu lỗ >204,7 mm thì rút ngắn L cờ theo công thức L_cờ = 416 − max(0, lỗ − 204,5), trần khóa 418 − max(0, lỗ − 204,7) | CÓ |
| V-1 | Đo kích thước thật mạch ThingBot | P0 | Khay rãnh trượt 30 mm (±15 mm); KHÔNG khoan lỗ cố định trước khi đo xong | CÓ |
| V-C1 | Thử hút gầm với đống 20 bóng | P0 | 20/20 bóng vào rãnh, kẹt 0, không lăn ngược, xe không bênh bánh >10 mm | CÓ |
| V-C2 | Thử đọc màu FIFO trên 20 bóng lăn liên tục | P0 | ≥19/20 đúng mỗi màu, 2 lần đọc đồng ý ≥19/20; trượt → dừng-đọc 0,5 s/bóng | CÓ |
| V-2/V-3 | Đo điện áp cổng TT ở 8,4 V & kích thước TT thật | P0 | Chốt nhánh tốc độ A (0,58 m/s) hay B (0,44 m/s) và chốt lỗ gá TT | CÓ |
| V-9 | Đo kích thước & stall thật MG996R/SG90 | P1 | Quy tắc quyết S2 (Lệnh 05): giữ 4:1 khi và chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87` — với tay 456 g thì stall ≥ **7,76 kg·cm** (đính chính: 8,05 trong nghiên cứu là sai số học); đo stall thật + cân tay thật V-C8 rồi mới quyết 4:1 hay 5:1 | Không |
| V-C3 | Thử mockup cua U băng tải (**R=25, tâm Y=210 ĐÃ CHỐT** — ông chủ 02/12/2026) | P1 | 0/20 bóng kẹt/văng ở cua; trượt → đổi băng thẳng 5–6 bóng | Không |
| V-C4 | Thử gắp bóng Ø40 ở trạm chờ bằng ngón ngắn ≤30 mm | P1 | 10/10 lần gắp chắc, không lệch hàng đợi; KHÔNG dài ngón quá 36 mm | Không |
| V-C6 | Đo võng đầu tay & độ trượt mẫu in PETG | P1 | Võng ≤5 mm ở R3; lệch ngang ≤7,5 mm ở cờ; trượt êm không kẹt ở khe 0,50 mm/bên | Không |
| V-C8/V-C9 | Cân tay+kẹp & đo CoG Z + phanh êm | P1 | Tay+kẹp ≤0,70 kg (khuyến nghị ≤0,60 kg), CoG Z ≤170 mm, không lật khi phanh ≤2 m/s² | Không |
| V-30 | Thử cắm cờ 5/5 trên núi thật | P0 | 5/5 lần đế Ø30 lọt lỗ Ø45, cột nghiêng ≤26,6° (đạt ≤45° luật) | Không |
| V-10 | Chuẩn TCS3200 tĩnh (làm chuẩn trước V-C2) | P1 | Bóng đứng yên ≥19/20 đúng mỗi màu | Không |
| V-C5/V-C7/V-35 | Đặt rãnh 5/5 mỗi rãnh; giữ/nhả cờ 5/5; hút 20 bóng liên tục kẹt 0 | P1 | Theo §C.7 / nghiên cứu nền §C.3 | Không |

## 4. Cua U — ĐÃ CHỐT R=25, tâm Y=210 (ông chủ 02/12/2026)

| Mã mảnh | Chi tiết | Số chốt |
|---|---|---|
| C05-1 | Băng tải racetrack | Bán kính đường tâm cua R=25 mm (2 làn tâm X=120/170 cách nhau 50 mm → R đường tâm bắt buộc = 25 mm; số "~40 mm" trong §C.3 là sai cùng lúc với vị trí 2 làn). Đường bóng con lăn→trạm 441,71 mm (Lệnh 04 — số cũ 419,5 mm SAI do giả định dốc 30°); đai vòng kín ~946 mm trong BOM b11 (ước tính, chờ V-C3). Tốc độ 35 mm/s (~12,6 s/vòng). Sức chứa vận hành 8 bóng. |
| C05-2 | Sàn cua U | R_tâm=25, R_ngoài=47, tâm (145, 210), mép ngoài Y=257, mép trong r=3 mm, bao 94×72 mm — vừa khung Y≤260. Đã có SVG + DXF trong tấm sheet_c05_u. |
| C05-3 | Vách cua U | Cao ≥45 mm, dẫn liên tục quanh cua; mép trong r=3 mm (gần như góc nhọn) là điểm phải thử kẹt V-C3. |

**Còn lại: thử V-C3** — 20 bóng qua đường đua đầy đủ, kẹt 0/20 mới được giữ thiết kế racetrack;
trượt → chuyển sang băng tải thẳng + sức chứa 5–6 bóng. **Cấm cắt tấm C05_u trước khi V-C3 đạt.**
§C.3 đã sửa ở Lệnh 05 theo R chốt (R=25, tâm Y=210, đường bóng 441,71 mm, tốc độ
35 mm/s, ~12,6 s/vòng, ngưỡng V-29 toàn hệ **204,7 mm**, R1 mới 339,7/−26,3° lùi xe
55 mm (Lệnh 06 rút 15 mm theo đệm; Lệnh 05: 354,7), rãnh dầm 40 mm, vát đoạn 3 sâu 7 mm, khe trạm 50 mm, S2 vận hành −31°…+15° —
xem `docs/concepts_3_mau.md`); hồ sơ
chỉ đối chiếu theo, không sửa bản master trong `research_notes/`.

## 5. Độ phủ hồ sơ trên 57 mảnh (38/57 có tài liệu dạng file)

### 5.1. Đếm tổng

| Loại hồ sơ | Số mảnh | Ghi chú |
|---|---|---|
| Có file SVG + DXF tấm laser (khung tấm + tọa độ lỗ theo `LASER_SHEETS`) | 14 | C01-1, C01-2*, C01-3, C01-4, C04-1*, C04-2*, C04-3*, C05-2*, C05-3*, C05-4*, C05-6*, C07-1*, C07-3*, C14-1* (* = trong tấm gộp, đường bao từng chi tiết chưa có trong nguồn chuẩn — cần DXF từ mô hình 3D; C14-1 cấm cắt tới khi V-1 xong, C05-2/3/4/6 cấm cắt tới khi V-C3 đạt) |
| Có file STL thật | 13 | C03-1, C03-5**, C04-6†, C05-5, C06-3†, C08-1, C08-2‡, C09-1***, C09-2‡, C10-1***, C11-1***††, C11-3††††, C12-1††† (** lỗ Ø22 theo chuẩn catalogue 606ZZ, chờ đo thật; *** ống hộp đầy đủ, nhưng rãnh rack/cáp, thanh răng, cổ hạ chưa có trong STL — xem stl/DANH-MUC-PETG.md; † = đã có file nhưng còn CHƯA ĐẠT, chờ đo/thử V-10/V-9/V-C4; ‡ = Z12 và pinion S1 chưa có lỗ spline, chờ V-9 đo spline thật; †† = **Lệnh 05: c11-1 ĐÃ XUẤT LẠI — có vát lõm đáy sâu 7 mm** (bbox 180×32×26, thể tích 40.232,7 mm³) — **Lệnh 06: c11-1 ĐÃ XUẤT LẠI** (bbox 200,0×32,0×26,0, thể tích 48.512,7 mm³, +tấm đệm C11-3 32×26×15) — xem DANH-MUC-PETG.md §2; ††† = **Lệnh 05: c12-1 ĐÃ XUẤT LẠI theo Phương án D** (bbox 53,7×36×43, chỉ PETG; yoke + bánh răng đồng bộ đã bỏ) — **Lệnh 06: c12-1 ĐÃ XUẤT LẠI** (bbox 68,4×36×43, thể tích 11.520,3 mm³, S3 +15X, gờ 4,25 mm, má V cờ z=−16,09) — xem DANH-MUC-PETG.md §2; †††† = **Lệnh 06: C11-3 mới — hình học nằm trong file c11-1_l06.stl (không có file riêng)**) |
| Mua sẵn, có trong BOM (tên + SL + giá hoặc "chưa có giá") | 11 mảnh | C02-1, C02-3, C03-2, C03-4, C03-6†, C05-1§, C13-1, C13-2, C13-3, C14-2†, C14-3 († = trong BOM nhưng kích thước/vị trí chưa đo; § = đai băng tải, đường bóng 441,71 mm, đai vòng kín ~946 mm trong BOM b11 — Lệnh 04; số cũ 419,5/450 mm là SAI). **Lưu ý N-P2-08 (Lệnh 04, đã kiểm lại độc lập): số "11" ở đây là số MẢNH mua sẵn trong bảng 56, KHÔNG phải tổng số món BOM — BOM có 12 món (b01–b12), đã đối chiếu 12/12 với `BOM_ITEMS`; không còn chênh.** |
| **Tổng có tài liệu chế tạo dạng file (SVG/DXF/STL/BOM)** | **38 / 57** | Tăng từ 25/56 (Lệnh 02) lên 37/56 (Lệnh 03), **38/57 (Lệnh 06 — thêm C11-3, hình học trong file c11-1_l06)**. **Hiệu chỉnh 02/12/2026 theo kiểm chứng độc lập:** bản trước ghi 40/56 rồi 41/56 là SAI — 4 mã C04-5, C06-4, C12-2, C12-3 được liệt kê là "có STL" nhưng không có file trên đĩa; độ phủ thật là 37/56. |
| **Chưa có file chế tạo nào** | **19 / 57** | Xem §5.2 |

### 5.2. 19 mảnh chưa có file chế tạo nào

| Mã mảnh | Chi tiết | Lý do / cần gì |
|---|---|---|
| C01-5 | Mép vát bụng trước 30° | Chưa có tấm trong `LASER_SHEETS` — xác nhận cách cắt/vát với Studio |
| C02-2 | Gá động cơ TT ×2 | CHƯA ĐO (V-3) — đo TT thật rồi vẽ STL |
| C03-3 | Cánh gạt con lăn ×8 | Bề dày/bề rộng gờ chưa ghi — xuất từ CAD |
| C04-4 | Khía chống lăn ngược | Tham số tạm 1,5 mm — chốt sau thử V-C1 |
| C04-5 | Cụm TCS3200 + gá (GY-31) | Chưa có file riêng — file c04-6 chỉ là chụp che sáng (26×40×38, CHƯA ĐẠT); gá GY-31 chưa có kích thước, chờ đo thật V-10. **Lệnh 04: script `stl/gen_stl_bot3.py` không có hàm sinh gá này** — không sinh mù khi chưa có số đo. |
| C05-7 | Motor M4 + gá | CHƯA ĐO (V-3) |
| C06-1 | Đế trạm chờ | Chưa có tấm trong `LASER_SHEETS` |
| C06-2 | Vách trạm chờ | Chưa có tấm trong `LASER_SHEETS` |
| C06-4 | Gá servo S4 (gá chữ U giữ SG90) | CHƯA ĐO (V-9) — đo kích thước SG90 thật rồi vẽ STL. **Lệnh 04:** file c06-3 chỉ là khối bao tham chiếu, không phải gá; script sinh STL không có hàm sinh gá này. **Lệnh 06:** gá servo trái (trụ đứng + tấm đỡ) nay nằm trong file c06-3_l06.stl — nhưng đó là gá kẹp thân kiểu mới, KHÔNG phải gá chữ U như định nghĩa C06-4, và kích thước SG90 thật vẫn CHƯA ĐO (V-9) — vẫn tính chưa có file riêng. |
| C07-2 | Đế tay / gối ổ trục | Không có trong `PETG_STL_LIST`; kích thước đầy đủ chưa ghi |
| C08-3 | Hộp số + nắp hộp số | Không có trong `PETG_STL_LIST` — cần xuất từ CAD; lưu ý nắp phải trong Y≤258 (bích/thân servo S2 tới Y=271 đo mesh thật — số 261,2 cũ là SAI, xem N-P2-03) |
| C08-4 | Gá servo S2 (MG996R) | CHƯA ĐO (V-9) |
| C09-3 | Cáp đồng bộ 2:1 + 2 puli | Chiều dài cáp + Ø puli chưa ghi (code: puli Ø10 tại x_local=+25, cáp Ø1,8 dài 150 mm — đo lại trên cụm thật) |
| C09-4 | Servo S1 (MG996R) + gá | CHƯA ĐO (V-9) |
| C10-2 | Thanh răng Đoạn 2 | Biên dạng răng + chiều dài chưa ghi — xuất từ CAD |
| C11-2 | Cổ tay hạ 25 mm | Kích thước đầy đủ chưa ghi — xuất từ CAD |
| C12-2 | Rãnh V kép (Ø40/Ø10) trên ngón kẹp | **Lệnh 05 — KHÔNG CÒN là file riêng:** rãnh V nay nằm trong V-block/hàm động của file c12-1 mới (8 má cao su nghiêng ±45°; mặt trong cách tâm bóng 19,5 mm / cách trục cờ 4,5 mm — chồng lấn đàn hồi 0,5 mm, **CHƯA ĐO — V-C4**). Má cao su cắt từ tấm cao su, không in 3D nên không có file STL riêng. |
| C12-3 | Yoke kẹp đồng bộ (rộng phủ bì 41,7 mm) | **Lệnh 05 — ĐÃ BỎ theo Phương án D:** yoke cũ (hộp 42×12×36 + bánh răng đồng bộ) không còn tồn tại; chức năng nay do V-block cố định + giá pin + giá S3 trong file c12-1 mới đảm nhiệm. Trong `SUB_PARTS_56`, C12-3 nay là "Chiều rộng toàn cụm kẹp" (rộng phủ bì 49 mm, CHỐT) — không phải yoke nữa. |
| C12-4 | Servo S3 (SG90) + gá | CHƯA ĐO (V-9) |

## 6. Mâu thuẫn / điểm mở còn lại (đã phát hiện khi làm hồ sơ — cần xác minh, không tự sửa)

| # | Vấn đề | Nguồn mâu thuẫn | Ảnh hưởng |
|---|---|---|---|
| 1 | Chiều dài sàn bụng: 222 mm hay 260 mm? | `LASER_SHEETS` + `SUB_PARTS` ghi 240×222; bảng §3 Lệnh 02 ghi 240×260 | Tấm C01-1 — xác nhận với Studio trước khi cắt |
| 2 | Lỗ Ø16 "lắp bạc đạn 606ZZ" trên tấm C07-1 | Bạc đạn 606ZZ chuẩn có Ø ngoài 22 mm — lỗ Ø16 không lắp được ổ Ø22 | Trụ tháp C07-1 — xác minh: Ø16 là lỗ trục hay ổ bi lắp bằng gá khác? Không tự sửa thành Ø22 |
| 3 | Số lỗ M3 trên tấm C01-1 (6) ít hơn số ốc bước lắp 1 (20× M3×16) | `LASER_SHEETS` vs `ASSEMBLY_STAGES` | Đã lập bảng đối chiếu P0-11 [laser/DOI-CHIEU-LO-M3.md](laser/DOI-CHIEU-LO-M3.md): toàn bộ hồ sơ chỉ có 26 lỗ + 4 rãnh so với 83 ốc — 53 ốc chưa có lỗ đối chiếu; đối chiếu đủ sau khi có DXF từ mô hình 3D + lắp thử |
| 4 | Khung tấm C01-4 (260×62) không khớp kích thước từng má (Y 0–36, Z 24–72) | `LASER_SHEETS` vs `SUB_PARTS` | Đường bao từng má cần DXF từ mô hình 3D |
| 5 | Giá động cơ TT 32.000₫/cái (b05) — chưa rõ đã gồm 2 bánh Ø65 chưa; TT chỉ bán trong KIT 2.999.000₫ theo nghiên cứu 30/11/2026 | `BOM_ITEMS` vs nghiên cứu ThingBot | Xác nhận giá mua lẻ/mua kit trước khi mua |
| 6 | Giá mạch ThingBot chưa có trong BOM; nghiên cứu cũ ghi 959.000₫ (30/11/2026) | `BOM_ITEMS` (null) vs nghiên cứu ThingBot | Xác nhận lại giá hiện tại; chưa đưa vào tổng |
| 7 | Mô-men S2 mang cờ 80 g ở tư thế cắm cờ: 4,29–4,30 kg·cm > giới hạn làm việc 3,76 kg·cm (nếu stall thật = 9,4, với tay tính theo ngân sách 0,70 kg) | Lệnh 02 §4.4 + `computeLiveR01` | Đo stall thật V-9 + cân tay thật V-C8; quyết theo quy tắc Lệnh 05 `0,4·stall ≥ 4,90·m_tay + 0,87` (tay 456 g → stall ≥ 7,76 kg·cm; đính chính 8,05 là sai số học) — không dùng quy tắc cũ "stall <9,4 thì lên 5:1" |
| 8 | Biên worst cắm cờ **3,5 mm** và tư thế khóa **2,2 mm** (Lệnh 05), đều < dung sai sân R07 ±25 mm (số đo mesh thật Lệnh 05 — số cũ 1,5/0,2 mm theo công thức Lệnh 04 thiếu góc má V bóng + mép đế cờ là SAI; xem r01/R01-moi-tu-the.md) | Bảng R01 + nghiên cứu nền §A.1 | Cắm cờ có điều kiện: V-29 + căn vuông góc chân núi; tư thế khóa gần chạm giới hạn 500 mm (trần phần mềm, không phải tư thế làm việc) — cần hội đồng xem lại |
| 9 | Số đo R01 trong hồ sơ này tính từ công thức code, chưa đo mesh 3D/robot thật | `R01_POSE_AUDIT` vs `audit_cad.ts` (chưa chạy) | Chạy `audit_cad.ts` + đo thật sau lắp rồi cập nhật bảng R01 |
| 10 | Bảng tự kiểm tra 24 mục luật V4 chưa có trong hồ sơ này | Lệnh 02 §2 CG-8 | Bổ sung từ phụ lục luật V4 |
| 11 | Tọa độ pin 2 cell 18650 mâu thuẫn: (X=52, Y=194, Z=68) vs (X=44, Y=206, Z=68) | `SUB_PARTS_56` C14-2 + `ASSEMBLY_STAGES` bước 10 vs `MODEL_C_MODULES` c14 | Chưa chọn số nào — chờ đo thật V-C9 / xác minh với code |
| 12 | Khớp S1/S2 ngắt kết nối trong code (N-P0-01/N-P0-02) — ĐÃ SỬA, đồng bộ cuối Lệnh 03 | VERIFICATION_BOT3 §7.1–7.2 vs BUILD_NOTES §10.1–10.2 + code | **ĐÃ ĐỒNG BỘ:** S1 servo arm-local (23,34,−64), spline (0,34,−74) = tâm pinion; S2 dời tuyến +6 mm Y — servo (161,5; 251; 172,98), pinion (214,5; 241; 172,98), lỗ trụ Ø10 (241; 172,98), spline (184,5; 241; 172,98); giữ 4:1; bích cắt 52→40 mm; hở vách **0,84 mm** (đo mesh thật Lệnh 04; số cũ 1,46 mm tính tay là SAI — xem BUILD_NOTES §11.6 N-P2-03) / đáy 4,8 mm ở −35° (số tính tay, chưa xác minh trực tiếp); audit sạch tới −35°. Số spline X=184,5 theo code (không phải 197 — số cũ bước sửa 1). Hệ quả R01: mép sau nhất Y=271 → bảng R01 theo số mesh thật Lệnh 04 (xem #17). |
| 13 | Tổng khối lượng khai tay 2.384 g lệch 17 g với số vòng 1 (2.367 g); chuỗi "2367" không tìm thấy trong repo/research_notes | `BOM_ITEMS` massG vs báo cáo vòng 1 | Chạy `audit_cad.ts` hoặc cân thật V-C8/M-m; xem [bom/KHOI-LUONG.md](bom/KHOI-LUONG.md) §5 |
| 14 | Module GY-31 31×31 mm không vừa trong chụp C04-6 rộng 26 mm (bề trong 22 mm) | `PETG_STL_LIST` c04_6 (26×40×38) vs kích thước GY-31 | STL chụp đã ghi CHƯA ĐẠT — đo GY-31 thật (V-10) rồi vẽ lại; cảm biến trong code đặt Y=142, code `SPEC_C.sensorY=146` đã cũ |
| 15 | Pinion Z12 trong STL chưa có lỗ spline; spline MG996R chưa có số đo | `PETG_STL_LIST` + N-P0-02 | Khoét lỗ spline chỉ sau khi có số sửa đồng trục + đo servo thật (V-9); khoét lỗ tròn sẽ trượt |
| 16 | Bích S2 tới Y=271 chìa sau khung 260 đúng 11 mm (sau khi dời tuyến +6 mm); răng Z48 giữ Y≈261,2; khẳng định cũ "Y≤255" là sai | VERIFICATION_BOT3 §7.2 N-P2-02 + BUILD_NOTES §10.2 | R01 vẫn ĐẠT (cất 278/281 < 300; khóa 494,8/497,8 < 500, biên 2,2 mm — số Lệnh 05; số cũ 496,8/499,8 biên 0,2 mm là số Lệnh 04, xem #17); đội ý tưởng sửa nắp hộp số về Y≤258 (N-P1-08 — hồ sơ không tự sửa hình học hộp số) |
| 17 | `computeLiveR01` hardcode mép sau = 260 mm (giả định "tất cả chi tiết đã đưa vào ≤260!") — nay bích S2 tới Y=271 | `thingbotSpecs.ts` computeLiveR01 vs `geometryBuilders.ts` (thân servo y[231,271]) | **ĐÃ SỬA Ở LỆNH 04 (code):** `rearmostYMm` = max(260, 271); mặt trước tính theo góc má kẹp; bảng R01 trong hồ sơ nay là số đo mesh thật (cất 278/281, cờ 495,5/498,5, khóa 496,8/499,8 — biên khóa chỉ còn 0,2 mm worst). **Hiệu chỉnh tay +11 mm đã BỎ** (số cũ cờ 487,6 / khóa 495,4 theo công thức cũ là SAI). **LỆNH 05 (code + hồ sơ R01):** mặt trước nhất đổi thành góc má V bóng + mép đế cờ — số đúng hiện tại là cờ **493,5/496,5** (biên worst 3,5 mm), khóa **494,8/497,8** (biên worst 2,2 mm); R1 mới 354,7/−26,3° (lùi xe 55 mm); ngưỡng V-29 toàn hệ **204,7 mm**.
  **LỆNH 06 (code + hồ sơ R01):** đệm kẹp 15 mm (d=27) rút toàn bộ bảng L 15 mm — L cờ **416**,
  khóa **418**, R1 **339,7**/−26,3°, R2 **304,8**, R3 **341,4**, FIRE **337,5**/−26,5°;
  R01 dài KHÔNG đổi (cờ 493,5/496,5, khóa 494,8/497,8); bảng L_max mới (khóa +11°→418,
  khóa sàn −35°→268,5); góc má V bóng nay z=−(L+43,14). |

## 7. Thứ tự việc cần làm tiếp (đề xuất)

1. **Thử V-C3 (cua U R=25 đã chốt)** — 20 bóng qua đường đua đầy đủ, kẹt 0/20 mới giữ
   thiết kế racetrack; trượt → chuyển băng thẳng + sức chứa 5–6 bóng.
2. **Đo 4 gate P0 chặn cắt:** V-29 (lỗ cờ 9 hạng), V-1 (mạch ThingBot), V-C1 (hút gầm 20/20),
   V-C2 (đọc màu ≥19/20) — xong mới được cắt laser / in 3D loạt.
3. **Xác minh 4 mâu thuẫn #1–#4** (sàn 222/260, lỗ Ø16/606ZZ, 20 ốc vs 6 lỗ, khung tấm C01-4)
   với Studio trước khi cắt.
4. **Đo V-3 + V-9** (kích thước TT/servo thật + stall MG996R) — chặn cắt gá động cơ/gá servo
   và quyết định giữ 4:1 hay lên 5:1 cho S2.
5. **Lấy báo giá thật:** công cắt laser (b03) + mạch ThingBot (b08) + xác nhận giá TT/bánh (b05)
   — xong mới chốt tổng BOM tuyệt đối.
6. **Xuất CAD → STL/DXF** cho 4 chi tiết phức tạp còn thiếu (pinion S1, thanh răng, cổ hạ,
   cánh gạt) + DXF đường bao từng chi tiết trong các tấm gộp + lỗ trục ngón kẹp M3×14 sau V-C4.
   Bánh răng Z48/Z12 đã có STL (Lệnh 03); **c11-1/c12-1 đã xuất lại Lệnh 05**
   (`gen_stl_bot3.py l05`) — không cần xuất lại.
7. **Làm các phép thử** V-C3 (cua U 20 bóng), V-C4 (gắp trạm 10/10), V-C6 (võng ≤5 mm),
   V-C8 (cân tay+kẹp), V-C9 (CoG Z), V-30 (cắm cờ 5/5) — cập nhật hồ sơ theo kết quả thật.

## 8. Việc còn tắc sau Lệnh 05 (02/12/2026 — agent hồ sơ)

1. **Cụm kẹp C12 ĐÃ THIẾT KẾ LẠI Lệnh 05 theo Phương án D (N-P0-06 đã sửa trong code,
   gate V-C4):** 1 hàm động cong + 1 hàm cố định V-block, 0 mm xuyên bóng (pin +7,73;
   thanh dọc 3 mm +1,50; thân S3 29,0 mm ở (0,40,−12)); rãnh V Ø40/Ø10 khôi phục +
   má cao su chồng lấn 0,5 mm (**CHƯA ĐO**); file c12-1 đã xuất lại (bbox 53,7×36×43,
   chỉ PETG) — **KHÔNG in file cũ**. **Lệnh 06:** S3 dời +15 mm theo +X (thân S3 nay ở
   (15,40,−12), X tới 41,7), 4 má V cờ dời −4,09 mm theo z (z=−16,09), gờ kẹp 4,25 mm;
   file c12-1_l06 đã xuất lại (bbox 68,4×36×43, thể tích 11.520,3 mm³) — **KHÔNG in
   file cũ**. Còn chờ: kẹp thử V-C4 10/10 bóng + giữ cờ 5/5.
   Kẹp phải ĐÓNG khi ở trong khe trạm **50 mm** (nới từ 44 mm; kẹp đóng rộng 49 mm).
2. **Rãnh R1 theo R1-a (N-P0-05, code Lệnh 05 đã cắt thật vào mesh):** lùi xe **55 mm**
   khi đặt R1 (L=339,7, −26,3°, vạch dấu trên sân tập — Lệnh 06 rút 15 mm theo đệm;
   Lệnh 05: 354,7); **rãnh dầm 40 mm (X 150..190),
   sâu 5 mm (Z 77..82)** cắt thật thành 3 hộp; vát đoạn 3 sâu **7 mm**; **KHÔNG cắt
   rãnh stFront** (stFront giữ nguyên vai trò chắn bóng chờ + đỡ cổng S4). Đo M3:
   min 1,00 mm (khe bên ống–dầm) + 3,81 mm (khe đáy ống–đáy rãnh). File STL c11-1
   đã xuất lại (vát lõm 7 mm) — **KHÔNG in file cũ**; **Lệnh 06: c11-1_l06 đã xuất lại
   (bbox 200,0×32,0×26,0, thể tích 48.512,7 mm³, +tấm đệm C11-3 32×26×15) — KHÔNG in
   file cũ**. Còn chờ V-C4 cho rãnh dầm
   (vít mép ≥3 mm, thử uốn 10 N võng ≤2 mm); V-C1 chỉ cần nếu quay lại R1-b.
   Lưu ý: số "đáy ống Z=64,3 → 69,5 mm, hở 1,5 mm" của Lệnh 04 là SAI phương pháp —
   đáy thật tại Y=15 là Z=71,2 mm (xem DANH-MUC-PETG.md §2).
3. **Nắp hộp số S2 về Y≤258 (N-P1-08, đội ý tưởng):** thân/bích servo S2 tới Y=271
   (chìa sau khung 11 mm); hồ sơ không tự sửa hình học hộp số.
4. **4 file STL thiếu (C04-5, C06-4, C12-2, C12-3) chưa bổ sung được** — xem §5.2 +
   [stl/DANH-MUC-PETG.md](stl/DANH-MUC-PETG.md) §3b; độ phủ thật nay **38/57** (Lệnh 06
   thêm C11-3; 4 mã trên vẫn thiếu file riêng).
   (C12-2/C12-3 nay có lý do mới theo Phương án D: rãnh V nằm trong file c12-1,
   yoke cũ đã bỏ.)
5. **Tất cả gate đo thật vẫn CHƯA ĐO** (xem §3.2): V-29 (ngưỡng toàn hệ **204,7 mm**,
   Lệnh 05 — số cũ ≤206 mm worst / ≤209 mm danh nghĩa chỉ là ngưỡng riêng tư thế
   cắm cờ; lỗ 214 mm → cờ VƯỢT 7,8/9,1 mm worst), V-1, V-C1, V-C2, V-3, V-9, V-C3
   (đai vòng kín ~946 mm chờ V-C3 xác nhận), V-C4, V-C6, V-C9, V-10, V-30.
   **CẤM cắt laser / in 3D loạt tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).**
6. **2 vấn đề cổng S4 — CHỜ QUYẾT Lệnh 06/hội đồng, KHÔNG giấu (BUILD_NOTES §12.2/§12.7):**
   (a) lúc gắp (cổng ĐÓNG), thanh chéo vs tay cổng đóng chỉ hở **0,17 mm** và tấm dưới
   vs tay cổng đóng **0,25 mm** — khe dương nhưng dưới ngưỡng audit 0,45 mm (audit
   vẫn báo c06↔c12 ở Pickup); cần quyết vòng sau: kéo chi tiết sau kẹp lùi thêm
   ~0,3 mm theo spec Y, hoặc thiết kế lại tay cổng S4; (b) khi cổng MỞ (lúc intake),
   tay cổng dài 44 mm xoay 0,95 rad thì đầu tự do quét trúng sàn khung C01 và khung
   băng C05 (c01↔c06, c05↔c06) — lỗi có từ trước, audit cũ không bao giờ mở cổng nên
   không lộ; ở 0,6 rad bóng xuyên tay ~9,45 mm nên cổng PHẢI mở ~0,95 rad. Cách sửa
   (rút ngắn tay, dời pivot, xẻ rãnh sàn) thuộc Lệnh 06 — hồ sơ không tự đổi.
