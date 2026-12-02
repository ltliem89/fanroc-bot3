# ĐỐI CHIẾU LỖ BẮT M3 HAI MẶT — BOT 3 (MẪU C) — P0-11

- **Nguồn số duy nhất:** `LASER_SHEETS` (tọa độ lỗ từng tấm) + `ASSEMBLY_STAGES` +
  `MODEL_C_MODULES[].joint.fasteners` (ốc từng bước lắp) trong `src/data/thingbotSpecs.ts`.
- **Ngày đối chiếu:** 02/12/2026 (Lệnh 03, agent hồ sơ).
- **Kết quả: CHƯA ĐẠT — đối chiếu được một phần.** Lý do: `LASER_SHEETS` chỉ ghi lỗ theo
  tọa độ riêng của từng tấm; ánh xạ tọa độ tấm → tọa độ robot và lỗ trên mặt đối diện
  (tường/dầm/má ghép cùng, chi tiết PETG) KHÔNG có trong nguồn chuẩn — chỉ đối chiếu
  được từ mô hình 3D (DXF rời) hoặc khi lắp thử. Không tự bịa tọa độ lỗ đối diện.

## 1. Lỗ M3 trên 7 tấm laser (theo `LASER_SHEETS` — đã có SVG + DXF)

| Tấm | Lỗ M3 Ø3,2 (tâm, tọa độ tấm) | Lỗ khác | Tổng lỗ M3 |
|---|---|---|---|
| sheet_c01_1 (C01-1) | (15,15), (225,15), (15,110), (225,110), (15,205), (225,205) | 4 ô puli 44×24 | 6 |
| sheet_c01_4 (C01-4) | (50,27), (128,27), (210,27), (248,27) | 1 lỗ Ø6,4 (15,22) | 4 |
| sheet_c01_3 (C01-3/C01-2) | (12,11), (208,11), (25,52), (195,52) | — | 4 |
| sheet_c04_1 (C04-1..3) | (12,20), (98,20), (12,115), (98,115) | — | 4 |
| sheet_c05_u (C05-2..4/6) | (10,12), (186,12), (10,155), (186,155) | 1 ô TCS 28×28 (28,54) | 4 |
| sheet_c07_1 (C07-1/3) | (10,14), (32,14), (95,25), (95,140) | 1 lỗ Ø16 (20,154) | 4 |
| sheet_c14_1 (C14-1) | — (4 rãnh trượt, không phải lỗ tròn) | 4 rãnh 30×3,4 (14,22), (62,22), (14,88), (62,88) | 0 (+4 rãnh) |
| **Tổng** | | | **26 lỗ M3 + 4 rãnh** |

## 2. Ốc M3 theo 10 bước lắp (theo `ASSEMBLY_STAGES` + `MODEL_C_MODULES`)

| Bước | Ốc ghi trong bước | Lỗ đã có trên bản vẽ | Chênh lệch | Trạng thái |
|---|---|---|---|---|
| 1 (C01) | 20× M3×16 + 20 ecu cài | 14 lỗ (6 C01-1 + 4 C01-4 + 4 C01-3) | **thiếu 6 lỗ** | CHƯA KHỚP — 6 ốc chưa có lỗ đối chiếu; mâu thuẫn đã biết (README §6 #3) |
| 2 (C02/C03) | 4× M3×30 (gá TT) + 4× M3×12 (gối C03-5) | 0 | gá TT chờ V-3 (rãnh điều chỉnh, chưa khoan); lỗ bắt gối C03-5 chưa có trên STL/bản vẽ | CHỜ ĐO V-3 |
| 3 (C04/C05) | 16× M3×12/16 + 4× M2,5 (GY-31) + 4× trục Ø4 (puli) | 8 lỗ (4 C04-1 + 4 C05_u) | **thiếu 8 lỗ M3**; 4 trục Ø4 puli chưa có lỗ bắt ghi trong `LASER_SHEETS`; 4× M2,5 gắn GY-31 nằm trên gá PETG (chờ V-10) | CHƯA KHỚP |
| 4 (C06/C07) | 16× M3×12/20 + 2× M2 (SG90 S4) | 4 lỗ (C07-1) | **thiếu 12 lỗ**; tấm C06-1/2 chưa có trong `LASER_SHEETS`; lỗ Ø16 trên C07-1 mâu thuẫn Ø ngoài 606ZZ = 22 mm (xem README laser §4) | CHƯA KHỚP |
| 5 (C08) | 4× M3×16 + 1× chốt ngang M3 | 0 | Hộp số + gá S2 là chi tiết PETG — lỗ bắt chỉ có khi có STL hộp số/gá (chờ V-9 + xuất CAD). **Riêng lỗ trục pinion Ø10 đã đồng bộ — xem §5.** | CHỜ V-9 |
| 6 (C09) | 6× M3×12 | 0 | Ống PETG Đoạn 1 — lỗ bắt chưa có trên STL ống (chỉ có ống trơn) | CHỜ STL |
| 7 (C10) | 2× chốt cữ M3 | 0 | Ống PETG Đoạn 2 — như trên | CHỜ STL |
| 8 (C11) | 4× M3×10 (mặt bích cổ tay) | 0 | Cổ tay hạ 25 mm chưa có STL | CHỜ STL |
| 9 (C12) | 2× M3×14 (trục ngón) + 2× M2 (servo S3) | 0 | STL cụm kẹp `c12-1_cum-kep.stl` chưa có lỗ trục ngón — bổ sung sau khi chốt độ sâu rãnh V (V-C4) | CHỜ V-C4 |
| 10 (C14/C13) | 4× trụ đồng M3×10 (khay mạch) | 4 rãnh trượt 30×3,4 trên sheet_c14_1 | **KHỚP** — trụ đồng trượt trong rãnh, không cần lỗ tròn cố định | KHỚP ✓ |
| **Tổng** | **83 ốc M3** (20+8+16+16+5+6+2+4+2+4) | **26 lỗ + 4 rãnh** | **53 ốc chưa có lỗ đối chiếu** (83 − 26 lỗ − 4 rãnh đã khớp) | |

## 3. Kết luận đối chiếu

1. **Chỉ 2 vị trí khớp hoàn toàn:** khay mạch C14-1 (4 trụ đồng ↔ 4 rãnh trượt) và
   lỗ Ø6,4 trên má C01-4 ↔ trục thép Ø6×224 (C03-4) — hai lỗ này khớp nhau theo
   `SUB_PARTS` (trục đi xuyên lỗ thật).
2. **53/83 ốc M3 chưa có lỗ đối chiếu** — phần lớn nằm trên chi tiết PETG (ống tay,
   kẹp, gá servo, hộp số) chưa có bản vẽ lỗ, hoặc trên tấm gộp mà `LASER_SHEETS`
   chưa ghi đủ lỗ (bước 1 thiếu 6, bước 3 thiếu 8, bước 4 thiếu 12).
3. **Đối chiếu hai mặt thật sự chưa làm được:** tọa độ lỗ trên tấm này so với lỗ trên
   tấm đối diện (ví dụ 6 lỗ sàn C01-1 so với lỗ trên tường/dầm/má) cần ánh xạ tọa độ
   tấm → tọa độ robot từ mô hình 3D — nguồn chuẩn không có. Phải làm sau khi có DXF
   rời từ mô hình 3D (CG-3) và khi lắp thử.
4. **Cấm cắt loạt** cho tới khi đối chiếu xong: riêng tấm C14-1 còn bị chặn thêm bởi
   V-1 (chưa đo mạch thật), tấm C05_u bị chặn bởi V-C3 (thử cua U 20 bóng).

## 4. Việc cần làm tiếp (P0-11)

1. Studio/đội ý tưởng xuất DXF rời từng chi tiết trong các tấm gộp (C01-3, C04-1,
   C07-1, C05_u) kèm tọa độ lỗ theo hệ robot — đối chiếu lại bảng này.
2. Bổ sung lỗ bắt vào STL các chi tiết PETG (ống tay, kẹp, gá servo, hộp số) khi
   xuất từ CAD — cập nhật §2 bảng này.
3. Xác minh 6 lỗ thiếu ở bước 1 và 8 lỗ thiếu ở bước 3, 12 lỗ thiếu ở bước 4 với
   Studio trước khi cắt (có thể một phần ốc bắt vào mộng tab-and-slot, không cần
   lỗ khoan — phải xác nhận, không tự suy ra).
4. Lắp thử khung C01 và đo lại: 20 ốc bước 1 phải có đủ 20 lỗ thật trước khi siết.

## 5. Lỗ trục pinion Z12 / spline S2 — đồng bộ cuối Lệnh 03 (N-P0-02)

Nguồn: `BUILD_NOTES_BOT3.md` §10.2 + `geometryBuilders.ts` (trụ phải C07-1, servo S2,
trục nối, pinion Z12 — code đã build pass).

| Hạng mục | Tọa độ hệ robot | Ghi chú |
|---|---|---|
| Lỗ trục pinion Ø10 trên trụ phải C07-1 | **Y=241, Z=172,98** | Có trong mô hình 3D (`rightTower`, lỗ tròn r=5,0) — **CHƯA có trên tấm laser
  sheet_c07_1** (tấm chỉ có lỗ Ø16 ổ bi + 4 lỗ M3). **Bổ sung lỗ Ø10 tại đúng tọa độ
  này vào DXF/SVG tấm C07-1 trước khi cắt** — tọa độ tấm suy từ tọa độ robot (trụ phải
  X 199–209, Y 210–256, Z 124,5–246), không tự đoán tọa độ tấm. |
| Pinion Z12 C08-2 (tâm) | X=214,5; **Y=241, Z=172,98** | Trục pinion trùng trục spline — đồng trục ✓ |
| Spline servo S2 (tâm) | X=184,5; **Y=241, Z=172,98** | X=184,5 theo code (servo X=161,5 + offset spline +23); số 197 trong bản tóm
  tắt giao việc là số cũ ở bước sửa 1 (servo X còn 174) — không dùng 197. |
| Trục nối servo→pinion | Ø6 × 31 mm, tâm X=203 | Xuyên gọn lỗ Ø10 trụ phải; nối spline (kết thúc X=187,5) tới lỗ pinion (X=210,5) |
| Lỗ ổ bi Ø16 trên trụ phải/trái | Y=235, Z=210 | Lỗ ổ bi 606ZZ (dạng vành ngoài Ø15,2, lỗ Ø6,2) — khác lỗ trục pinion Ø10, không nhầm |

**Kiểm đồng trục khi lắp:** cả 3 tâm (spline, pinion, lỗ trục Ø10) đều phải đọc
**Y=241, Z=172,98 ±0,5 mm** theo hệ robot (xem lap-trinh-tu-lap.md bước 5).
**Z12 STL vẫn chưa có lỗ spline** — chờ đo spline MG996R thật (V-9); khoét lỗ chỉ sau
khi có số đo thật, không khoét lỗ tròn trơn để lắp ngay (sẽ trượt).
