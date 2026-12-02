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
| 5 | stl_c06_3 | C06-3/4 | Bộ cổng trượt S4 (tấm notch + 2 trụ ray + 2 chân bắt sàn + cam Ø45 + gá servo trái) — Lệnh 06 | 1 | 106,5 × 45,0 × 110,0 mm | 35% | Nằm phẳng / Không cần | 150×150 mm | **CHƯA ĐẠT — cổng trượt mới Lệnh 06, chờ bench V-C4 (follower cam→tấm + độ cứng trụ ray); file cũ khối bao 44×24×16 KHÔNG IN** | [c06-3_bo-cong-truot-s4_l06.stl](c06-3_bo-cong-truot-s4_l06.stl) |
| 6 | stl_c08_1 | C08-1 | Bánh răng bị động S2 Z48 (mô-đun 1,25, tỉ số 4:1) | 1 | Ø62,5 × 8 mm | 60% | Nằm phẳng mặt răng (4 wall) / Không cần | 150×150 mm | CHỐT (thân bánh răng; lỗ trục Ø6) | [c08-1_banh-rang-Z48.stl](c08-1_banh-rang-Z48.stl) |
| 7 | stl_c08_2 | C08-2 | Pinion chủ động S2 Z12 (mô-đun 1,25) | 1 | Ø17,5 × 8 mm | 80% | Nằm phẳng (4 wall) / Không cần | 150×150 mm | CHỐT (thân bánh răng; **chưa có lỗ spline** — chờ V-9; N-P0-02 đã xong, xem bước 5 lắp ráp) | [c08-2_pinion-Z12.stl](c08-2_pinion-Z12.stl) |
| 8 | stl_c09_1 | C09-1/2 | Ống hộp tay Đoạn 1 (44×38, dài 180) + Pinion S1 r=14 | 1 | 180 × 44 × 38 mm | 35% | Nằm ngang dọc thớ chống uốn (3 wall) / Hỗ trợ nhẹ khe rãnh trên | 200×200 mm (máy 180×180 không vừa!) | CHỐT (ống; pinion **nay đã có file riêng** — xem c09-2 dưới, chưa có lỗ spline — chờ V-9) | [c09-1_ong-doan-1.stl](c09-1_ong-doan-1.stl) + [c09-2_pinion-S1.stl](c09-2_pinion-S1.stl) |
| 9 | stl_c10_1 | C10-1/2 | Ống hộp tay Đoạn 2 (38×32, dài 180) + Thanh răng | 1 | 180 × 38 × 32 mm | 35% | Nằm ngang dọc thớ (3 wall) / Không cần | 200×200 mm | CHỐT | [c10-1_ong-doan-2.stl](c10-1_ong-doan-2.stl) |
| 10 | stl_c11_1 | C11-1/2/3 | Ống hộp tay Đoạn 3 PETG (32×26, dài 180) + Cổ hạ 25 + Tấm đệm C11-3 32×26×15 (Lệnh 06) | 1 | 200,0 × 32,0 × 26,0 mm (vát lõm đáy 7 mm + tấm đệm C11-3, Lệnh 06) | 35% | Nằm ngang dọc thớ (3 wall) / Hỗ trợ dưới cổ hạ 25 mm | 200×200 mm | CHỐT (ống; **file STL ĐÃ XUẤT LẠI Lệnh 06 — bbox 200,0×32,0×26,0, thể tích 48.512,7 mm³, 180 facet** — xem §2) | [c11-1_ong-doan-3_l06.stl](c11-1_ong-doan-3_l06.stl) |
| 11 | stl_c12_1 | C12-1..3 | Cụm kẹp Phương án D S3 (1 hàm động cong + 1 hàm cố định V-block, Lf=23 mm, rộng phủ bì **49 mm** khi đóng — Lệnh 05; S3 +15X, Lệnh 06) | 1 | 68,4 × 36 × 43 mm (chỉ PETG; xem §2) | 45% | Nằm phẳng mặt hàm / Không cần | 150×150 mm | **CHƯA ĐẠT — rãnh V + chồng lấn cao su 0,5 mm chờ đo thật V-C4; file STL ĐÃ XUẤT LẠI Lệnh 06 (bbox 68,4×36×43, thể tích 11.520,3 mm³, S3 +15X)** (xem §2) | [c12-1_cum-kep_l06.stl](c12-1_cum-kep_l06.stl) |

**Kết quả: 11/11 mục đã có file STL thật (Lệnh 03, 02/12/2026). Trong đó 3 mục còn
CHƯA ĐẠT để in loạt (c04_6, c06_3, c12_1 — xem §2): file có nhưng chi tiết bên trong
còn chờ đo thật. Cấm in loạt trước khi đo xong 4 gate P0.**
**Kiểm lại Lệnh 05 (02/12/2026, đo bbox lại toàn bộ 12 file trên đĩa + xuất lại 2 file):**
c09-2 30,0×29,8×6,0 ✓; c08-2 17,5×17,5×8,0 ✓; **c11-1 180,0×32,0×26,0 — ĐÃ CÓ vát lõm
đáy sâu 7 mm (đoạn xa X<−15,5 đáy ngoài Z=−6, lòng trong Z=−3,8; thể tích 40.232,7 mm³,
khớp lý thuyết 40.232,7 mm³)**; **c12-1 53,70×36,00×43,00 mm — ĐÃ LÀ cụm kẹp Phương án D
(264 facet, thể tích 10.138,0 mm³; chỉ PETG — 8 má cao su rãnh V, pin thép Ø4, tay đòn
thép và servo S3 KHÔNG nằm trong file này, xem §2)**. 2 file cũ đã lưu backup ngoài repo
(`/tmp/c11-1_old.stl`, `/tmp/c12-1_old.stl`) — **KHÔNG in 2 file cũ**.
4 file thiếu C04-5, C06-4, C12-2, C12-3 vẫn chưa bổ sung được (xem §3b — C12-2/C12-3
nay đã có lý do mới theo Phương án D).
**Kiểm lại Lệnh 06 (02/12/2026, đo bbox lại bằng script `/tmp/verify_stl.py` + xuất lại 3 file
`python3 gen_stl_bot3.py l06`):** **c11-1 200,0×32,0×26,0 mm — ĐÃ XUẤT LẠI** (180 facet,
thể tích **48.512,7 mm³**: ống Lệnh 05 180 mm + tấm đệm C11-3 32×26×15, lỗ 20×14, ở
X −110..−95, cách đầu ống 5 mm); **c12-1 68,4×36,0×43,0 mm — ĐÃ XUẤT LẠI** (264 facet,
thể tích **11.520,3 mm³**: Phương án D + S3 dời +15X → X tới 41,7; gờ 4,25 mm; má V cờ
z=−16,09); **c06-3 106,5×45,0×110,0 mm — FILE MỚI** (224 facet, thể tích **16.842,7 mm³**:
tấm trượt notch + 2 trụ ray + 2 chân bắt sàn + đĩa cam Ø45×3 + gá servo trái; hệ STL:
X = spec X−90, Y = spec Y−59, Z = spec Z−56; đĩa cam ở vị trí ĐÓNG, tâm lệch +22,5 mm
theo +Z so với trục S4; đĩa đặc, KHÔNG khoan lỗ trục — khoan lỗ Ø5 tại điểm lệch tâm
22,5 mm (trên mép đĩa) khi lắp). 3 file cũ trên đĩa giữ nguyên tên cũ
(`c06-3_ngon-chan-S4.stl`, `c11-1_ong-doan-3.stl`, `c12-1_cum-kep.stl`) — **KHÔNG in
3 file cũ**.
⚠️ **Lỗi winding phát hiện Lệnh 06:** hàm `cylinder_y` cũ trong `gen_stl_bot3.py` có
winding NGƯỢC (thể tích có dấu −1.539,1 mm³ so với lý thuyết +1.570,8 cho trụ r=5 h=20)
— boss trong file `c12-1_cum-kep.stl` Lệnh 05 trên đĩa bị ngược hướng (đa số slicer tự
sửa, nhưng là lỗi thật). **Đã sửa cả `cylinder_y` và `cylinder_x` mới** (đảo thứ tự tam
giác; kiểm lại: cylinder_y +1.539,1, cylinder_x +1.560,7, box +1.000,0 đúng lý thuyết).
File Lệnh 05 trên đĩa KHÔNG xuất lại trong đợt này — nếu xuất lại Lệnh 05 thì file mới
sẽ đúng.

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

### c11-1_ong-doan-3.stl — Ống hộp tay Đoạn 3 (C11-1) — ĐÃ XUẤT LẠI Lệnh 05
- Ống hộp rỗng 2 đầu: ngoài 32×26 mm, thành 2,2 mm (lòng 27,6×21,6), dài 180 mm.
- **VÁT LÕM Lệnh 05 (R1-a, N-P0-05a/N-P1-18):** ống chia 2 đoạn — đoạn gần (tube-local
  z 0..−105, đủ tiết diện 32×26) + đoạn xa (z −105..−180, dài 75 mm, **đáy nâng 7 mm**:
  ngoài y −6..13, lỗ trong y −3,8..10,8, giữ thành đáy 2,2 mm). Đo lại file STL mới:
  bbox **180,0×32,0×26,0 mm**, đoạn xa đáy ngoài Z=−6, lòng trong Z=−3,8; 132 facet,
  thể tích **40.232,7 mm³** (khớp lý thuyết 40.232,7 mm³: đoạn gần 235,84×105 +
  đoạn xa 205,04×75 + bậc vát ~91,5). Sinh bởi `gen_stl_bot3.py l05`
  (`tube_c11_1_l05`, số lấy trực tiếp từ `geometryBuilders.ts` Lệnh 05).
- **XUẤT LẠI Lệnh 06 (`c11-1_ong-doan-3_l06.stl`):** ống Lệnh 05 (180 mm, vát lõm 7 mm)
  + **tấm đệm C11-3 32×26×15 mm, lỗ 20×14** ở X −110..−95 (cách đầu ống 5 mm — đúng
  vị trí cổ hạ C11-2 không có trong file này). Đo lại file STL mới: bbox
  **200,0×32,0×26,0 mm**, 180 facet, thể tích **48.512,7 mm³**. Sinh bởi
  `gen_stl_bot3.py l06` (`tube_c11_1_l06`). File cũ `c11-1_ong-doan-3.stl` giữ nguyên
  trên đĩa — **KHÔNG in file cũ**.
- Vật liệu PETG (không dùng Formex — Lệnh 02 C11-1).
- ⚠️ Cổ tay hạ 25 mm (C11-2) chưa có trong file này — kích thước đầy đủ của cổ hạ
  (rộng/dày) chưa ghi trong nguồn chuẩn; cần xuất từ CAD.
- ⚠️ Số cũ đã đính chính: "đáy ống tại giao con lăn Z=64,3 → 69,5 mm, hở đỉnh con lăn
  1,5 mm" của Lệnh 04 là **SAI phương pháp** — đáy thật tại Y=15 là Z=71,2 mm, điểm
  sượt thật ở Y≈3,7 (xuyên 0,35 mm, N-P1-18). Vát sâu 7 mm (Lệnh 05) cho thêm 1 mm
  hở con lăn; R1-a lùi xe 55 mm xử lý nốt stFront/dầm (xem `laser/README-laser.md`).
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

### c06-3_bo-cong-truot-s4_l06.stl — Bộ cổng trượt S4 (C06-3) — MỚI (Lệnh 06) — CHƯA ĐẠT
- **Lệnh 06 — tay xoay ĐÃ BỎ, thay bằng cổng TRƯỢT ĐỨNG + cam nâng:** tấm PETG
  44×28×3 (X 149..186 + dải dưới-phải X 186..192, Z 60..88 khi đóng) trượt lên 45 mm
  (mở Z 105..133); **notch góc trên-phải X 186..192 × Z 81..100** cho pin/boss + gá
  dưới pin đi qua ở pickup; 2 trụ ray Box(2,62,3) X 145,5..147,5 / 194..196, Y 81..84,
  Z 56..118 (đứng ngoài ống Đoạn 1, dưới puli đồng bộ, ngoài boss kẹp); 2 chân bắt sàn
  Box(4,5,3,8) Z 56..59; đĩa cam Ø45×3 lệch tâm 22,5 mm, trục cam TRÁI (140,66,121),
  servo S4 tâm (127,71,121); gá servo trái (trụ đứng + tấm đỡ, dừng X=130, hở tai
  servo 1 mm). Tấm dời về Y 81..84 (trước vách ngăn Làn 1/2 Y≥85); đỉnh tấm hạ 100→88
  (Đoạn 3 chạm đáy tấm ở Z=90,3 tại pickup — tấm 28 mm vẫn chặn bóng Ø40).
- File STL mới: **bbox 106,5×45,0×110,0 mm**, 224 facet, thể tích **16.842,7 mm³**.
  Hệ STL: X = spec X−90, Y = spec Y−59, Z = spec Z−56; đĩa cam ở vị trí ĐÓNG, tâm
  lệch +22,5 mm theo +Z so với trục S4; đĩa đặc, KHÔNG khoan lỗ trục — khoan lỗ Ø5
  tại điểm lệch tâm 22,5 mm (trên mép đĩa) khi lắp. Sinh bởi `gen_stl_bot3.py l06`
  (`gate_c06_3_l06`).
- ⚠️ **CHƯA ĐẠT — chờ bench V-C4 (T2):** tiếp xúc cam→tấm CHƯA CHỐT (cam ở TRÁI tấm
  nên không tì trực tiếp — cần tay đòn follower ngang, hoặc dời trục); gá S4 thực tế
  kẹp thân servo (tai bắt vít dọc không bắt được vào tấm ngang); độ cứng 2 trụ ray
  công-xôn 62 mm (cân nhắc trụ dày 4 mm); tấm có độ rơ ngang 1,5 mm trái + 2 mm phải.
  Audit 4 vòng: **0 va chạm cổng mới ở tư thế vận hành** (62 va chạm còn lại đều là
  cặp có sẵn từ trước — đội kiểm chứng độc lập phán xét). **KHÔNG in file cũ**
  (`c06-3_ngon-chan-S4.stl` — khối bao 44×24×16, `KHONG_IN`).

### c12-1_cum-kep.stl — Cụm kẹp Phương án D S3 (C12-1..3) — ĐÃ XUẤT LẠI Lệnh 05/06
- **Phương án D (Lệnh 05, thay toàn bộ cụm cũ Lệnh 03/04):** 1 hàm động cong (dog-leg)
  + 1 hàm cố định V-block; **BỎ HẲN yoke cũ + bánh răng đồng bộ**. Trục hàm động pin
  thép Ø4 tại gripper-local (20, 0, +10), boss r=3,5 cao 20; S3 dời lên trên ống tay
  tại (0, 40, −12) — LƯU Ý: nghiên cứu ghi (0, 40, −5) nhưng vị trí đó va cổ hạ
  C11-2 nên code đã dời xuống −12 (thân servo đo lại 29,0 mm). **Lệnh 06: S3 dời
  +15 mm theo +X → (15, 40, −12), X tới 41,7; 4 má V cờ dời −4,09 mm theo z
  (z=−16,09); gờ kẹp mặt trong +1,5 mm → rộng còn 4,25 mm (biên +1,40 mm).**
- **0 mm xuyên bóng** (đo mesh Lệnh 05, đo tam giác chính xác): pin +7,73 mm; thanh
  dọc 3 mm (tâm x=±23,0) +1,50 mm; thanh chéo +3,48 mm (Lệnh 06 đính chính N-P1-24 —
  số cũ +3,98 là SAI; bản 5,2 mm là +3,82 mm); thân S3 29,0 mm (biên +9,0 mm; nghiên
  cứu tính 29,61 mm ở vị trí (0,40,−5) cũ), bích S3 25,3 mm (biên +5,3 mm); tay đòn
  +15,45 mm; gờ ngang tiếp tuyến 20,02 mm (chi tiết cứng nhỏ nhất — biên chỉ +0,02 mm,
  lưu ý khi in thử); góc dưới gờ +1,39 mm.
- File STL Lệnh 05 (chỉ PETG, trạng thái ĐÓNG open=0): **bbox 53,70×36,00×43,00 mm**,
  264 facet, thể tích **10.138,0 mm³**. **XUẤT LẠI Lệnh 06 (`c12-1_cum-kep_l06.stl`):
  bbox 68,4×36,0×43,0 mm, 264 facet, thể tích 11.520,3 mm³** (S3 +15X, gờ 4,25 mm,
  má V cờ z=−16,09). Gồm: V-block cố định (thân khối + má đứng +
  gờ ngang + tay cờ), giá S3 (2 tấm ngang + dải sau), giá đỡ pin (tấm đứng luồn
  DƯỚI boss + tấm trên/dưới + thanh nối), hàm động (boss + thanh chéo xoay + thanh
  dọc 3 mm + gờ ngang + tay cờ + đuôi ngón vây trên ống). Sinh bởi
  `gen_stl_bot3.py l05` (`gripper_c12_1_l05`, số lấy trực tiếp từ
  `geometryBuilders.ts` Lệnh 05); file Lệnh 06 sinh bởi `gen_stl_bot3.py l06`
  (`gripper_c12_1_l06`). Lưu ý: `PETG_STL_LIST` trong code **ĐÃ SỬA Lệnh 06** — nay ghi
  68,4×36×43 (đo bbox STL Lệnh 06; số ƯỚC cũ "54 × 61 × 61 mm" đã bỏ).
- **KHÔNG nằm trong file STL này (chi tiết rời, xem §3b):** 8 má cao su rãnh V
  (C12-2: 2 má bóng + 2 má cờ mỗi hàm; hộp 2×14×14 mm má bóng, 2×5×14 mm má cờ —
  cắt từ tấm cao su, KHÔNG in); pin thép Ø4×24 + tay đòn thép (b12, mua sẵn);
  servo SG90 S3 + gá (b07/C12-4, chờ đo V-9).
- Rãnh V bóng 90° bằng 2 má cao su nghiêng ±45°/hàm, mặt trong cách tâm bóng
  **19,5 mm = chồng lấn đàn hồi 0,5 mm (CHƯA ĐO — gate V-C4)**; chi tiết CỨNG phải
  ≥20,0 mm. Má cờ Ø10 dời lên y=+20..+25 (trên đỉnh bóng), mặt trong cách trục cờ
  4,5 mm (chồng lấn 0,5 mm, CHƯA ĐO — V-C4).
- ⚠️ **CHƯA ĐẠT — chờ V-C4:** kẹp thử 10/10 bóng (không rơi/không xoay) + giữ cờ
  5/5 lần + đo lại toàn bộ khoảng cách xuyên bằng đo tam giác chính xác, rồi mới
  chốt in loạt. **KHÔNG in 2 file cũ** (file cũ Lệnh 03: yoke + 2 ngón đối xứng +
  bánh răng đồng bộ, má trong ±12,25 mm xuyên bóng 5,37 mm — đã lưu backup ngoài
  repo `/tmp/c12-1_old.stl`).
- ⚠️ **RÀNG BUỘC VẬN HÀNH (Lệnh 05): kẹp PHẢI ĐÓNG (open=0) khi ở trong khe trạm
  50 mm** (nới từ 44 mm — khe là chi tiết robot, nới lên 50 mm vẫn giữ được bóng
  Ø40). Kẹp đóng rộng phủ bì **49 mm** (thanh dọc ±24,5), hở 0,5 mm/bên trong khe
  50 mm (đo M4: min 0,50 mm, trên ngưỡng audit 0,45 mm chỉ 0,05 mm).
- ⚠️ **2 vấn đề cổng S4 — ĐÃ XỬ LÝ Lệnh 06 (BUILD_NOTES §13):** tay xoay ĐÃ BỎ, thay bằng
  cổng trượt đứng + cam Ø45 (trục cam trái (140,66,121)); audit 4 vòng: **0 va chạm cổng
  mới ở tư thế vận hành**. Còn chờ bench V-C4 (T2: tay đòn follower cam→tấm + độ cứng
  2 trụ ray công-xôn 62 mm + gá kẹp thân servo S4). (Vấn đề cũ Lệnh 05: (a) lúc gắp
  (cổng ĐÓNG), thanh chéo vs tay cổng đóng chỉ hở **0,17 mm** và tấm dưới vs tay cổng
  đóng **0,25 mm** — khe dương nhưng dưới ngưỡng audit 0,45 mm; (b) khi cổng MỞ
  (lúc intake), tay cổng dài 44 mm xoay 0,95 rad thì đầu tự do quét trúng sàn khung
  C01 và khung băng C05 (c01↔c06, c05↔c06) — lỗi có từ trước, audit cũ không bao giờ
  mở cổng nên không lộ; ở 0,6 rad bóng xuyên tay ~9,45 mm nên cổng PHẢI mở ~0,95 rad.)

## 3. Chi tiết chưa có file STL — cần xuất từ CAD

| Mã mảnh | Chi tiết | Lý do chưa có STL |
|---|---|---|
| C10-2 | Thanh răng Đoạn 2 (rộng 7 mm) | Biên dạng răng + chiều dài chưa ghi — cần xuất từ CAD. |
| C11-2 | Cổ tay hạ 25 mm | Kích thước đầy đủ (rộng/dày) chưa ghi — cần xuất từ CAD. |
| C03-3 | Cánh gạt con lăn ×8 | Bề dày/bề rộng từng gờ chưa ghi — cần xuất từ CAD (quét tối đa Ø44). |

Lưu ý: Z48/Z12, pinion S1 và cụm kẹp nay đã có file (xem §2) — nhưng Z12 và pinion S1
chưa có lỗ spline (chờ V-9), cụm kẹp còn rãnh V tạm; 3 mục trên vẫn hoàn toàn chưa có file.

## 3b. 4 mã từng ghi "có STL" nhưng KHÔNG có file trên đĩa (N-P1-15, Lệnh 04)

Độ phủ thật nay **38/57** (14 laser + 13 STL + 11 BOM) — **Lệnh 06 thêm C11-3** (hình học
trong file c11-1_l06, không có file riêng). Script `gen_stl_bot3.py` chỉ sinh 6 file đã có (c08-1, c08-2, c09-2, c04-6,
c06-3, c12-1) và **không có hàm sinh cho 4 mã dưới đây** — không sinh mù từ số chưa đo.
**Lệnh 05:** script đã thêm 2 hàm mới (`tube_c11_1_l05`, `gripper_c12_1_l05`, chạy
`python3 gen_stl_bot3.py l05`) và xuất lại c11-1/c12-1; 4 mã dưới đây vẫn không có
file riêng — nhưng C12-2/C12-3 nay đã có lý do mới theo Phương án D (xem bảng).

| Mã mảnh | Chi tiết | Vì sao chưa có file (Lệnh 05) |
|---|---|---|
| C04-5 | Cụm TCS3200 + gá (GY-31) | Chưa có kích thước gá riêng — file c04-6 chỉ là chụp che sáng (26×40×38, CHƯA ĐẠT); gá GY-31 chờ đo module thật V-10 (GY-31 31×31 mm). Không vẽ gá khi chưa biết mặt bắt/khe đọc. |
| C06-4 | Gá servo S4 (gá chữ U giữ SG90) | Chờ đo SG90 thật V-9 — file c06-3 chỉ là khối bao tham chiếu 44×24×16 (KHÔNG IN), không phải gá. Không vẽ gá khi chưa có kích thước servo thật. |
| C12-2 | Rãnh V kép (Ø40/Ø10) trên ngón kẹp | **Lệnh 05 — KHÔNG CÒN là file riêng:** rãnh V nay nằm trong V-block/hàm động của file c12-1 mới (2 má cao su nghiêng ±45°/hàm; má bóng 2×14×14 mm, má cờ 2×5×14 mm; mặt trong cách tâm bóng 19,5 mm / cách trục cờ 4,5 mm — chồng lấn đàn hồi 0,5 mm, **CHƯA ĐO — V-C4**). Má cao su cắt từ tấm cao su, không in 3D nên không có file STL riêng; chốt độ sâu/chồng lấn sau thử gắp V-C4 10/10. **Yoke cũ (C12-3) đã bỏ theo Phương án D** nên không còn "rãnh trên yoke" để vẽ riêng. |
| C12-3 | Yoke kẹp đồng bộ (rộng phủ bì 41,7 mm) | **Lệnh 05 — ĐÃ BỎ theo Phương án D:** yoke cũ (hộp 42×12×36 + bánh răng đồng bộ) không còn tồn tại; chức năng của nó nay do V-block cố định + giá pin + giá S3 trong file c12-1 mới đảm nhiệm. Không xuất file riêng cho chi tiết đã bỏ. Trong `SUB_PARTS_56`, C12-3 nay là "Chiều rộng toàn cụm kẹp" (rộng phủ bì 49 mm, CHỐT) — không phải yoke nữa. |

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
   thử gắp bóng Ø40 ở trạm 10/10 với ngón Phương án D (Lf=23 mm, V-C4) trước khi tin kẹp mới.
