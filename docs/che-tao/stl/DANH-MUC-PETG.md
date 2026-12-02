# DANH MỤC CHI TIẾT PETG IN 3D — BOT 3 (MẪU C)

- **Nguồn số duy nhất:** `PETG_STL_LIST` trong `src/data/thingbotSpecs.ts` (đã cập nhật Lệnh 01/02).
- **Vật liệu in:** PETG, sợi 1,75 mm. Khối lượng riêng tính toán 1,27 g/cm³ × infill (theo code).
- **Khe trượt tay:** 0,50 mm/bên ở cả 2 khớp trượt (đoạn 1–2 và 2–3) — thử mẫu in thật độ trượt/kẹt (V-C6).
- **Độ rơ bánh răng Z12/Z48:** ≤0,3 mm — đo trên mẫu in thật (chưa đo).
- **CẤM in trước khi đo xong 4 gate P0** (V-29, V-1, V-C1, V-C2) — Lệnh 02 §1.
- **Lưu ý kỹ thuật STL ASCII:** các chi tiết tròn (lõi con lăn, puli, lỗ ổ bi) được xấp xỉ bằng
  đa giác 32 cạnh — thể tích STL thấp hơn lý thuyết ~0,6% (lõi con lăn: 171.305 mm³ so với
  172.411 mm³ lý thuyết; puli: 11.986 mm³ so với 12.064 mm³). Sai số này nhỏ hơn dung sai
  cắt/in ±0,5 mm và không ảnh hưởng lắp ráp. Thể tích ống hộp khớp lý thuyết 100%.
  Răng bánh răng Z48/Z12/pinion S1 xấp xỉ hình thang (không phải involute): bbox đo ngắn hơn đường
  kính vòng đỉnh 0,01–0,03 mm do đỉnh răng là dây cung — vẫn trong dung sai ±0,5 mm.
- **Kiểm tra bbox bắt buộc (bài học Bot 1):** mọi file STL mới đều được đo lại bằng
  script đọc vertices (`/tmp/verify_stl.py`) và đối chiếu với kích thước spec trước khi
  ghi "đã có" — 5 file mới Lệnh 03 + pinion S1 (đồng bộ cuối Lệnh 03) đều đã đo lại
  (xem §2). File nào lệch quá dung sai ±0,5 mm thì sửa hoặc ghi rõ chưa đạt, không báo
  khống. 3 bánh răng sinh bởi [gen_stl_bot3.py](gen_stl_bot3.py) từ đúng số mô-đun/răng
  trong `PETG_STL_LIST` / `SUB_PARTS_56`.

## 1. Bảng danh mục — 11 mục trong `PETG_STL_LIST`

| # | Mã STL | Mã mảnh | Chi tiết | SL | Kích thước | Infill | Hướng in / Support | Khổ máy tối thiểu | Trạng thái | File STL |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | stl_c03_1 | C03-1/3 | Lõi con lăn Ø34×196 & rãnh định vị cao su | 1 | Ø34 × 196 mm | 30% | Đứng dọc trục Z (brim 6 mm) / Không cần | 200×200×210 mm | CHỐT | [c03-1_loi-con-lan.stl](c03-1_loi-con-lan.stl) |
| 2 | stl_c03_5 | C03-5 | Gối trục con lăn X=20/220 (lắp bạc đạn 606ZZ) | 2 | 10 × 28 × 28 mm | 45% | Nằm phẳng theo lỗ trục / Không cần | 150×150 mm | CHỐT | [c03-5_goi-truc-con-lan.stl](c03-5_goi-truc-con-lan.stl) |
| 3 | stl_c04_6 | C04-5/6 | Gá & chụp che sáng TCS3200 đọc ngang 15 mm | 1 | 26 × 40 × 38 mm | 30% | Miệng chụp hướng lên / Không cần | 150×150 mm | **CHƯA ĐẠT — chờ V-10** (hộp mở đáy, xem §2) | [c04-6_chup-che-sang.stl](c04-6_chup-che-sang.stl) |
| 4 | stl_c05_5 | C05-5 | Puli dẫn động băng tải Ø20×40 (lỗ trục Ø4) | 4 | Ø20 × 40 mm | 40% | Đứng dọc trục / Không cần | 150×150 mm | CHỐT | [c05-5_puli-20.stl](c05-5_puli-20.stl) |
| 5 | stl_c06_3 | C06-3/4 | Ngón chặn S4 & gá servo SG90 trạm chờ | 1 | 44 × 24 × 16 mm | 35% | Nằm phẳng / Không cần | 150×150 mm | **CHƯA ĐẠT — khối bao tham chiếu, chờ V-9** | [c06-3_ngon-chan-S4.stl](c06-3_ngon-chan-S4.stl) |
| 6 | stl_c08_1 | C08-1 | Bánh răng bị động S2 Z48 (mô-đun 1,25, tỉ số 4:1) | 1 | Ø62,5 × 8 mm | 60% | Nằm phẳng mặt răng (4 wall) / Không cần | 150×150 mm | CHỐT (thân bánh răng; lỗ trục Ø6) | [c08-1_banh-rang-Z48.stl](c08-1_banh-rang-Z48.stl) |
| 7 | stl_c08_2 | C08-2 | Pinion chủ động S2 Z12 (mô-đun 1,25) | 1 | Ø17,5 × 8 mm | 80% | Nằm phẳng (4 wall) / Không cần | 150×150 mm | CHỐT (thân bánh răng; **chưa có lỗ spline** — chờ V-9; N-P0-02 đã xong, xem bước 5 lắp ráp) | [c08-2_pinion-Z12.stl](c08-2_pinion-Z12.stl) |
| 8 | stl_c09_1 | C09-1/2 | Ống hộp tay Đoạn 1 (44×38, dài 180) + Pinion S1 r=14 | 1 | 180 × 44 × 38 mm | 35% | Nằm ngang dọc thớ chống uốn (3 wall) / Hỗ trợ nhẹ khe rãnh trên | 200×200 mm (máy 180×180 không vừa!) | CHỐT (ống; pinion **nay đã có file riêng** — xem c09-2 dưới, chưa có lỗ spline — chờ V-9) | [c09-1_ong-doan-1.stl](c09-1_ong-doan-1.stl) + [c09-2_pinion-S1.stl](c09-2_pinion-S1.stl) |
| 9 | stl_c10_1 | C10-1/2 | Ống hộp tay Đoạn 2 (38×32, dài 180) + Thanh răng | 1 | 180 × 38 × 32 mm | 35% | Nằm ngang dọc thớ (3 wall) / Không cần | 200×200 mm | CHỐT | [c10-1_ong-doan-2.stl](c10-1_ong-doan-2.stl) |
| 10 | stl_c11_1 | C11-1/2 | Ống hộp tay Đoạn 3 PETG (32×26, dài 180) + Cổ hạ 25 | 1 | 186 × 32 × 42 mm | 35% | Nằm ngang dọc thớ (3 wall) / Hỗ trợ dưới cổ hạ 25 mm | 200×200 mm | CHỐT (ống; **file STL hiện là ống trơn 180×32×26, CHƯA CÓ vát lõm Lệnh 04** — xem §2) | [c11-1_ong-doan-3.stl](c11-1_ong-doan-3.stl) |
| 11 | stl_c12_1 | C12-1..3 | Cụm kẹp 2 ngón rãnh V kép S3 (ngón 28 mm, rộng **41,7 mm** khi đóng — Lệnh 04, cũ 40 mm) | 1 | 42 × 40 × 44 mm | 45% | Nằm phẳng mặt bánh răng / Không cần | 150×150 mm | **CHƯA ĐẠT — rãnh V chờ V-C4 + file STL HIỆN LÀ MÁ CŨ Lệnh 03, chưa đồng bộ má mới Lệnh 04 + cụm C12 CẦN THIẾT KẾ LẠI** (xem §2) | [c12-1_cum-kep.stl](c12-1_cum-kep.stl) |

**Kết quả: 11/11 mục đã có file STL thật (Lệnh 03, 02/12/2026). Trong đó 3 mục còn
CHƯA ĐẠT để in loạt (c04_6, c06_3, c12_1 — xem §2): file có nhưng chi tiết bên trong
còn chờ đo thật. Cấm in loạt trước khi đo xong 4 gate P0.**
**Kiểm lại Lệnh 04 (02/12/2026, đo bbox lại toàn bộ 12 file trên đĩa):** c09-2
30,0×29,8×6,0 ✓; c08-2 17,5×17,5×8,0 ✓; c12-1 42×40×44 — bbox ngoài khớp spec
nhưng má trong vẫn là má cũ Lệnh 03 (xuyên bóng 5,37 mm), chưa đồng bộ má mới Lệnh 04
(xem §2); c11-1 180×32×26 — ống trơn, chưa có vát lõm đáy 6 mm Lệnh 04 (xem §2).
4 file thiếu C04-5, C06-4, C12-2, C12-3 vẫn chưa bổ sung được (xem §3b).

## 2. Chi tiết từng file STL đã có

### c03-1_loi-con-lan.stl — Lõi con lăn (C03-1)
- Hình trụ Ø34 × 196 mm, lỗ trục Ø6 xuyên suốt (cho trục thép C03-4 Ø6×224).
- 256 facet, thể tích 171.305 mm³ (lý thuyết 172.411 mm³ — chênh do xấp xỉ 32 cạnh).
- Bọc thêm ống cao su 5 mm/bên để đạt Ø44 tổng (C03-2, mua sẵn).
- ⚠️ **Chưa có trong file này:** 8 cánh gạt con lăn C03-3 (quét tối đa Ø44, dài 192 mm) —
  bề dày/bề rộng từng gờ chưa ghi trong nguồn chuẩn nên chưa vẽ được; cần xuất từ CAD
  (8 gờ ở bán kính 22,0 mm, không vượt Ø44).

### c03-5_goi-truc-con-lan.stl — Gối trục con lăn (C03-5) — ×2
- Hộp 10 × 28 × 28 mm, lỗ xuyên Ø22 theo trục X (trục con lăn).
- 200 facet, thể tích 4.063 mm³ (lý thuyết 4.039 mm³ — chênh do xấp xỉ 32 cạnh).
- Đặt tại X 10–20 / 220–230, mép trong đúng X=20/220, không lấn cửa hút X 20–220.
- ⚠️ **Lỗ Ø22 theo chuẩn catalogue bạc đạn 606ZZ (6×22×6 mm) — CHƯA ĐO trên bạc đạn thật.**
  Phải đo Ø ngoài ổ bi thật trước khi in; nếu ổ thật khác Ø22 thì sửa STL. Không tự ý đổi
  khi chưa đo.

### c05-5_puli-20.stl — Puli dẫn động băng tải (C05-5) — ×4
- Hình trụ Ø20 × 40 mm, lỗ trục Ø4 xuyên suốt (trục inox Ø4 theo C05).
- 256 facet, thể tích 11.986 mm³ (lý thuyết 12.064 mm³).
- Vị trí 4 puli: làn 1 trước (120, 132), làn 1 sau (120, 228), làn 2 sau (170, 228),
  làn 2 trước (170, 66); tâm Z=50. Lọt 4 ô khoét 44×24 trên sàn C01-1.
- ⚠️ Rãnh dẫn đai trên mặt puli chưa ghi trong nguồn chuẩn — puli STL này là trụ trơn;
  cần xác nhận có cần rãnh đai hay không trước khi in loạt.

### c09-1_ong-doan-1.stl — Ống hộp tay Đoạn 1 (C09-1)
- Ống hộp rỗng 2 đầu: ngoài 44×38 mm, thành 2,5 mm (lòng 39×33), dài 180 mm.
- 32 facet, thể tích 69.300 mm³ (khớp lý thuyết 100%).
- ⚠️ **Chưa có trong file này:** rãnh trên rộng 10 mm cho thanh răng Đoạn 2 (C10-2) và rãnh
  cáp đồng bộ 2:1 — vị trí/chiều dài rãnh chưa ghi đủ trong `PETG_STL_LIST` nên chưa khoét;
  đối chiếu mô hình 3D rồi bổ sung trước khi in. Pinion S1 r=14 (C09-2) là bánh răng —
  cần xuất từ CAD (xem §3).

### c10-1_ong-doan-2.stl — Ống hộp tay Đoạn 2 (C10-1)
- Ống hộp rỗng 2 đầu: ngoài 38×32 mm, thành 2,5 mm (lòng 33×27), dài 180 mm.
- 32 facet, thể tích 58.500 mm³ (khớp lý thuyết 100%).
- Khe trượt 0,50 mm/bên với Đoạn 1 (lòng 39×33) và Đoạn 3 (ngoài 32×26 trong lòng 33×27).
- ⚠️ Thanh răng Đoạn 2 (C10-2, rộng 7 mm) chưa có STL — biên dạng răng (mô-đun, chiều dài)
  chưa ghi trong nguồn chuẩn; cần xuất từ CAD.

### c11-1_ong-doan-3.stl — Ống hộp tay Đoạn 3 (C11-1)
- Ống hộp rỗng 2 đầu: ngoài 32×26 mm, thành 2,2 mm (lòng 27,6×21,6), dài 180 mm.
- 32 facet, thể tích 42.451 mm³ (khớp lý thuyết 100%).
- Vật liệu PETG (không dùng Formex — Lệnh 02 C11-1).
- ⚠️ Cổ tay hạ 25 mm (C11-2) chưa có trong file này — kích thước đầy đủ của cổ hạ
  (rộng/dày) chưa ghi trong nguồn chuẩn; cần xuất từ CAD.
- ⚠️ **CHƯA CÓ VÁT LÕM Lệnh 04 (N-P0-05a):** code Lệnh 04 chia ống thành 2 đoạn — đoạn
  gần (tube-local z 0..−105, đủ tiết diện 32×26) + đoạn xa (z −105..−180, dài 75 mm,
  **đáy nâng 6 mm**: ngoài y −7..13, lỗ trong y −4,8..10,8, giữ thành đáy 2,2 mm) để
  hết chạm con lăn ở R1 (đáy ống tại giao con lăn Z=64,3 → 69,5 mm, hở đỉnh con lăn
  Z=68 đúng 1,5 mm). **File STL hiện tại vẫn là ống trơn đủ tiết diện (đo lại bbox
  180,0×32,0×26,0 mm, Lệnh 04) — chưa có vát lõm; KHÔNG in file này làm ống Đoạn 3
  cuối.** Xuất lại từ CAD sau khi đội ý tưởng chốt dẫn hướng/miếng chêm cho đoạn vát
  (xem ghi chú dưới).
- ⚠️ **Đoạn vát không còn tỳ lên thành trong ống Đoạn 2 (hở 6,5 mm)** — ống Đoạn 3 vát
  lõm mất điểm tựa đáy trong lòng Đoạn 2; **cần thêm dẫn hướng/miếng chêm** (đội ý
  tưởng quyết hình thức + vị trí, gate V-C4) trước khi chốt bản vẽ ống Đoạn 3.

### c08-1_banh-rang-Z48.stl — Bánh răng bị động S2 Z48 (C08-1) — MỚI (Lệnh 03)
- Bánh răng trụ thẳng: m=1,25, Z=48, pitch Ø60,0, vòng đỉnh Ø62,5, vòng chân Ø56,875,
  dày 8 mm, lỗ trục Ø6 xuyên suốt (ổ 606ZZ có lỗ Ø6 + "trục thép Ø6" ở C08).
- Răng hình thang xấp xỉ (góc áp lực 20° chuẩn — chưa phải biên dạng involute thật);
  nửa bề dày răng tại vòng pitch đúng π·m/2 = 1,9635 mm; tâm cách pinion Z12 đúng 37,5 mm.
- 1.056 facet, thể tích 22.377 mm³ (đĩa gốc ~20.043 + 48 răng ~2.334 — khớp tính tay).
- Đo lại bbox: 62,49×62,49×8,00 mm — ngắn hơn Ø62,5 đúng 0,01 mm do đỉnh răng là dây
  cung (không phải cung tròn); bán kính đỉnh lớn nhất đo được đúng 31,25 mm; sai số
  0,01 mm < dung sai ±0,5 mm. Lỗ Ø6 đo được bán kính nhỏ nhất đúng 3,0 mm.
- Sinh bởi [gen_stl_bot3.py](gen_stl_bot3.py) — sinh lại sau mỗi lần đổi số răng/mô-đun.
- ⚠️ Đo độ rơ ăn khớp ≤0,3 mm trên mẫu in thật (chưa đo). Răng involute thật cần xuất
  từ CAD nếu đội ý tưởng yêu cầu chính xác hơn răng thang.

### c08-2_pinion-Z12.stl — Pinion chủ động S2 Z12 (C08-2) — MỚI (Lệnh 03)
- Bánh răng trụ thẳng: m=1,25, Z=12, pitch Ø15,0, vòng đỉnh Ø17,5, vòng chân Ø11,875,
  dày 8 mm. Nửa bề dày răng tại chân đã kẹp 0,48·pitch để răng kề không chồng nhau.
- 384 facet, thể tích 1.463 mm³. Đo lại bbox: 17,47×17,47×8,00 mm (ngắn hơn Ø17,5
  đúng 0,03 mm do đỉnh răng là dây cung; bán kính đỉnh lớn nhất đúng 8,75 mm).
- ⚠️ **CHƯA CÓ LỖ TRỤC** — pinion lắp lên spline servo MG996R; kích thước spline chưa
  đo (V-9). Đồng trục S2 đã xong (đồng bộ cuối Lệnh 03: spline (X=184,5; Y=241;
  Z=172,98) = đúng trục pinion). Không khoan lỗ tròn Ø6 (lỗ tròn sẽ trượt trên spline).
  Chờ đo spline thật rồi mới khoan/phay lỗ lắp (vít chí M3 hoặc lỗ then).

### c09-2_pinion-S1.stl — Pinion S1 Z22 (C09-2) — MỚI (đồng bộ cuối Lệnh 03)
- Bánh răng trụ thẳng: m=1,25, Z=22, pitch Ø27,5, vòng đỉnh Ø30,0, vòng chân Ø24,375,
  dày 6 mm (theo `SUB_PARTS_56` C09-2 "r=14 mm (m=1,25, Z22)" + code
  `createSpurGearGeometry(22, 1.25, 6, 3.0)`; r=14 là bán kính vòng chia danh nghĩa
  13,75 mm làm tròn). Hành trình đủ 275 mm (L 185→460). Vị trí lắp: arm-local
  (0, 34, −74) = đúng tâm spline S1 sau khi sửa đồng trục N-P0-01 (servo S1 tại
  arm-local (23, 34, −64)); trục bánh răng dọc X arm-local khi lắp.
- 544 facet, thể tích 3.607 mm³. Đo lại bbox: **29,98 × 29,83 × 6,00 mm** — X ngắn hơn
  Ø30,0 đúng 0,02 mm do đỉnh răng là dây cung; Y ngắn hơn (29,83) do pha răng: 22 răng
  nên không có đỉnh răng nào nằm đúng hướng Y — **không phải lỗi**: bán kính đỉnh lớn
  nhất đo được đúng 15,00 mm (vòng đỉnh Ø30,0 đủ). Chênh với code (vòng đỉnh Ø29,75
  do code dùng addendum 0,9·m thay vì 1,0·m chuẩn) chỉ 0,25 mm đường kính, trong dung
  sai ±0,5 mm.
- ⚠️ **CHƯA CÓ LỖ TRỤC** — như Z12: pinion lắp lên spline servo MG996R (code có lỗ Ø6
  nhưng STL chưa khoét — lỗ tròn trơn sẽ trượt trên spline). Chờ đo spline thật (V-9)
  rồi khoan/phay lỗ lắp (vít chí M3 hoặc lỗ then).
- Sinh bởi [gen_stl_bot3.py](gen_stl_bot3.py) — sinh lại sau mỗi lần đổi số răng/mô-đun.

### c04-6_chup-che-sang.stl — Chụp che sáng TCS3200 (C04-5/6) — MỚI (Lệnh 03) — CHƯA ĐẠT
- Hộp mở đáy: ngoài 26×40×38 mm, thành 2 mm (thành 2 mm là giả định tạm — không có
  trong nguồn, ghi rõ để đo lại), lòng trong 22×36×36 mm. 60 facet, thể tích 11.058 mm³.
- Đo lại bbox: 26,00×40,00×38,00 mm — khớp spec.
- ⚠️ **CHƯA ĐẠT — chờ V-10:** mô-đun GY-31 là 31×31 mm (BOM b09) — lòng chụp rộng
  36 mm theo Y thì vừa, nhưng chỉ 22 mm theo X thì KHÔNG vừa nếu gá đặt cạnh 31 mm
  theo X. Phải đo GY-31 thật rồi mới biết chụp có vừa không; nếu không vừa thì sửa
  kích thước chụp. **Không in trước V-10.** Gá gắn GY-31 (C04-5) chưa có kích thước
  riêng trong file này — chờ đo GY-31 thật.

### c06-3_ngon-chan-S4.stl — Ngón chặn S4 & gá SG90 (C06-3/4) — MỚI (Lệnh 03) — CHƯA ĐẠT
- **KHỐI BAO THAM CHIẾU 44×24×16 mm — KHÔNG PHẢI CHI TIẾT IN ĐƯỢC.** 12 facet,
  thể tích 16.896 mm³ (= 44×24×16 đúng). Đo lại bbox khớp spec.
- Lý do chỉ làm khối bao: SG90 22,5×12,2×22,8 mm (BOM b07) không thể nằm gọn trong
  khối 44×24×16 với thành đủ dày (ổ 22,5 theo chiều 24 chỉ còn 0,75 mm mỗi bên) —
  hình dạng thật của ngón + gá chưa đủ số đo. **Không in khối này làm chi tiết.**
  Chờ đo SG90 thật (V-9) rồi vẽ lại ngón + gá đúng hình.
- Tên solid trong file ghi rõ `KHONG_IN` để không ai in nhầm.

### c12-1_cum-kep.stl — Cụm kẹp 2 ngón rãnh V kép S3 (C12-1..3) — MỚI (Lệnh 03) — CHƯA ĐẠT
- Yoke 42×12×36 + 2 ngón dài 28 mm (Lf) tại X=±14,5, rộng mỗi ngón 9 mm, cao 16 mm
  (theo VERIFICATION_BOT3 §7.6: ngón ở y −8..+8) + tấm đậy trên + 2 đĩa đồng bộ tạm Ø12.
- Rãnh V lớn 90° trên mặt trong mỗi ngón, **sâu TẠM 6 mm** (chưa đo — chờ V-C4).
  Rãnh V nhỏ Ø10 (kẹp cột cờ) **CHƯA VẼ** — độ sâu/chiều dài chưa đo.
- 336 facet, thể tích 28.232 mm³. Đo lại bbox: 42,00×40,00×44,00 mm — khớp spec
  (đo lại Lệnh 04, bbox ngoài KHÔNG đổi).
- ⚠️ **CHƯA ĐẠT — chờ V-C4:** độ sâu rãnh V thật + thử gắp bóng Ø40 ở trạm 10/10
  lần mới chốt được rãnh. Lỗ trục ngón M3×14 chưa có trong file — bổ sung sau khi
  chốt rãnh V.
- ⚠️ **FILE NÀY VẪN LÀ MÁ KẸP CŨ LỆNH 03 — CHƯA ĐỒNG BỘ MÁ MỚI LỆNH 04 (N-P0-06):**
  má trong file có mặt trong ở x≈±12,25 mm (xuyên bóng Ø40 tới 5,37 mm ở trạng thái
  đóng — số 7,59 mm trong kiểm chứng Lệnh 03 là SAI, đã hiệu chỉnh). Code Lệnh 04 đã
  dời má bóng ra local x=±7,6, mỏng 2,5 mm → mặt trong **±18,35 mm, tiếp tuyến bóng
  (xuyên 0 mm)**, kẹp đóng rộng phủ bì **41,7 mm** — nhưng file STL này **không được
  sinh lại ở Lệnh 04** (script `gen_stl_bot3.py` vẫn vẽ má cũ) nên **KHÔNG in file
  này làm má kẹp cuối**. Má dưới xích đạo đã xong từ Lệnh 03 (N-P1-04 đóng:
  `vPadBall` z −24..−14, tâm bóng z=−12) — lỗi còn lại là mặt trong má quá gần tâm,
  không phải lỗi "trên xích đạo" (câu cũ trong mục này đã sửa).
- 🛑 **CỤM C12 CẦN THIẾT KẾ LẠI (tàn dư N-P0-06, gate V-C4, đội ý tưởng — Lệnh 04):**
  chỉ sửa má bóng KHÔNG đủ — ở trạng thái đóng (open=0), **servo S3, yoke, má cờ,
  thân ngón vẫn nằm trong khối bóng Ø40** (xuyên 6,1–18 mm: thân ngón 6,1 mm; yoke
  14,5 mm; má cờ 14,8 mm; thân servo S3 17 mm; bích servo 18 mm). Cần: dời má cờ
  ra khỏi khối bóng hoặc lên trên xích đạo, nâng servo + yoke lên trên đỉnh bóng,
  nới trục quay. **File c12-1 hiện tại chỉ chứa hình học kẹp Lệnh 03 (má cũ, chưa đồng
  bộ má mới Lệnh 04 — xem trên), KHÔNG phải cụm kẹp hoàn chỉnh — không ghi "đã xong"
  cho C12.** Không đổi điểm
  kẹp/góc thả khi thiết kế lại (sẽ làm mất hiệu lực các tư thế pickup/R1/R2/R3 đã
  kiểm chứng).
- ⚠️ **RÀNG BUỘC VẬN HÀNH MỚI (Lệnh 04): kẹp PHẢI ĐÓNG (open=0) khi ở trong khe trạm
  44 mm.** Má bóng tiếp tuyến bóng ở open=0 nên kẹp trượt qua bóng mà không cần mở;
  mở kẹp trong khe làm góc má/thân ngón văng ngoài 44 mm và va vách trạm (đo ở
  pickup grip=0,3: góc má xuyên 2,7 mm). Khe trạm lệch +0,5 mm so với trục tay
  (tâm khe X=171 so với tay X=170); kẹp đóng rộng 41,7 mm vừa khe: hở 0,65 mm trái
  / 1,65 mm phải.

## 3. Chi tiết chưa có file STL — cần xuất từ CAD

| Mã mảnh | Chi tiết | Lý do chưa có STL |
|---|---|---|
| C10-2 | Thanh răng Đoạn 2 (rộng 7 mm) | Biên dạng răng + chiều dài chưa ghi — cần xuất từ CAD. |
| C11-2 | Cổ tay hạ 25 mm | Kích thước đầy đủ (rộng/dày) chưa ghi — cần xuất từ CAD. |
| C03-3 | Cánh gạt con lăn ×8 | Bề dày/bề rộng từng gờ chưa ghi — cần xuất từ CAD (quét tối đa Ø44). |

Lưu ý: Z48/Z12, pinion S1 và cụm kẹp nay đã có file (xem §2) — nhưng Z12 và pinion S1
chưa có lỗ spline (chờ V-9), cụm kẹp còn rãnh V tạm; 3 mục trên vẫn hoàn toàn chưa có file.

## 3b. 4 mã từng ghi "có STL" nhưng KHÔNG có file trên đĩa (N-P1-15, Lệnh 04)

Độ phủ thật vẫn **37/56** (14 laser + 12 STL + 11 BOM) — **0/4 file bổ sung được ở
Lệnh 04**. Script `gen_stl_bot3.py` chỉ sinh 6 file đã có (c08-1, c08-2, c09-2, c04-6,
c06-3, c12-1) và **không có hàm sinh cho 4 mã dưới đây** — không sinh mù từ số chưa đo.

| Mã mảnh | Chi tiết | Vì sao chưa có file (Lệnh 04) |
|---|---|---|
| C04-5 | Cụm TCS3200 + gá (GY-31) | Chưa có kích thước gá riêng — file c04-6 chỉ là chụp che sáng (26×40×38, CHƯA ĐẠT); gá GY-31 chờ đo module thật V-10 (GY-31 31×31 mm). Không vẽ gá khi chưa biết mặt bắt/khe đọc. |
| C06-4 | Gá servo S4 (gá chữ U giữ SG90) | Chờ đo SG90 thật V-9 — file c06-3 chỉ là khối bao tham chiếu 44×24×16 (KHÔNG IN), không phải gá. Không vẽ gá khi chưa có kích thước servo thật. |
| C12-2 | Rãnh V kép (Ø40/Ø10) trên ngón kẹp | Không phải chi tiết rời — là rãnh trên mặt trong 2 ngón trong file c12-1 (rãnh lớn tạm sâu 6 mm, rãnh nhỏ Ø10 chưa vẽ). Không có file riêng; chốt độ sâu rãnh sau thiết kế lại cụm C12 (gate V-C4). |
| C12-3 | Yoke kẹp đồng bộ (rộng phủ bì 41,7 mm) | Hình học yoke đã nằm trong file c12-1 (hộp 42×12×36) nhưng **không có file STL riêng**; yoke trong file đó thuộc cụm kẹp cũ Lệnh 03 và sẽ đổi khi thiết kế lại C12 (gate V-C4). Xuất file riêng từ CAD sau khi chốt thiết kế lại. |

## 4. Chi tiết PETG chưa đo — không in trước khi đo

| Mã mảnh | Chi tiết | Chặn bởi |
|---|---|---|
| C04-5/6 | Gá & chụp che sáng TCS3200 (26×40×38 mm) | V-10 — đo kích thước module GY-31 thật. Đã có file hộp mở đáy tạm (xem §2) nhưng **CHƯA ĐẠT** — kiểm tra vừa GY-31 31×31 mm trước khi in. In PETG đen mờ. |
| C06-3/4 | Ngón chặn S4 & gá servo SG90 trạm chờ (44×24×16 mm) | V-9 — đo kích thước SG90 thật + kiểm 180°/360°. Đã có file khối bao tham chiếu (xem §2) — **KHÔNG in**, chờ vẽ lại đúng hình. |
| C02-2 | Gá động cơ TT ×2 (gá chữ U rãnh điều chỉnh) | V-3 — đo kích thước TT thật (số chuẩn 70×22×18 mm, trục Ø5,4 mm chỉ để tham khảo, không chốt cắt). |
| C05-7 | Motor M4 + gá (TT 1:48 + gá PETG) | V-3 — như trên; vị trí dời về X=206–228, Y=114–180 (trước trụ phải C07). |
| C08-4 | Gá servo S2 (MG996R) | V-9 — đo MG996R thật; gá trong khe trụ X 156–196, Y 218–256, Z 152–192. |
| C09-4 | Servo S1 (MG996R) + gá | V-9 — tâm X=170 (chiếm X 160–180 trong khe 58 mm). |
| C12-4 | Servo S3 (SG90) + gá | V-9 — đo SG90 thật; lực kẹp ~12 N. |
| C07-2 | Gối ổ bi 606ZZ trên đỉnh trụ (đế tay) | Không có trong `PETG_STL_LIST`; kích thước đầy đủ chưa ghi — cần bổ sung số liệu từ mô hình 3D trước khi vẽ STL. |
| C08-3 | Hộp số + nắp hộp số (X 210–228, Y 202–258, Z 158–244) | Không có trong `PETG_STL_LIST`; cần xuất từ CAD (nắp gọn trong Y≤258). |
| C09-3 | Cáp đồng bộ 2:1 + 2 puli (tại X=196, ngoài vách phải Đoạn 1) | Chiều dài cáp + Ø puli chưa ghi — đo sau khi lắp thử. |

## 5. Ghi chú in

1. Ống tay dài 180 mm — **máy in khổ 180×180 mm KHÔNG vừa** (cần khổ tối thiểu 200×200 mm).
   Kiểm tra khổ máy trước khi in; không cắt ngắn ống để vừa máy nhỏ.
2. In ống tay nằm ngang dọc thớ chống uốn (3 wall); dán dải PTFE 0,3 mm giảm ma sát ở khớp trượt.
3. Sau khi in: thử trượt mẫu thật (không kẹt ở khe 0,50 mm/bên), đo võng đầu tay ≤5 mm tại R3 (V-C6),
   thử gắp bóng Ø40 ở trạm 10/10 với ngón 28 mm (V-C4) trước khi tin ngón ngắn.
