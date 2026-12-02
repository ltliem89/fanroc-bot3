# BẢN VẼ CẮT LASER — BOT 3 (MẪU C)

- **Nguồn số duy nhất:** `LASER_SHEETS` trong `src/data/thingbotSpecs.ts` (đã cập nhật Lệnh 01/02, head `2e1501b`).
- **Quy ước:** 1 đơn vị SVG = 1 mm; gốc tọa độ dưới-trái của từng tấm, X sang phải, Y lên trên.
  Lỗ tròn ghi tâm (x, y) + Ø; ô khoét chữ nhật ghi tâm (x, y) + rộng × cao.
- **Dung sai cắt:** ±0,5 mm cho mọi tấm (theo `LASER_SHEETS`).
- **Kerf laser: CHƯA ĐO trên máy thật** — cắt mẫu thử 20×20 mm trên máy thật rồi ghi số đo
  trước khi cắt loạt (P2-08). Mọi kích thước trong SVG này là kích thước danh nghĩa, chưa bù kerf.
- **CẤM cắt trước khi đo xong 4 gate P0** (V-29, V-1, V-C1, V-2/V-C2) — Lệnh 02 §1, U3-B3-P0-10.

## 1. Danh sách 7 tấm trong `LASER_SHEETS`

| # | Tấm | Mã mảnh | Vật liệu | Khổ tấm (mm) | SL | Trạng thái | File SVG |
|---|---|---|---|---|---|---|---|
| 1 | sheet_c01_1 — Sàn bụng chính (4 ô khoét puli) | C01-1 | Formex 10 mm | 240×222 | 1 | CHỐT | [sheet_c01_1_san-bung.svg](sheet_c01_1_san-bung.svg) |
| 2 | sheet_c01_4 — Hai má hông trước + lỗ ổ trục Ø6,4 | C01-4 | Formex 10 mm | 260×62 | 2 | CHỐT | [sheet_c01_4_ma-truoc.svg](sheet_c01_4_ma-truoc.svg) |
| 3 | sheet_c01_3 — Dầm vát trước & cánh tường sau C01-2 | C01-3 + C01-2 | Formex 10 mm | 220×66 | 1 | CHỐT | [sheet_c01_3_dam-vat-tuong-sau.svg](sheet_c01_3_dam-vat-tuong-sau.svg) |
| 4 | sheet_c04_1 — Tấm dốc 30°, 2 tường dốc & 2 cánh phễu | C04-1..3 | Formex 10 mm | 110×140 | 1 | CHỐT | [sheet_c04_1_doc-phieu.svg](sheet_c04_1_doc-phieu.svg) |
| 5 | sheet_c05_u — Vách rãnh Làn 1/2, Nắp Mica & Sàn cua U | C05-2..4/6 | Mica 5 mm | 196×170 | 1 | **CHỜ QUYẾT** | **chưa vẽ** |
| 6 | sheet_c07_1 — Hai trụ tháp sau & thanh giằng chéo | C07-1/3 | Formex 10 mm | 140×192 | 2 | CHỐT | [sheet_c07_1_tru-thap.svg](sheet_c07_1_tru-thap.svg) |
| 7 | sheet_c14_1 — Khay mạch ThingBot, 4 rãnh trượt 30 mm | C14-1 | Mica 5 mm | 76×110 | 1 | **CHƯA ĐO (V-1)** | **chưa vẽ** |

**Kết quả: 5/7 tấm đã có SVG. 2 tấm chưa vẽ — xem §2.**

## 2. Tấm chưa vẽ + lý do

| Tấm | Lý do chưa vẽ | Cần gì để vẽ |
|---|---|---|
| sheet_c05_u (C05-2..4/6) | **CHỜ ÔNG CHỦ QUYẾT** bán kính cua U (R=25 hay R≈40) và tâm cua (Y=210 hay Y≈230). Sàn/vách cua U trong tấm này dùng đề xuất R=25, Y=210 — chưa chốt, không được cắt theo số đề xuất. | Ông chủ quyết R + tâm cua → sửa `SPEC_C` → vẽ lại tấm (kể cả vách rãnh + nắp mica đã chốt trong cùng tấm). |
| sheet_c14_1 (C14-1) | **CHƯA ĐO (V-1)** — kích thước mạch ThingBot thật chưa đo; khay giữ dạng rãnh trượt 30 mm (±15 mm), KHÔNG khoan lỗ cố định. Tọa độ 4 rãnh trong `LASER_SHEETS` (Slot-FL/FR/RL/RR, 30×3,4 mm tại X 14/62, Y 22/88) là vị trí rãnh trên khay, nhưng khổ khay 76×110 và vị trí rãnh so với mạch thật phải đo V-1 xong mới chốt cắt. | Đo V-1 (L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng trên mạch thật) → vẽ tấm. |

## 3. Mảnh phẳng CHƯA CÓ tấm trong `LASER_SHEETS` (thiếu bản vẽ)

| Mã mảnh | Chi tiết | Vật liệu | Ghi chú |
|---|---|---|---|
| C01-5 | Mép vát bụng trước 30° (lưỡi ủi) | Formex 10 mm | Vát 30° tại mép bụng Y=39–54, Z=46–56. Không có tấm riêng trong `LASER_SHEETS` — vát này gia công trên cạnh của tấm C01-1 (hoặc tấm riêng), cần Studio xác nhận cách cắt/vát trước khi cắt. |
| C06-1 | Đế trạm chờ (có lỗ puli) | Formex 10 mm | Tâm trạm (170, 60), bóng tâm Z=80, khoét lỗ puli theo C05-5. Không có tấm trong `LASER_SHEETS`. |
| C06-2 | Vách trạm chờ (2 tấm đứng) | Formex 5 mm / Mica 5 mm | Rãnh 44 mm tại (170, 60), miệng thoáng cho kẹp 40 mm. Không có tấm trong `LASER_SHEETS`. |

## 4. Chi tiết từng tấm đã vẽ

### sheet_c01_1 — Sàn bụng chính (C01-1) — 240×222 mm, Formex 10 mm
- 6 lỗ M3 Ø3,2: (15, 15), (225, 15), (15, 110), (225, 110), (15, 205), (225, 205).
- 4 ô khoét puli 44×24 (tâm): L1F (120, 104), L1R (120, 180), L2R (170, 180), L2F (170, 38)
  — cho 4 puli Ø20 (C05-5) tại (120,132)/(120,208)/(170,208)/(170,66) theo SUB_PARTS; ô khoét vẽ
  theo tâm (x, y) trong `LASER_SHEETS`.
- Mặt dưới sàn đặt Z=46 mm; cạnh trước vát 30° nối C01-5.
- ⚠️ **Mâu thuẫn cần xác minh:** chiều dài sàn — `LASER_SHEETS` + `SUB_PARTS` ghi 222 mm,
  bảng §3 Lệnh 02 ghi 240×260. Chưa thống nhất; 222 mm có thể = Y 38–260 (sau vùng con lăn).
  Xác nhận với Studio trước khi cắt, không tự sửa.
- ⚠️ Số lỗ M3 trên tấm này (6) ít hơn số ốc M3×16 ghi ở bước lắp 1 (20) — các lỗ còn lại nằm
  trên tường/dầm/má ghép cùng; phải đối chiếu lỗ bắt 2 mặt khớp nhau trước khi cắt (P0-11).

### sheet_c01_4 — Hai má hông trước + lỗ ổ trục (C01-4) — 260×62 mm, Formex 10 mm, ×2
- 1 lỗ ổ trục Ø6,4 tại (15, 22) — lắp trục thép con lăn Ø6×224 (trục Y=15, Z=46; hở 0,2 mm/bên).
- 4 lỗ M3 Ø3,2: (50, 27), (128, 27), (210, 27), (248, 27).
- ⚠️ Khung tấm 260×62 trong `LASER_SHEETS` không khớp trực tiếp kích thước từng má
  (Y 0–36, Z 24–72 theo SUB_PARTS) — SVG vẽ đúng khung tấm + lỗ theo `LASER_SHEETS`;
  đường bao cắt từng má phải đối chiếu DXF từ mô hình 3D trước khi cắt.

### sheet_c01_3 — Dầm vát trước & cánh tường sau (C01-3 + C01-2) — 220×66 mm, Formex 10 mm
- 4 lỗ M3 Ø3,2: (12, 11), (208, 11), (25, 52), (195, 52).
- Dầm đặt Z=72–82, hở 4 mm trên đỉnh con lăn Ø44 (đỉnh Z=68).
- Tấm gộp dầm (220×22) + 2 cánh tường sau — đường cắt riêng từng chi tiết chưa có trong
  `LASER_SHEETS`, phải đối chiếu DXF từ mô hình 3D trước khi cắt. Tường sau ghép mộng,
  không xuyên trụ C07.

### sheet_c04_1 — Tấm dốc 30°, 2 tường dốc & 2 cánh phễu (C04-1..3) — 110×140 mm, Formex 10 mm
- 4 lỗ M3 Ø3,2: (12, 20), (98, 20), (12, 115), (98, 115).
- Đầu dốc ngang sàn Z=0 tại Y=40; phễu & tường lùi sau con lăn (Y≥40).
- Tấm gộp (nesting) 5 chi tiết: dốc (Y 40–132, Z 0→60, rộng rãnh 44) + 2 tường + 2 phễu —
  đường bao từng chi tiết chưa có trong `LASER_SHEETS`, phải đối chiếu DXF từ mô hình 3D.
- Khía chống lăn ngược C04-4 **chưa vẽ** (tham số tạm 1,5 mm, chốt sau thử V-C1).

### sheet_c07_1 — Hai trụ tháp sau & thanh giằng chéo (C07-1/3) — 140×192 mm, Formex 10 mm, ×2
- 1 lỗ Ø16 tại (20, 154) — ghi "lắp bạc đạn 606ZZ tại tâm (Y=235, Z=210)".
- 4 lỗ M3 Ø3,2: (10, 14), (32, 14), (95, 25), (95, 140).
- Toàn bộ trụ nằm trong Y≤256; khe giữa 2 trụ 58 mm (X 141–199).
- 🛑 **MÂU THUẪN CẦN XÁC MINH TRƯỚC KHI CẮT:** lỗ ghi Ø16 "lắp bạc đạn 606ZZ" nhưng bạc đạn
  606ZZ chuẩn có Ø ngoài 22 mm — lỗ Ø16 không lắp được ổ Ø22. Có thể Ø16 là lỗ trục, còn ổ bi
  lắp bằng gá khác. **KHÔNG tự sửa Ø16 thành Ø22** khi chưa xác minh với Studio/đội ý tưởng.

## 5. Ghi chú chung khi cắt

1. Mọi tấm đều dung sai ±0,5 mm; kerf chưa đo — đo kerf/khe lắp trên máy thật rồi ghi số đo
   vào bản vẽ trước khi cắt loạt (P2-08).
2. Đối chiếu lỗ bắt ốc M3 hai mặt khớp nhau trước khi giao bản vẽ (P0-11): không dùng bu-lông
   trang trí thay cho lỗ bắt thật.
3. Các tấm gộp (sheet_c01_3, sheet_c04_1, sheet_c07_1) chỉ có khung tấm + tọa độ lỗ trong
   `LASER_SHEETS` — đường bao cắt từng chi tiết phải lấy từ DXF của mô hình 3D; SVG ở đây
   KHÔNG thay thế DXF chi tiết.
4. Cấm cắt tấm sheet_c05_u và sheet_c14_1 cho tới khi đủ điều kiện ở §2.
