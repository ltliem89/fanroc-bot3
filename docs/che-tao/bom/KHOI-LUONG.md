# BẢNG KHỐI LƯỢNG ĐỐI CHIẾU — BOT 3 (MẪU C) — P1-07 / P2-13

- **Nguồn số duy nhất:** `MODEL_C_MODULES[].massG` + `massNote` trong
  `src/data/thingbotSpecs.ts` (head `2e1501b`, đã cập nhật Lệnh 01/02).
- **Ngày đối chiếu:** 02/12/2026 (Lệnh 03, agent hồ sơ).
- **Trạng thái: CHƯA CÂN THẬT — toàn bộ số dưới đây là khai/dự toán, chưa phải số cân.**
  Bắt buộc cân thật V-C8 (tay + kẹp) và M-m (toàn robot) trước khi tin.

## 1. Bảng khối lượng 14 module (cộng lại = 2.384 g)

| Module | Mã mảnh | massG (g) | Nguồn từng số (nguyên văn `massNote` trong code) | Loại nguồn |
|---|---|---|---|---|
| Khung gầm | C01 | 505 | Tính từ thể tích Formex 10 mm (ρ=0,55 g/cm³) + 24 ốc M3 | Thể tích × ρ |
| Cụm lái M1/M2 | C02 | 198 | 2× TT (64 g) + 2× bánh Ø65 (72 g) + gá PETG & trục bi (62 g) — chờ cân thật V-3 | Cộng linh kiện (chưa cân) |
| Con lăn hút M3 | C03 | 152 | Lõi PETG + cao su 5 mm (74 g) + trục Ø6 (46 g) + TT M3 (32 g) | Cộng linh kiện |
| Dốc + TCS3200 | C04 | 146 | Tấm dốc + tường + cánh phễu Formex (114 g) + GY-31 & chụp PETG (32 g) | Cộng linh kiện |
| Băng Racetrack M4 | C05 | 288 | Vách/sàn/nắp Mica & Formex (186 g) + 4 puli + đai + TT M4 (102 g) | Cộng linh kiện |
| Trạm chờ S4 | C06 | 64 | Đế/vách Formex (38 g) + cổng trượt PETG (12 g — **Lệnh 06:** tấm notch + 2 trụ ray + 2 chân bắt sàn + cam Ø45, thể tích đặc 16,84 cm³ ≈ khối bao cũ 16,90 cm³ nên ước 12 g giữ nguyên) + SG90 (14 g) | Cộng linh kiện |
| Tháp trụ sau | C07 | 176 | Tính từ thể tích Formex 10 mm (ρ=0,55 g/cm³) + 2 bạc đạn 606ZZ | Thể tích × ρ |
| Khớp nghiêng S2 | C08 | 138 | MG996R (55 g) + Z48/Z12 PETG (44 g) + trục Ø6 & vỏ hộp (39 g) — chờ cân V-9 | Cộng linh kiện (chưa cân) |
| Tay Đoạn 1 + S1 | C09 | 204 | Ống PETG (105 g) + MG996R S1 (55 g) + pinion r=14 & puli cáp 2:1 (44 g) | Cộng linh kiện |
| Tay Đoạn 2 | C10 | 112 | Tính từ thể tích ống hộp PETG 38×32/2,5 (92 g) + thanh răng & 2 puli (20 g) | Thể tích × ρ |
| Tay Đoạn 3 | C11 | 86 | Tính từ thể tích ống hộp PETG 32×26/2,2 (72 g) + cổ tay hạ 25 mm (14 g) — **Lệnh 06:** +tấm đệm C11-3 (thể tích đặc 8,28 cm³) CHƯA cộng vào 72 g, chờ cân thật V-C8 | Thể tích × ρ |
| Kẹp S3 | C12 | 54 | SG90 (14 g) + hàm động cong + V-block PETG (40 g) — **Lệnh 05: bánh răng đồng bộ + yoke cũ đã bỏ theo Phương án D**; **Lệnh 06:** S3 +15X, thể tích đặc 10,14→11,52 cm³ (+1,38) CHƯA cộng vào 40 g; khối lượng 54 g vẫn là **ước tính chưa cân thật V-C8** (chưa cân lại sau thiết kế mới) | Cộng linh kiện (chưa cân) |
| Cờ thi đấu | C13 | 65 | 50–80 g theo §C.6 (dùng 65 g trung bình; kiểm mô-men S2 ở cả mức 80 g) | Ước tính (khoảng 50–80 g) |
| Mạch + Pin 2S | C14 | 196 | 2 cell 18650 + khay (108 g) + ThingBot ước tính (52 g) + khay Mica & trụ (36 g) | Ước tính (mạch 52 g) |
| **Tổng 14 module** | | **2.384** | `TOTAL_ROBOT_MASS_G` trong code = tổng 14 số trên (tính lại khớp) | |

## 2. Tay + kẹp (C09–C12) — ngân sách V-C8

| Hạng mục | Khối lượng |
|---|---|
| C09 Đoạn 1 + S1 | 204 g |
| C10 Đoạn 2 | 112 g |
| C11 Đoạn 3 | 86 g |
| C12 Kẹp S3 | 54 g |
| **Tay + kẹp (khai)** | **456 g** |
| Ngân sách V-C8 | ≤700 g (khuyến nghị ≤600 g) |
| Dư ngân sách | 244 g |

**Lưu ý mô-men S2:** `computeLiveR01` tính mô-men theo ngân sách worst-case 0,70 kg
(`mBudgetKg = max(456 g, 700 g)`), KHÔNG theo 456 g khai — nên bảng mô-men trong
[r01/R01-moi-tu-the.md](../r01/R01-moi-tu-the.md) đã tính theo trường hợp xấu nhất.
Cân thật V-C8 xong phải tính lại với khối lượng thật; nếu tay + kẹp thật ≤600 g thì
mô-men mang cờ 80 g giảm từ 4,30 xuống 3,81 kg·cm (tính lại theo công thức
`computeLiveR01` với mBudget=0,60 kg — vẫn trên 3,76 nếu stall = 9,4 —
xem quy tắc quyết theo công thức ở §5).

## 3. Lệch 17 g với vòng 1 — CHƯA GIẢI THÍCH ĐƯỢC (P2-13)

- Vòng 1 (01/12/2026) ghi tổng khối lượng **2.367 g**; code hiện tại cộng lại **2.384 g** —
  **lệch +17 g, chưa rõ nguyên nhân**.
- Đã tìm chuỗi "2367" trong toàn bộ `~/workspace/fanroc-bot3/` và
  `~/workspace/research_notes/fanroc-robot-design/` — **không có bảng khối lượng vòng 1
  nào trong nguồn chuẩn để đối chiếu từng module**, nên không xác định được module nào
  đổi số (nghi ngờ: C05/C08/C13 đã sửa sau vòng 1, hoặc vòng 1 cộng thiếu một linh kiện).
- **Không tự suy ra nguyên nhân.** Cách giải quyết:
  1. Chạy `scripts/audit_cad.ts` — script này tính `massG` từ thể tích × khối lượng
     riêng (Formex 0,55 / Mica 1,19 / PETG 1,27×infill) và đối chiếu từng module;
     tới nay script **chưa được chạy** (builder + kiểm chứng đều chưa chạy được).
  2. Cân thật từng cụm khi lắp (V-C8 tay + kẹp, M-m toàn robot) — số cân là chuẩn cuối.
- Ghi chú trong code (dòng 532–533) nói `massG` "được đồng bộ trực tiếp từ kiểm đo
  hình học 3D (cadAudit.ts)" — **khẳng định này chưa được kiểm chứng bằng thực thi**
  (VERIFICATION_BOT3 §6.2 P2-13: `massG` chỉ là số khai tay). Coi mọi số ở §1 là
  **khai tay** cho tới khi audit chạy xong hoặc cân thật.

## 4. Vị trí pin/mạch — MÂU THUẪN NHỎ ẢNH HƯỞNG CoG (G-P2-06)

| Nguồn | Tọa độ pin 2S |
|---|---|
| `SUB_PARTS_56` C14-2 + `ASSEMBLY_STAGES` bước 10 | (X=52, Y=194, Z=68) |
| `MODEL_C_MODULES` c14 `.joint.tolerance` | (X=44, Y=206, Z=68) |

- Hai tọa độ lệch nhau (ΔX=8, ΔY=12 mm) — chưa rõ số nào đúng; **không tự chọn**.
  Cần Studio/đội ý tưởng chốt một tọa độ duy nhất trước khi tính CoG Z.
- CoG Z trong code (`computeLiveR01.cogZMm = 118 mm`) chỉ là **ước tính** từ bố trí pin
  thấp (Z=68) — **bắt buộc kiểm thật V-C9 (CoG Z ≤170 mm)** sau khi lắp pin/mạch.
  Không dùng 118 mm làm số chốt.

## 5. Điều kiện S2 4:1 hay 5:1 (G-P1-01 — ghi rõ, không tự chốt)

- S2 giữ **4:1** (Z48/Z12, m=1,25) theo Lệnh 01/02 và code hiện tại.
- **Quy tắc quyết Lệnh 05 (thay điều kiện cũ "stall <9,4 thì lên 5:1"):** giữ 4:1 khi và
  chỉ khi `0,4·stall ≥ 4,90·m_tay + 0,87` (stall tính bằng kg·cm, m_tay tính bằng kg).
  Với tay 456 g khai: stall ≥ **7,76 kg·cm** thì giữ 4:1.
- **Đính chính:** nghiên cứu Lệnh 05 ghi 8,05 là **SAI SỐ HỌC** (8,05 tương ứng tay
  ~480 g, không phải 456 g) — lấy **công thức làm chuẩn**, không lấy 8,05.
- **Lưu ý:** với ngân sách worst-case 0,70 kg (mBudgetKg trong `computeLiveR01`), công
  thức đòi stall ≥ **10,75 kg·cm** — nên cân thật V-C8 mới quyết được dứt khoát; tay thật
  càng nhẹ, mô-men càng thấp.
- Đo stall thật MG996R tại V-9 + cân tay thật V-C8, rồi áp công thức trên mới quyết 4:1
  hay 5:1.
