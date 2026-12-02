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

## 1. Bảng danh mục — 11 mục trong `PETG_STL_LIST`

| # | Mã STL | Mã mảnh | Chi tiết | SL | Kích thước | Infill | Hướng in / Support | Khổ máy tối thiểu | Trạng thái | File STL |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | stl_c03_1 | C03-1/3 | Lõi con lăn Ø34×196 & rãnh định vị cao su | 1 | Ø34 × 196 mm | 30% | Đứng dọc trục Z (brim 6 mm) / Không cần | 200×200×210 mm | CHỐT | [c03-1_loi-con-lan.stl](c03-1_loi-con-lan.stl) |
| 2 | stl_c03_5 | C03-5 | Gối trục con lăn X=20/220 (lắp bạc đạn 606ZZ) | 2 | 10 × 28 × 28 mm | 45% | Nằm phẳng theo lỗ trục / Không cần | 150×150 mm | CHỐT | [c03-5_goi-truc-con-lan.stl](c03-5_goi-truc-con-lan.stl) |
| 3 | stl_c04_6 | C04-5/6 | Gá & chụp che sáng TCS3200 đọc ngang 15 mm | 1 | 26 × 40 × 38 mm | 30% | Miệng chụp hướng lên / Không cần | 150×150 mm | **CHƯA ĐO (V-10)** | chưa có |
| 4 | stl_c05_5 | C05-5 | Puli dẫn động băng tải Ø20×40 (lỗ trục Ø4) | 4 | Ø20 × 40 mm | 40% | Đứng dọc trục / Không cần | 150×150 mm | CHỐT | [c05-5_puli-20.stl](c05-5_puli-20.stl) |
| 5 | stl_c06_3 | C06-3/4 | Ngón chặn S4 & gá servo SG90 trạm chờ | 1 | 44 × 24 × 16 mm | 35% | Nằm phẳng / Không cần | 150×150 mm | **CHƯA ĐO (V-9)** | chưa có |
| 6 | stl_c08_1 | C08-1 | Bánh răng bị động S2 Z48 (mô-đun 1,25, tỉ số 4:1) | 1 | Ø62,5 × 8 mm | 60% | Nằm phẳng mặt răng (4 wall) / Không cần | 150×150 mm | CHỐT | chưa có — cần xuất từ CAD |
| 7 | stl_c08_2 | C08-2 | Pinion chủ động S2 Z12 (mô-đun 1,25) | 1 | Ø17,5 × 8 mm | 80% | Nằm phẳng (4 wall) / Không cần | 150×150 mm | CHỐT | chưa có — cần xuất từ CAD |
| 8 | stl_c09_1 | C09-1/2 | Ống hộp tay Đoạn 1 (44×38, dài 180) + Pinion S1 r=14 | 1 | 180 × 44 × 38 mm | 35% | Nằm ngang dọc thớ chống uốn (3 wall) / Hỗ trợ nhẹ khe rãnh trên | 200×200 mm (máy 180×180 không vừa!) | CHỐT | [c09-1_ong-doan-1.stl](c09-1_ong-doan-1.stl) |
| 9 | stl_c10_1 | C10-1/2 | Ống hộp tay Đoạn 2 (38×32, dài 180) + Thanh răng | 1 | 180 × 38 × 32 mm | 35% | Nằm ngang dọc thớ (3 wall) / Không cần | 200×200 mm | CHỐT | [c10-1_ong-doan-2.stl](c10-1_ong-doan-2.stl) |
| 10 | stl_c11_1 | C11-1/2 | Ống hộp tay Đoạn 3 PETG (32×26, dài 180) + Cổ hạ 25 | 1 | 186 × 32 × 42 mm | 35% | Nằm ngang dọc thớ (3 wall) / Hỗ trợ dưới cổ hạ 25 mm | 200×200 mm | CHỐT | [c11-1_ong-doan-3.stl](c11-1_ong-doan-3.stl) |
| 11 | stl_c12_1 | C12-1..3 | Cụm kẹp 2 ngón rãnh V kép S3 (ngón 28 mm, rộng 40 mm) | 1 | 42 × 40 × 44 mm | 45% | Nằm phẳng mặt bánh răng / Không cần | 150×150 mm | CHỐT | chưa có — cần xuất từ CAD |

**Kết quả: 6/11 mục đã có file STL thật. 5 mục chưa có — xem §2.**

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

## 3. Chi tiết chưa có file STL — cần xuất từ CAD

| Mã mảnh | Chi tiết | Lý do chưa có STL |
|---|---|---|
| C08-1 | Bánh răng bị động S2 Z48, m=1,25, pitch R=30,0 mm, dày 8 mm | Biên dạng răng involute (góc áp lực, chiều cao răng) chưa ghi trong nguồn chuẩn — không tự vẽ răng bịa. Xuất từ CAD theo đúng Z48/m=1,25; đo độ rơ ăn khớp ≤0,3 mm trên mẫu in thật. |
| C08-2 | Pinion S2 Z12, m=1,25, pitch R=7,5 mm, dày 8 mm | Như trên. Tâm cách Z48 đúng 37,5 mm. |
| C09-2 | Pinion S1 r=14 mm (m=1,25, Z22) | Bánh răng — cần xuất từ CAD; hành trình đủ 275 mm (L 185→460). |
| C10-2 | Thanh răng Đoạn 2 (rộng 7 mm) | Biên dạng răng + chiều dài chưa ghi — cần xuất từ CAD. |
| C11-2 | Cổ tay hạ 25 mm | Kích thước đầy đủ (rộng/dày) chưa ghi — cần xuất từ CAD. |
| C12-1..3 | Cụm kẹp 2 ngón rãnh V kép S3 (ngón 28 mm, rộng 40 mm) | Hình dạng phức tạp (rãnh V kép Ø40/Ø10 + cặp bánh răng đồng bộ) — cần xuất từ CAD. Độ sâu rãnh V CHƯA ĐO (chốt sau thử V-C4). |
| C03-3 | Cánh gạt con lăn ×8 | Bề dày/bề rộng từng gờ chưa ghi — cần xuất từ CAD (quét tối đa Ø44). |

## 4. Chi tiết PETG chưa đo — không in trước khi đo

| Mã mảnh | Chi tiết | Chặn bởi |
|---|---|---|
| C04-5/6 | Gá & chụp che sáng TCS3200 (26×40×38 mm) | V-10 — đo kích thước module GY-31 thật. In PETG đen mờ. |
| C06-3/4 | Ngón chặn S4 & gá servo SG90 trạm chờ (44×24×16 mm) | V-9 — đo kích thước SG90 thật + kiểm 180°/360°. |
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
