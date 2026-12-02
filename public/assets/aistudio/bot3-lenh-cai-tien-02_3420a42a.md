# LỆNH CẢI TIẾN 02 — BOT 3 (MẪU C) — TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH

- **Bot:** Bot 3 — app Studio "Untitled" (tên hiển thị chưa đặt; tên đúng trong `metadata.json`: "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt") — repo `ltliem89/fanroc-bot3` — tài khoản Studio: phuthienle722@gmail.com
- **Mẫu:** Mẫu C — Hút gầm + băng tải ngang + tay thò thụt 3 đoạn (`concepts_3_mau.md` §C + §7) — mẫu chính
- **Ngày lệnh:** 02/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026 và thẩm định môi trường ngày 02/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 18 P0 / 24 P1 / 17 P2** (báo cáo đầy đủ: `danh-gia-bot3-vong1.md`)
- **Thẩm định môi trường Bot 3 / Mẫu C (02/12/2026): CHƯA ĐẠT — 2 P0 không gian** (S-P0-01 R01 cắm cờ bỏ sót ngón kẹp; S-P0-02 cua U tự mâu thuẫn); trọng lực + ma sát **ĐẠT CÓ ĐIỀU KIỆN** (báo cáo đầy đủ: `tham-dinh-moi-truong-bot3-mau-c.md`)
- **Trọng tâm lệnh này:** TĂNG ĐỘ CHÍNH XÁC TỪNG MẢNH — mỗi mảnh ghép phải có HÌNH DẠNG và KÍCH THƯỚC đầy đủ, đảm bảo học sinh làm được ngoài đời thật. Lệnh 01 sửa lỗi vòng 1; Lệnh 02 chốt lại từng mảnh theo số đúng.
- **Kiểm tra tên bot trước khi làm:** app "Untitled" + metadata.json "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt" + repo `fanroc-bot3` + tài khoản `phuthienle722@gmail.com` đều chỉ về cùng một bot — Bot 3 / Mẫu C. Nếu thấy tên/mẫu trong lệnh này không khớp với app đang mở thì **DỪNG LẠI, báo ông chủ trước, không tự sửa**.

## CĂN CỨ (đọc trước khi làm)

| Tài liệu | Dùng để làm gì trong lệnh này |
|---|---|
| `concepts_3_mau.md` §C + §0 + §7 | Brief đóng băng — bảng số §C.3 là chuẩn duy nhất; §C.5 timeline; §C.6 rủi ro; §C.7 việc kiểm chứng |
| `danh-gia-bot3-vong1.md` | 18 P0 / 24 P1 / 17 P2 vòng 1 — nguồn của mọi "Giá trị cũ" trong bảng mảnh |
| `tham-dinh-moi-truong-bot3-mau-c.md` | 2 P0 không gian + 11 P1 + 15 P2 môi trường — nguồn số R01/ngón kẹp/cua U/mô-men/võng |
| `nghien-cuu-cai-tien-nen-tang.md` (R-C-01..05) | Nền tảng nghiên cứu cải tiến mẫu C |
| `gia-lap-kiem-dinh-simulator.md` (§4, §8.1) | Số liệu sân thật từ CAD TiFa: đáy rãnh 5/80/110, lỗ cờ 195–214 mm, sâu 30 mm |
| `hoi-dong-tham-dinh.md` | Điều lệ hội đồng — quy tắc tên bot, thang P0/P1/P2, khâu tương tác thực tế bắt buộc |
| `docs/lenh-cai-tien-01.md` | Lệnh 01 Bot 3 — lệnh này nối tiếp, KHÔNG sửa Lệnh 01 |

## PHƯƠNG PHÁP (bắt buộc — theo agent nghiên cứu cải tiến)

- Lệnh này được viết sau khi nghiên cứu trước theo `agent-nghien-cuu-cai-tien.md`: mỗi yêu cầu đều qua đủ 8 cổng kiểm "chế tạo thật được" **CG-1..CG-8** (xem §2). Mảnh nào chưa qua cổng nào thì bảng mảnh ghi rõ "chưa qua CG-x" và cách qua.
- **Ba KHÔNG cứng:** (1) KHÔNG vẽ chi tiết — phần vẽ là của Studio; lệnh chỉ nêu nguyên lý, số liệu, phép đo/thử và yêu cầu hồ sơ. (2) KHÔNG chấm verdict — phần chấm là của hội đồng; lệnh chỉ dùng verdict + phát hiện của hội đồng làm đầu vào. (3) KHÔNG bịa số đo — số nào chưa đo thật thì ghi rõ **"chưa đo — phải đo thật"** + cách đo + dụng cụ + tiêu chí đạt; không dùng số ước, số datasheet hay số từ mô hình làm số chốt để cắt vật liệu.
- **Một nguồn sự thật duy nhất:** mọi số trong bản vẽ phải khớp đúng 1 bộ số — mẫu C: bảng §C.3 là chuẩn; chỗ nào §C.3 mâu thuẫn nội bộ hoặc sai so với số đo sân thật thì lệnh này ghi rõ số đúng + nguồn, studio báo lại nếu phát hiện mâu thuẫn mới, không tự sửa bản vẽ theo số lẻ.

## 1. THỨ TỰ ÁP DỤNG — LỆNH 01 TRƯỚC, RỒI MỚI LỆNH 02

1. **Studio áp dụng Lệnh 01 TRƯỚC, rồi mới áp dụng Lệnh 02.** Nếu Lệnh 01 chưa áp dụng (preview vẫn kẹt, chưa push code, chưa sửa R01/S2/TCS3200/cua U/xuyên nhau) thì **làm Lệnh 01 trước**, xong mới làm Lệnh 02.
2. Lệnh 02 **không thay thế** Lệnh 01 và **không sửa** Lệnh 01, không sửa brief `concepts_3_mau.md`, không sửa điều lệ hội đồng. Chỗ nào Lệnh 02 ghi số khác Lệnh 01 (ví dụ bảng tầm với hiệu chỉnh theo đáy rãnh CAD) thì ghi rõ đó là số hiệu chỉnh + nguồn, và Lệnh 01 vẫn giữ nguyên hiệu lực cho các mục còn lại.
3. **CẤM cắt laser / in 3D trước khi đo xong 4 gate P0** (V-29, V-1, V-C1, V-C2) — giữ nguyên từ Lệnh 01 (U3-B3-P0-10). Các mảnh ghi "chưa đo — phải đo thật" trong bảng §3 thì kích thước để dạng **tham số/chỉnh được** trong mô hình, không chốt số bịa để cắt.

## 2. TÁM CỔNG KIỂM CG-1..CG-8 — ÁP DỤNG CHO MỌI MẢNH TRONG LỆNH NÀY

| Mã | Cổng | Yêu cầu trong lệnh này |
|---|---|---|
| CG-1 | LUẬT | Mọi đề xuất viện dẫn mã luật V4 (R01, RC01, RE02/RE05, P09/P11/P12/P13, R07…). Vi phạm luật → loại ngay. R01 đo ở mọi tư thế, tính từ datum xấu nhất + dung sai worst-case + dung sai sân R07 ±25 mm. |
| CG-2 | SỐ ĐO THẬT | Số chưa đo ghi "chưa đo — phải đo thật" + cách đo + dụng cụ + tiêu chí đạt. Không dùng số ước/datasheet/mô hình làm số chốt cắt. |
| CG-3 | CẮT ĐƯỢC | Mọi mảnh phẳng có bản vẽ laser (DXF/SVG) kèm tọa độ lỗ bắt ốc M3, dung sai cắt ±0,5 mm, vật liệu + độ dày. |
| CG-4 | IN ĐƯỢC | Mọi chi tiết PETG có file STL + danh sách (tên, số lượng, kích thước, hướng in/support, khổ máy tối thiểu). |
| CG-5 | MUA ĐƯỢC | BOM có giá thật từng món (tên, số lượng, kích thước, vật liệu, ốc M3, đơn giá, tổng). Món chưa có giá ghi "chưa có giá" — không chốt tổng tuyệt đối khi còn món chưa có giá. |
| CG-6 | LẮP ĐƯỢC | Trình tự lắp từng bước (mảnh + ốc M3 + dụng cụ + thứ tự); lỗ bắt khớp nhau; không có bước "lắp không được" (khe lắp, hành trình xoay, tay chạm cụm servo). |
| CG-7 | CHẠY ĐƯỢC | Chuỗi hút → truyền → phân loại → thả chứng minh bằng phép thử vật lý với bóng thật (tiêu chí bằng số: V-C1 20/20, V-C2 ≥19/20, V-C3 kẹt 0/20, V-C4 10/10, V-30 5/5) hoặc mô phỏng tương tác chạy thật. |
| CG-8 | KIỂM ĐƯỢC | Bảng kiểm R01 ở mọi tư thế (số đo từ mô hình thật + biên an toàn) + bảng cổng (đúng 4 TT + 5 servo, S5 dự phòng) + bảng tự kiểm tra 24 mục ở phụ lục luật V4. |

## 3. BẢNG TỪNG MẢNH GHÉP — 14 MODULE C01–C14 (56 MẢNH)

**Cách đọc bảng:** mỗi mảnh một dòng — mã mảnh, hình dạng, vật liệu + độ dày, kích thước đầy đủ (dài×rộng×cao, Ø, vị trí lỗ), **GIÁ TRỊ CŨ** (sai/chưa có trong mô hình vòng 1) → **GIÁ TRỊ ĐÚNG + nguồn** (brief §C nào / mã phát hiện môi trường / số CAD TiFa). Cột "Trạng thái": **CHỐT** = kích thước đúng đã có từ brief/môi trường/CAD; **CHƯA ĐO** = cần đo thật (ghi cách đo + tiêu chí trong dòng); **CHỜ QUYẾT** = chờ ông chủ quyết, studio KHÔNG tự chọn. Cột "CG chưa qua" ghi cổng còn chặn mảnh đó. Hệ tọa độ: X 0–240 (trái→phải, nhìn từ sau), Y 0–260 (0 = mặt trước, 260 = mặt sau), Z 0 = mặt sàn (§C.3).

**Tổng kết bảng: 56 mảnh — 39 mảnh CHỐT kích thước, 14 mảnh còn "chưa đo — phải đo thật", 3 mảnh CHỜ QUYẾT (cua U).** Trong 39 mảnh chốt có 10 mảnh Studio chốt vị trí/số chi tiết theo nguyên tắc cố định đã ghi (không xuyên nhau, quét va chạm = 0) — không phải số đo thật, không được bịa thêm.

### C01 — Khung gầm & Sàn bụng vát 30°

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C01-1 — Sàn bụng (tấm phẳng) | Formex 10 mm | 240 (X) × 260 (Y); mặt dưới Z=46 (khe gầm 46 mm) | Cũ: sàn sau bị 4 puli xuyên (P1-18), không có lỗ khoét → Đúng: khoét 4 lỗ cho puli Ø20 (vị trí + kích thước lỗ ghi trên DXF, theo C05-5); mặt dưới đúng Z=46, không hạ gầm (§C.3, §7.3) | CHỐT | CG-3 |
| C01-2 — Tường sau (tấm phẳng) | Formex 10 mm | Y 250–260, Z 46–112 | Cũ: trụ tháp C07 xuyên tường sau ở Z 56–112 (P1-21a) → Đúng: tường sau nguyên vẹn; trụ nối bằng mộng/khớp, không chồng xuyên (§C.3) | CHỐT | CG-3, CG-6 |
| C01-3 — Dầm vát trước (tấm phẳng, vát 30°) | Formex 10 mm | Dầm ở mép trước, trên vùng quét con lăn | Cũ: dầm (X 0–240, Y 0–28, Z 56–66) chắn ngang con lăn, đỉnh con lăn Z≈70 giao dầm (P0-17) → Đúng: dời/hạ dầm khỏi vùng quét con lăn Ø44 (đỉnh Z=68); Studio chốt vị trí mới, quét xuyên nhau = 0 (§C.3 con lăn Ø44) | CHỐT (Studio chốt vị trí) | CG-3, CG-6 |
| C01-4 — Hai má trước + lỗ ổ trục (tấm phẳng, có lỗ) | Formex 10 mm | Má X 0–10 / 230–240, Y 0–36, Z 24–48; lỗ ổ trục Ø6 tại Y=15, Z=46 | Cũ: trục thép con lăn Ø6 xuyên 2 má mà vách vẫn đặc, không có lỗ (P1-21c) → Đúng: vẽ lỗ ổ trục Ø6 thật vào mô hình + DXF (§C.3 trục Y=15, Z=46) | CHỐT | CG-3 |
| C01-5 — Mép vát bụng trước 30° (lưỡi ủi) | Formex 10 mm (mép vát) | Góc vát 30°, mép trước Y=0 | Cũ: chưa ghi góc vát trong mô hình → Đúng: vát chéo 30° như lưỡi ủi, để bóng trượt vào khe gầm thay vì kẹt trước bụng (§C.6 R-C1) | CHỐT | CG-3, CG-7 |

### C02 — Cụm lái M1/M2 & Bánh Ø65

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C02-1 — Bánh xe Ø65 ×2 (bánh tròn, mua sẵn) | Cao su / nhựa (theo KIT TT) | Ø65; tâm X=−13 / 253 (ngoài khung) → rộng tổng 292 | Cũ: vị trí bánh theo Y chưa ghi (S-P2-02) — "mặt trước tì sát chân núi, gap=0" có thể lệch vài mm do bánh chìa trước khung → Đúng: Ø65 chốt (§C.3); **vị trí trục bánh theo Y chưa đo — phải đo thật** trên khung lắp, ghi vào bản vẽ (thước/kẹp, sai số ≤1 mm); rộng tổng 292, biên worst 5 mm, không nới bánh ra ngoài thêm (§C.3, §7.3) | CHƯA ĐO (vị trí Y) | CG-2, CG-8 |
| C02-2 — Gá động cơ TT ×2 (gá chữ U) | PETG / Formex 10 mm | Theo kích thước TT thật | Cũ: kẹp gá TT đội lên sàn C01 ở Z 46–51,5 (P1-21b) → Đúng: gá không đội sàn; **kích thước TT thật chưa đo — phải đo thật (V-3)**: đo L×W×H, trục, mẫu lỗ trên động cơ thật trong KIT (số chuẩn 70×22×18 mm, trục Ø5,4 mm chỉ để tham khảo, không chốt cắt); gá để dạng rãnh điều chỉnh, không khoan lỗ cố định trước V-3 (§C.7 V-3) | CHƯA ĐO (V-3) | CG-2, CG-3, CG-6 |
| C02-3 — Trục bánh + khớp nối ×2 | Thép (mua sẵn theo TT) | Theo trục TT thật | Cũ: chưa ghi kích thước → Đúng: **chưa đo — phải đo thật (V-3)**, theo trục động cơ thật; ghi Ø trục + chiều dài vào BOM (§C.7 V-3) | CHƯA ĐO (V-3) | CG-2, CG-5 |

### C03 — Con lăn hút gầm M3 (Ø44 × 196)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C03-1 — Lõi con lăn (ống trụ tròn) | PETG in 3D (hoặc ống nhựa) | Lõi Ø34, dài 196 (X 22–218); trục (Y=15, Z=46) | Cũ: code làm lõi Ø40 trong khi `thicknessMm` khai "lõi Ø34 + lớp bám 5 mm" (P2-16) → Đúng: **chốt một số duy nhất — lõi Ø34** + lớp bám 5 mm/bên = Ø44 tổng (§C.3 con lăn Ø44, dài 196) | CHỐT | CG-4 |
| C03-2 — Lớp bọc cao su con lăn (ống bọc ngoài lõi) | Cao su, dày 5 mm/bên | Bọc kín toàn bộ mặt lăn Ø34→Ø44, dài 196 | Cũ: mẫu C **chưa ghi vật liệu con lăn** (F-C4) — mẫu A/B ghi "con lăn cao su", mẫu C chỉ ghi "con lăn Ø44" → Đúng: **con lăn bọc cao su toàn mặt lăn**; lực stall qua con lăn 3,57 N chỉ có tác dụng khi con lăn bám được bóng (F-C4) | CHỐT | CG-4, CG-7 |
| C03-3 — Cánh gạt con lăn ×8 (tấm gạt dọc trục) | Cao su / PETG | Quét tối đa Ø44 (đỉnh Z=68), dài 196 | Cũ: 8 cánh gạt quét tới Ø48, đỉnh Z≈70 giao dầm C01 (P0-17) → Đúng: cánh gạt không vượt Ø44; con lăn quay tự do không chạm dầm/gối/dây đai (§C.3 Ø44) | CHỐT | CG-4, CG-6 |
| C03-4 — Trục thép con lăn (trục tròn) | Thép Ø6 | Ø6, dài 224 (X 8–232) | Cũ: trục xuyên má C01 không có lỗ (P1-21c) → Đúng: Ø6 × 224 chốt; lỗ ổ trục ở C01-4 (§C.3 M3) | CHỐT | CG-5, CG-6 |
| C03-5 — Gối trục con lăn ×2 (khối gối) | PETG | Rộng 12 mm; đặt tại X=20 / 220 | Cũ: gối đặt X=16/224, khối gối lấn 2 mm mỗi bên vào cửa hút X 20–220 (P2-03) → Đúng: dời gối về **X=20/220** theo `specRef`; mép trong gối không lấn vào cửa hút X 20–220 (§C.3 cửa hút X 20–220) | CHỐT | CG-4, CG-6 |
| C03-6 — Dây đai M3 (dây đai truyền động) | Cao su (dây đai) | Chiều dài theo vị trí puli/dầm sau khi dời | Cũ: dây đai xuyên dầm C01 (P0-17) → Đúng: đai không xuyên dầm; **chiều dài đai chưa đo — phải đo thật** trên cụm lắp sau khi dời dầm/puli (thước dây, sai số ≤1 mm); ghi chiều dài vào BOM | CHƯA ĐO | CG-2, CG-5, CG-6 |

### C04 — Dốc cấp bóng 30° & TCS3200

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C04-1 — Tấm dốc (tấm phẳng nghiêng) | Formex 10 mm | Y 25–130, Z 0→60, rộng 44, dốc ~30° | Cũ: mặt dốc cắt mép trước sàn sau C01 (Y≈117–127, sâu ~4 mm); đầu trước mặt dốc chìm ~3 mm dưới mặt sàn Z≈−3 (P1-20b,c) → Đúng: đầu dốc đúng **Z=0** (ngang mặt sàn); mặt dốc không cắt sàn sau (§C.3 dốc Y 25–130, Z 0→60) | CHỐT | CG-3 |
| C04-2 — Hai tường dốc (tấm phẳng đứng) | Formex 10 mm | Cao 38 mm trên mặt dốc, dọc 2 bên dốc | Cũ: tường dốc cắt qua trụ con lăn ở Y≈15–35, Z≈24–45 (P1-20a) → Đúng: tường chừa khe quanh trụ con lăn, không cắt con lăn; Studio chốt vị trí khe, quét = 0 (§C.3) | CHỐT | CG-3, CG-6 |
| C04-3 — Hai cánh phễu dẫn (tấm phẳng chéo) | Formex 10 mm | X 41–95 / 145–199, chéo Y 4–64 | Cũ: cánh phễu cắt qua trụ con lăn ở Y≈15–35, Z≈24–45 (P1-20a) → Đúng: chỉnh cánh phễu khỏi trụ con lăn; Studio chốt vị trí mới, quét = 0 (§C.3) | CHỐT (Studio chốt vị trí) | CG-3, CG-6 |
| C04-4 — Khía chống lăn ngược trên dốc (rãnh khía) | Formex (khía trên mặt dốc) | Chưa có kích thước | Cũ: "khía chống lăn ngược" chưa có kích thước (F-C4); bóng lăn ngược với a = 3,50 m/s² khi con lăn dừng → Đúng: **chưa đo — phải đo thật**: vẽ khía dạng tham số, chốt kích thước sau thử V-C1 với bóng thật; tiêu chí đạt: bóng không lăn ngược khi con lăn dừng (V-C1: 20/20 bóng vào rãnh, kẹt 0) | CHƯA ĐO (V-C1) | CG-2, CG-7 |
| C04-5 — Cụm TCS3200 + gá (module cảm biến + gá) | Module GY-31 + gá PETG | Mắt–mặt bóng **15 ±2 mm**, mắt nhìn ngang qua rãnh 44 mm, tại cửa hút | Cũ: cụm tại Y=66 trên dốc, đáy LED Z=67,5; đỉnh bóng Z=63,4 → khe hở **~4 mm** (lệch ~11 mm), nhìn xuống thay vì nhìn ngang (P0-07) → Đúng: dời cụm về đúng **15 ±2 mm, mắt nhìn ngang** qua rãnh 44 mm (§C.2(d), §C.3) | CHỐT | CG-6, CG-7 |
| C04-6 — Chụp che sáng cảm biến (chụp hộp) | PETG | Theo kích thước module GY-31 thật | Cũ: chưa có trong mô hình vòng 1 → Đúng: **chưa đo — phải đo thật**: đo kích thước module GY-31 thật khi có linh kiện (V-10 làm chuẩn: bóng đứng yên ≥19/20 đúng mỗi màu); chụp không che mắt đọc, không chạm bóng qua | CHƯA ĐO (V-10) | CG-2, CG-4 |

### C05 — Băng tải Racetrack Z=60 & Nắp Mica (M4)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C05-1 — Băng tải racetrack (dây đai vòng kín) | Dây đai / băng tải | Mặt băng Z=60; rãnh rộng 44; làn 1 X 98–142 (tâm 120), Y 130–230; làn 2 X 148–192 (tâm 170), Y 230–60; tốc độ ~0,2 m/s | Cũ: đường bóng dùng R=25 trong khi §C.3 ghi ~40 (P1-01) → Đúng: làn 1/2 + mặt băng Z=60 + rãnh 44 chốt (§C.3); **bán kính cua + tâm cua CHỜ QUYẾT — xem §5, studio KHÔNG tự chọn**; đề xuất chờ duyệt: R=25, tâm cua Y≈210–213, tổng đường đi ~419,5 mm (~10,5 chỗ bóng), sức chứa vận hành 8 bóng vẫn đủ | CHỜ QUYẾT | CG-1, CG-2 |
| C05-2 — Sàn cua U (tấm phẳng cong) | Formex 10 mm | Theo bán kính cua chốt; trong khung Y≤260 | Cũ: sàn cua `rotateX(+π/2)` chìa về sau Y 230–278, vượt khung Y=260, xuyên tường sau C01 và trụ trái C07 (P0-18) → Đúng: sàn cua cùng chiều tường cua, không vượt Y=260, không xuyên tường/trụ; kích thước theo R chốt ở §5 | CHỜ QUYẾT | CG-1, CG-3 |
| C05-3 — Vách cua U (tấm cong đứng) | Formex 10 mm | Cao ≥45 mm; dẫn liên tục quanh cua | Cũ: tường cua `rotateX(−π/2)` ngược dấu, chìa về trước Y 178–230; vành khuyên r 47–52 cắt ngang cả 2 làn tại Y≈193, cao Z 60–108 đúng chỗ bóng chạy — bóng không qua được (P0-18) → Đúng: vách dẫn liên tục, cao **≥45 mm**, không chắn làn; nếu R=25 thì mép trong r=3 mm (gần như góc nhọn) là điểm phải thử kẹt V-C3 (§C.6 R-C8) | CHỜ QUYẾT | CG-1, CG-3, CG-7 |
| C05-4 — Vách rãnh làn 1/2 (tấm phẳng đứng) | Formex 5 mm / mica 5 mm | Rãnh rộng 44 (bóng Ø40 + 2 mm/bên); vách cao ≥45 mm | Cũ: chưa ghi chiều cao vách làn trong mô hình → Đúng: rãnh **44 mm** liên tục từ dốc tới trạm chờ, không thu hẹp cổ; vách cao **≥45 mm** (§C.2(c), §C.6 R-C5) | CHỐT | CG-3 |
| C05-5 — Puli dẫn động ×4 (bánh puli tròn) | PETG in 3D | Ø20, tâm Z=50 (Z 40–60); vị trí: làn 1 trước (120, 132), làn 1 sau (120, 228), làn 2 sau (170, 228), làn 2 trước (170, 66) | Cũ: cả 4 puli đâm qua tấm nằm ngang ở Z 46–56 — xuyên sàn C01, dốc C04, đế trạm C06 (P1-18) → Đúng: **Ø20 chốt**; khoét lỗ trên sàn/dốc/trạm cho puli (vị trí + kích thước lỗ ghi trên DXF) hoặc dời puli xuống dưới mặt sàn (§C.4 M4) | CHỐT | CG-3, CG-4, CG-6 |
| C05-6 — Nắp khay mica trong (tấm phẳng trong) | Mica 5 mm | Phủ làn 1/2, để lái nhìn thấy hàng đợi bằng mắt | Cũ: khay điện C14 (X tới 95) chạm mép nắp mica (X từ 94) ~1 mm (P2-15) → Đúng: nắp **mica 5 mm** chốt; không chạm khay C14 (chừa khe ≥1 mm); phần phủ cua để tham số theo R chốt ở §5 (§C.2(c)) | CHỐT | CG-3 |
| C05-7 — Motor M4 + gá (động cơ TT + gá) | TT 1:48 + gá PETG/Formex | Theo kích thước TT thật | Cũ: thân TT (X 203–225, Z 59–77, Y 170–218) + vỏ động cơ giao trụ phải C07 (X 203–209, Y 207–240, Z 59–77) (P1-17) → Đúng: dời M4 hoặc dời trụ phải cho khỏi xuyên nhau; **kích thước TT thật chưa đo — phải đo thật (V-3)**; gá theo số đo thật, không khoan cố định trước V-3 | CHƯA ĐO (V-3) | CG-2, CG-3, CG-6 |

### C06 — Trạm chờ bóng & Ngón chặn S4

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C06-1 — Đế trạm chờ (tấm phẳng) | Formex 10 mm | Trạm tại (X=170, Y=60), bóng tâm Z=80 | Cũ: puli làn 2 trước (170, 66) xuyên đế trạm (X 160–180, Y 56–76, Z 52–60) (P1-18) → Đúng: đế có lỗ khoét cho puli (theo C05-5); vị trí trạm **(170, 60, Z=80)** chốt (§C.3) | CHỐT | CG-3 |
| C06-2 — Vách trạm chờ (2 tấm đứng) | Formex 5 mm / mica 5 mm | Rãnh 44 mm, giữ bóng một hàng tại trạm | Cũ: chưa ghi kích thước vách trạm → Đúng: vách rãnh **44 mm** chốt; bóng đầu hàng đợi đứng yên để tay gắp (§C.2(e)) | CHỐT | CG-3 |
| C06-3 — Ngón chặn S4 (ngón chặn) | PETG / servo SG90 | Chặn trước trạm chờ (X=170, Y=60) | Cũ: S4 mở trong khi tay đang ở trong trạm (P1-09) → Đúng: S4 **KHÔNG bao giờ mở khi tay đang ở trong trạm**; chỉ mở ~1 s cho đúng 1 bóng tiếp theo vào trạm rồi đóng lại (§C.2(e)) | CHỐT | CG-6, CG-7 |
| C06-4 — Gá servo S4 (gá chữ U) | PETG | Theo kích thước SG90 thật | Cũ: chưa ghi kích thước gá → Đúng: **chưa đo — phải đo thật (V-9)**: đo kích thước SG90 thật + kiểm tra 180°/360° trước khi cắt gá (§C.7 V-9) | CHƯA ĐO (V-9) | CG-2, CG-4 |

### C07 — Tháp trụ sau & Đế nâng tay (Z=210)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C07-1 — Hai trụ tháp (tấm phẳng đứng) | Formex 10 mm | Trụ trong khung Y≤260; khe giữa 2 trụ 58 mm (X 141–199) | Cũ: 2 trụ (Y 207–261) xuyên tường sau C01 (Y 250–260) ở Z 56–112, chìa sau tới Y=261 vượt khung 1 mm (P1-21a) → Đúng: trụ trong khung **Y≤260**, nối tường sau bằng mộng/khớp không xuyên; khe giữa 2 trụ **58 mm** (X 141–199) để vừa servo S1 (§C.3 đế tay) | CHỐT | CG-3, CG-6 |
| C07-2 — Đế tay / trụ nâng (khối đế) | Formex 10 mm / PETG | Đế tay tại (X=170, Y=235, Z=210), trên trụ sau | Cũ: chưa ghi tọa độ đế tay trong mô hình → Đúng: đế tay **(170, 235, 210)** chốt — gốc tính mọi tầm với §C.3 (§C.3) | CHỐT | CG-3, CG-6 |
| C07-3 — Thanh giằng chéo (thanh chéo) | Formex 10 mm | Chéo giữa 2 trụ, không cắt nắp mica | Cũ: giằng chéo (X 126,5–131,5, chéo Y 164–236, Z 56–184) cắt nắp mica C05 (Z 106–110) ở Y≈170–176 (P1-17) → Đúng: giằng không cắt nắp mica; Studio chốt vị trí mới, quét = 0 (§C.3) | CHỐT (Studio chốt vị trí) | CG-3, CG-6 |

### C08 — Khớp nghiêng S2 + Hộp giảm tốc 4:1

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C08-1 — Bánh bị động hộp giảm tốc (bánh răng) | PETG in 3D | **Z48**; pitch radius ~35 mm; tỉ số với pinion **4:1** | Cũ: bánh bị động **Z36** (comment ghi Z48), pinion Z12, pitch radii 26/9 mm → tỉ số thực **3,0**; mô-men servo 4,67 kg·cm > 3,8 giới hạn (P0-06) → Đúng: **bánh bị động Z48**, tỉ số **4:1**; pitch radius ~35 mm, tâm cách 2 bánh ~44 mm (theo Lệnh 01); tính lại mô-men theo tỉ số THỰC, không chia cho số khai (§C.3, §C.6) | CHỐT | CG-4, CG-7 |
| C08-2 — Pinion S2 (bánh răng nhỏ) | PETG in 3D | **Z12**; mô-đun 1,25; độ rơ ăn khớp ≤0,3 mm | Cũ: pinion Z12 nhưng tỉ số thực chỉ 3,0 do bánh bị động sai (P0-06) → Đúng: pinion **Z12** chốt; mô-đun 1,25 (ghi vào bản vẽ + STL); độ rơ ăn khớp **≤0,3 mm** — đo trên mẫu in thật, chưa đo thì ghi "chưa đo" (P2-09) | CHỐT | CG-4 |
| C08-3 — Hộp số + nắp hộp số (hộp) | PETG / Formex | Hộp chứa cặp bánh răng Z12/Z48, trong khung Y≤260 | Cũ: nắp hộp số chìa sau tới Y=263, vượt khung 260 (P2-15) → Đúng: nắp trong khung **Y≤260**; Studio chốt vị trí nắp, quét = 0 (§C.3 khung Y 0–260) | CHỐT (Studio chốt vị trí) | CG-4, CG-6 |
| C08-4 — Gá servo S2 (gá chữ U) | PETG | Theo kích thước MG996R thật; vị trí khỏi trụ phải | Cũ: servo S2 (tâm X=194, Z=175, Y=241) giao trụ phải C07 (X 199–209, Y 220,8–261, Z 165–185); mặt bích chìa sau tới Y=268,3 (P1-16) → Đúng: dời/chỉnh S2 + mặt bích cho khỏi trụ phải và khỏi vượt khung Y=260; **kích thước MG996R thật chưa đo — phải đo thật (V-9)**; Studio chốt vị trí sau khi có số đo thật, quét = 0 | CHƯA ĐO (V-9) | CG-2, CG-4, CG-6 |

### C09 — Tay thò thụt Đoạn 1 (180 mm + S1)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C09-1 — Ống đoạn 1 (ống hộp) | PETG / Formex, tiết diện hộp | Dài 180 mm; tiết diện hộp (ngoài/trong/dày thành) | Cũ: ba số khác nhau cho cùng một ống — `thicknessMm` ghi 38×34 mm/dày 2,8 mm; `dimensionsMm` ghi 46×48; dựng 42×36 mm/dày 3,2 mm (P2-02) → Đúng: **chốt MỘT bộ số duy nhất** (ngoài/trong/dày thành) cho ống đoạn 1; khe trượt ≤0,5 mm/bên (xem §4.11); chồng lấn ≥40 mm/khớp khi duỗi hết (§C.3, §7.3) | CHỐT (Studio chốt 1 bộ số) | CG-4, CG-6 |
| C09-2 — Pinion S1 + thanh răng đoạn 1 (bánh răng + thanh răng) | PETG in 3D | Pinion **r≈13–29 mm** + tỉ số cáp đồng bộ; hành trình đủ 275 mm (L 185→460) | Cũ: pinion r=10 mm (trong tính mô-men §C.6) chỉ kéo thanh răng ~31 mm, trong khi cần 39–92 mm tùy tỉ số cáp (GL-P1-01, R-C-03) → Đúng: pinion **r≈13–29 mm** + tỉ số cáp, tính lại mô-men **1,2–2,7 kg·cm** (vẫn trong giới hạn làm việc ~3,8 kg·cm); khoét rãnh trên đoạn 1 cho rack/pinion (P1-14) | CHỐT | CG-4, CG-6, CG-7 |
| C09-3 — Cáp đồng bộ 2:1 + 2 puli (cáp + puli) | Cáp thép / PETG (puli) | Tỉ số đồng bộ 2:1 cho đoạn 2–3 | Cũ: 2 puli (X 186,5–191,5, Z 204–216) và cáp (X 188–190, Z 214–216) xuyên vách phải đoạn 1 (X 187,2–190,4) (P1-14) → Đúng: chừa khe cho puli/cáp trong vách đoạn 1; Studio chốt vị trí khe, tay trượt không kẹt ở mọi mức duỗi (§C.2(f)) | CHỐT (Studio chốt vị trí) | CG-4, CG-6 |
| C09-4 — Servo S1 (MG996R) + gá | MG996R + gá PETG | Tâm **X=170**; khe giữa 2 trụ 58 mm (X 141–199) | Cũ: S1 đặt lệch trái (tâm X=148, rộng 40,7 sau xoay) spanning X 127,7–168,4, giao trụ trái C07 (X 131–141, Y 207–213, Z 226–238) (P1-16) → Đúng: dời S1 về tâm **X=170** là vừa khe 58 mm; **gá servo chưa đo — phải đo thật (V-9)**: đo MG996R thật trước khi cắt gá | CHƯA ĐO (V-9, gá) | CG-2, CG-4, CG-6 |

### C10 — Tay thò thụt Đoạn 2 (180 mm + Cáp 2:1)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C10-1 — Ống đoạn 2 (ống hộp) | PETG / Formex, tiết diện hộp | Dài 180 mm; tiết diện hộp (ngoài/trong/dày thành) | Cũ: ống đoạn 2 ngoài 32×26 → hở 1,8 mm/bên so với trong đoạn 1 (35,6×29,6) (P1-02) → Đúng: **chốt MỘT bộ số duy nhất**; khe trượt ≤0,5 mm/bên cả 2 đầu (với đoạn 1 và đoạn 3); chồng lấn ≥40 mm/khớp (§C.3, §7.3) | CHỐT (Studio chốt 1 bộ số) | CG-4, CG-6 |
| C10-2 — Thanh răng đoạn 2 (thanh răng) | PETG in 3D | Dọc đoạn 2, ăn khớp pinion S1 | Cũ: rack trên đoạn 2 (X 166–174, Z 222,5–227,5, Y 67,5–222,5) xuyên tấm trên đoạn 1 (Z 224,8–228) (P1-14) → Đúng: khoét rãnh trên đoạn 1 cho rack; rack không xuyên vách ở mọi mức duỗi; Studio chốt vị trí rãnh, quét = 0 (§C.2(f)) | CHỐT (Studio chốt vị trí) | CG-4, CG-6 |

### C11 — Tay thò thụt Đoạn 3 (180 mm)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C11-1 — Ống đoạn 3 (ống hộp) | **PETG** (không phải Formex) | Dài 180 mm; tiết diện hộp (ngoài/trong/dày thành) | Cũ: ống đoạn 3 vẽ bằng vật liệu Formex trong khi dữ liệu module ghi PETG (P2-07); ống đoạn 3 ngoài 22×18 → hở 2,4 mm (ngang) / 1,4 mm (dọc) mỗi bên (P1-02) → Đúng: vật liệu hiển thị **PETG**; **chốt MỘT bộ số duy nhất**; khe trượt ≤0,5 mm/bên; chồng lấn ≥40 mm/khớp (§C.3, §7.3) | CHỐT (Studio chốt 1 bộ số) | CG-4, CG-6 |
| C11-2 — Cổ tay hạ 25 mm (cổ hạ) | PETG | Hạ **25 mm** dưới trục đầu tay (tâm bóng thấp hơn trục đầu tay 25 mm) | Cũ: `dropNeck` (X 157–183, Z 180–212, Y 52–66) đâm qua tấm đáy đoạn 2 (Z 197–199,6) và tấm đáy đoạn 1 (Z 192–195,2) ở Y 55–66 khi cất (P1-15) → Đúng: hạ **25 mm** chốt (§C.3); chừa chỗ cho cổ tay khi cất (khoét đáy đoạn 1/2 hoặc dời vị trí cất của đoạn 3) sao cho cổ tay không xuyên đáy ở mọi mức duỗi | CHỐT (Studio chốt vị trí) | CG-4, CG-6 |

### C12 — Kẹp 2 ngón rãnh V kép S3

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C12-1 — Ngón kẹp trái/phải ×2 (ngón kẹp) | PETG | Dài **≤36 mm** (khuyến nghị ≤30 mm); xem §4.1 | Cũ: ngón kẹp dài **60 mm** (ballPad vươn tới −60 mm so với gốc kẹp) → R01 tư thế cờ 517,8 mm, vượt 500 mm (P0-08; S-P0-01) → Đúng: ngón kẹp **≤36 mm** (khuyến nghị **≤30 mm**); Lf tối đa cho phép 36,1 mm; đế cờ Ø30 trên tâm lỗ → tổng dài 479,5 mm, biên 20,5 mm (S-P0-01); **chứng minh ngón ngắn vẫn gắp được bóng Ø40 10/10 — thử V-C4 bắt buộc** (§4.1) | CHỐT | CG-7, CG-8 |
| C12-2 — Rãnh V kép (rãnh V lớn Ø40 + rãnh V nhỏ Ø10) | PETG (trên ngón kẹp) | Rãnh lớn ôm bóng Ø40; rãnh nhỏ ôm cột cờ Ø10 | Cũ: độ sâu rãnh V không ghi → không tính được độ ôm (F-C5); nếu rãnh V tiếp xúc trên xích đạo thì cần μ ≥ ~0,55, nếu dưới xích đạo thì tự khóa hình học → Đúng: **chưa đo — phải đo thật**: đo độ sâu rãnh V khi vẽ + thử V-C4 (gắp trạm 10/10); tiêu chí: tiếp xúc dưới xích đạo (tự khóa) hoặc chứng minh giữ được bằng ma sát | CHƯA ĐO (V-C4) | CG-2, CG-7 |
| C12-3 — Chiều rộng kẹp (toàn cụm kẹp) | PETG (theo ngón kẹp) | Rộng **<44 mm** | Cũ: chiều rộng kẹp chưa ghi (S-P1-03) → Đúng: rộng kẹp **<44 mm** mới lọt giữa 2 vách rãnh trạm chờ (rãnh 44 mm tại X=170, Y=60); số cụ thể Studio chốt theo rãnh V + ngón (≤36 mm), ghi vào drawer (§C.2(e), §C.3) | CHỐT | CG-6, CG-7 |
| C12-4 — Servo S3 (SG90) + gá | SG90 + gá PETG | Lực kẹp ~12 N qua tay đòn 15 mm | Cũ: chưa ghi kích thước gá S3 → Đúng: lực kẹp **~12 N** chốt (§C.6: giữ bóng 2,7 g cần ~0,5 N; giữ cột cờ ~50–80 g cần ~3 N); **gá servo chưa đo — phải đo thật (V-9)**: đo SG90 thật trước khi cắt gá | CHƯA ĐO (V-9, gá) | CG-2, CG-4 |

### C13 — Cột Cờ thi đấu (Ø10×140, Đế Ø30)

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C13-1 — Cột cờ (trụ tròn) | Nhựa/gỗ (theo cờ thi đấu) | **Ø10 × 140** | Cũ: cột cờ (X 165–175, Y 13–23, Z 136–276) nằm giữa 2 má kẹp nhưng hở ~10 mm mỗi bên — má kẹp trái X 149–155, má phải X 185–191, không chạm cột (P1-19) → Đúng: **Ø10 × 140** chốt (§C.3); dời cụm cờ vào đúng rãnh V Ø10 hoặc khép hàm kẹp cho tới khi má chạm cột — ở tư thế cất, cột cờ chạm cả 2 má kẹp | CHỐT | CG-6, CG-7 |
| C13-2 — Đế cờ (đĩa tròn) | Nhựa (theo cờ thi đấu) | **Ø30** | Cũ: đế cờ (Z 130–142) treo lơ lửng trước mũi xe, không tựa vào đâu (P1-19); brief không ghi đế có vào lỗ hay nằm trên miệng lỗ (S-P1-04) → Đúng: **Ø30** chốt (§C.3); **đế vào lỗ khi cắm** — đế Ø30 trong lỗ Ø45, sâu 30 mm → nghiêng tối đa 26,6° (đạt ≤45° luật); nếu chỉ cột Ø10 trong lỗ thì nghiêng tới 49,4° > 45° — KHÔNG được; kiểm bằng thử V-30 (5/5 lần lọt lỗ, cờ đứng vững) | CHỐT | CG-7 |
| C13-3 — Lá cờ (tấm cờ) | Vải/nhựa mỏng | Trong khung X≤240 ở tư thế cất | Cũ: lá cờ chìa tới X=244, vượt mép khung 240 (P2-15) → Đúng: lá cờ không chìa quá **X=240** ở tư thế cất (dời/gấp lá cờ vào trong); R01 rộng vẫn đạt nhờ rộng tổng 292 do bánh (§C.3) | CHỐT | CG-6, CG-8 |

### C14 — Mạch ThingBot, Pin 2S 18650 & Gá trượt ±15 mm

| Mã mảnh + hình dạng | Vật liệu + dày | Kích thước đầy đủ | Giá trị cũ (vòng 1) → Giá trị đúng + nguồn | Trạng thái | CG chưa qua |
|---|---|---|---|---|---|
| C14-1 — Khay mạch + gá rãnh trượt ±15 mm (khay + rãnh) | Formex 10 mm / PETG | Rãnh trượt **30 mm** (±15 mm); không khoan lỗ cố định | Cũ: gá rãnh trượt ±15 mm đúng hướng nhưng chưa xác định được rãnh có trong mô hình 3D không (P1-08) → Đúng: chứng minh bằng **hình ảnh rãnh trượt + số đo rãnh 30 mm** trong mô hình 3D (không chỉ chuỗi mô tả); **kích thước mạch thật chưa đo — phải đo thật (V-1)**: đo L×W, 4 lỗ, Ø lỗ, H_stack, vị trí cổng trên mạch thật; không khoan lỗ cố định trước V-1 (§7.2, §C.7 V-1) | CHƯA ĐO (V-1) | CG-2, CG-3, CG-6 |
| C14-2 — Pin 2 cell 18650 + khay pin (khay pin) | Khay PETG/Formex; cell 18650 | 2 cell 18650; vị trí pin/mạch ghi vào bản vẽ | Cũ: vị trí pin (2 cell 18650) + mạch chưa ghi — khối lượng tập trung (~100 g pin + mạch) đặt cao/thấp, trước/sau quyết định CoG Z (G-P2-06) → Đúng: **chưa đo — phải đo thật**: đo cell thật, ghi tọa độ pin/mạch vào bản vẽ; kiểm **CoG Z ≤170 mm** sau khi lắp pin/mạch (V-C9) | CHƯA ĐO (V-C9) | CG-2, CG-7, CG-8 |
| C14-3 — Dây/cổng IO + buzzer (dây + còi) | Dây + buzzer | TCS3200 IO0/IO1+IO4; buzzer báo màu; nút PS2 "đồng bộ lại hàng đợi" + nút nhả cờ riêng | Cũ: không có nút PS2 "đồng bộ lại hàng đợi" và không có nút nhả cờ riêng trong `BottomControlDock.tsx` (P0-14) → Đúng: phân bổ cổng chốt theo §C.4 (TT 4/4, servo 5/5, S5 dự phòng, 0 microswitch); thêm 2 nút riêng trên PS2 (§C.2(d), §C.4) | CHỐT | CG-8 |

## 4. NỘI DUNG BẮT BUỘC (từ vòng 1 + thẩm định môi trường)

### 4.1. Ngón kẹp ≤36 mm VÀ chứng minh ngón ngắn vẫn gắp được bóng Ø40 10/10 (S-P0-01, P0-08, V-C4)
- Ngón kẹp **≤36 mm** (khuyến nghị **≤30 mm**). Lf tối đa cho phép là 36,1 mm — với Lf=60 mm như vòng 1, R01 tư thế cờ là 517,8 mm (worst-case 520,8 mm), vượt 500 mm.
- Ngón ngắn không được làm mất khả năng gắp: **thử V-C4 bắt buộc** — tay gắp bóng ở trạm chờ **10/10 lần** với ngón ≤30 mm, bóng tiếp theo tự tiến vào trạm sau mỗi lần gắp, không làm lệch hàng đợi; S4 mở/đóng đúng nhịp. Trượt V-C4 (gắp <10/10) thì tăng độ sâu rãnh V (xem C12-2) hoặc tăng lực kẹp trong giới hạn SG90 — **không được dài ngón kẹp trở lại quá 36 mm** để bù.
- Lưu ý biên R07: dung sai sân ±25 mm ăn vào biên cắm cờ — với Lf ≤ ~10,7 mm mới đủ biên trong trường hợp xấu nhất (S-P1-01). Lf ≤30 mm là khuyến nghị để còn biên cho R07; Lf=36 mm là giới hạn cứng, không nới thêm.

### 4.2. Liên động L-theo-góc — khóa cứng, không chỉ cảnh báo (S-P0-01, P0-09)
- Thực thi trong code (không chỉ ghi chú, không chỉ thanh trượt UI): **khóa cứng L ≤ 440 mm khi S2 ≥ +11°** (L=460 ở +11° → dài ~535 mm, vượt R01); **khóa cứng L ≤ 366 mm khi S2 ≤ −35°** (L=460 ở −35° đâm đầu tay xuống **Z=−53,8 mm**, chạm sàn; L tối đa ở −35° chỉ 366,1 mm).
- Quy tắc tổng quát: với **mọi** góc S2, L tối đa sao cho (a) mặt trước nhất (gốc kẹp + Lf) ≤ 500 mm và (b) đầu tay Z ≥ 0. Studio lập **bảng L_max theo góc (bước 5°)** trong app và thực thi trong code — gọi L vượt bảng thì tay KHÔNG duỗi thêm (kèm cữ cứng cơ khí nếu làm được).
- Liên động phanh (G-P2-04): khi tay đang duỗi mang bóng, giới hạn giảm tốc phanh tối đa **~2 m/s²**, dừng êm **≥0,3 s** (phanh từ 0,58 m/s trong 0,10 s cho 5,8 m/s² > tới hạn lật 4,09 m/s²; quãng dừng tối thiểu ~41 mm).

### 4.3. Đo lại bảng R01 từ mặt trước nhất thật ở mọi tư thế (P1-03, S-P1-10, CG-8)
- Bảng kiểm R01 cũ **ghi sai**: dài cất ghi 260 mm vs thực tế **~285 mm** (ngón kẹp thò ~10 mm qua mặt trước Y=0 → ~270 mm; sàn cua chìa tới Y=278 → ~285 mm; con lăn tới Y=−7); cao cất ghi **450 mm** vs hình học thực **~285 mm** (đỉnh cờ; tháp trụ ~247 mm). Dài cất thực vẫn <300 mm (biên ~15 mm) nhưng bảng không phải số đo từ hình học.
- Sửa: đo **bounding box thật của mô hình 3D** ở từng tư thế (cất / trạm chờ / R1 / R2 / R3 / cắm cờ / thả cam), **kể cả ngón kẹp, cờ, bánh xe** — không lấy số từ hằng số brief, không đo tới "đầu tay" = gốc kẹp. Ghi số đo + biên an toàn từng tư thế; thống nhất 1 con số chiều cao giữa bảng audit và hàm live (vòng 1: bảng audit ghi cao cờ ~310 mm nhưng hàm live tính 450 mm — hai chỗ trong cùng file mâu thuẫn nhau).
- Vẽ lại hộp R01 đúng **300×300×850**; hộp phải chứa được robot ở mọi tư thế (vòng 1: hộp vươn vẽ tới Y=−240 nhưng ngón kẹp thực tế tới Y=−257,8 — mô hình thò ra ngoài chính hộp giới hạn của nó).

### 4.4. Hộp giảm tốc S2 4:1 — bánh bị động Z48, tính lại mô-men theo tỉ số THỰC (P0-06, G-P1-01, G-P1-02, V-C8, V-9)
- Đổi bánh bị động **Z36 → Z48** (pinion Z12, tỉ số **4:1**; pitch radius ~35 mm, tâm cách ~44 mm). Tính lại mô-men theo tỉ số THỰC — hàm tính trong code không được chia cho số khai.
- Số tính lại đúng (thẩm định môi trường): tay 0,70 kg, CoG 45% L — tay nằm ngang duỗi hết L=460 mm → **14,49 kg·cm** (brief ghi 14,0 — thiếu 0,49 do dùng CoG 0,20 m thay vì 0,207 m) → servo sau giảm tốc 4:1 = **3,62 kg·cm**, biên chỉ **1,04×** so với giới hạn làm việc 3,76 kg·cm. Mang cờ 50 g → 3,96 kg·cm; mang cờ 80 g → **4,29 kg·cm > 3,76 nếu stall thật = 9,4** (chỉ đạt nếu stall thật là 11 → 39,0%, biên ~1,03×).
- Hệ quả bắt buộc: **đo stall MG996R thật (V-9)** trước khi chốt giảm tốc. Nếu stall thật <9,4 kg·cm thì mẫu C **bắt buộc giảm tốc 5:1** (→ 3,43 kg·cm với cờ 80 g) — đây là phương án dự phòng đã ghi trong Lệnh 01, không phải thay đổi hướng. Phương án khác: tay + kẹp ≤0,60 kg (thay vì ≤0,70 kg). **Cân tay + kẹp thật (V-C8)** rồi tính lại với khối lượng thật; bỏ mọi kết luận "đạt V-C8!" cho tới khi cân xong (vòng 1: tay + kẹp khai 560 g chỉ là số dự toán).
- Khối lượng `massG`: tính từ **thể tích × khối lượng riêng** vật liệu, không khai tay (vòng 1: tổng 2 367 g và tay + kẹp 560 g đều là số khai).

### 4.5. TCS3200 đọc ngang 15±2 mm (P0-07, R-C-02, V-C2, V-10)
- Dời cụm TCS3200 về đúng **15 ±2 mm**, **mắt nhìn ngang qua rãnh 44 mm** (không phải khe ~4 mm nhìn xuống như vòng 1). Đọc 2 lần/bóng, 2 lần đồng ý mới ghi vào hàng đợi; khác nhau → "không rõ" + còi dài, lái quyết bằng mắt; kiểm chứng cuối bằng mắt ở trạm chờ qua nắp mica.
- Làm chuẩn V-10 trước: bóng đứng yên ≥19/20 đúng mỗi màu. Rồi thử V-C2: 10 cam + 10 xanh trộn, lăn qua cửa hút ở tốc độ băng (~0,2 m/s), **≥19/20 đúng mỗi màu**. Trượt V-C2 → bắt buộc dừng-đọc 0,5 s/bóng.

### 4.6. Bảng tầm với hiệu chỉnh theo đáy rãnh CAD + cao độ nhả cờ + vị trí thả cờ (R-C-03, GL-P1-03, GL-P1-04, S-P1-02, S-P1-04, P1-05)
- Brief dùng cao mép gờ (15/95/130) làm cao đặt bóng — CAD sân thật cho **đáy rãnh 5/80/110** (tâm bóng 25/100/130). Bảng tầm với hiệu chỉnh (tính từ đế tay Y=235, Z=210; đã tính lại độc lập, khớp 100%):
  | Mục tiêu | L (mm) | Góc S2 | Ghi chú |
  |---|---|---|---|
  | Lấy bóng ở trạm chờ | 204 | −31° | Không đổi (Z lệch −0,1 mm) |
  | Đặt R1 | **295,1** | **−32,8°** | Brief ghi 290 / −31°; **chỉ còn biên 2,2° tới giới hạn −35°** — không chỉnh góc R1 âm thêm; nếu đo thật lệch thì báo lại, không tự nới giới hạn góc |
  | Đặt R2 | **326,3** | **−15,1°** | Brief ghi 323 / −13° |
  | Đặt R3 | **349,4** | **−9,1°** | Brief ghi 347 / −6° |
  | Cắm cờ (lỗ ở 204,5 mm) | **446,7** | **+10,3°** | Brief ghi 442 / +11°; góc cờ cần +10,4° mới đúng Z=290 (P2-01: Z tính 294,3 vs 290, +4,3 mm) |
- Chốt **một bộ số duy nhất** (L/góc/đầu tay khớp nhau 100%) — `POSE_PRESETS` và hàm tính R01 không được mâu thuẫn nhau trong cùng file như vòng 1.
- **Cao độ nhả cờ hạ 15 mm:** brief ghi "cột cờ rơi 45 mm vào lỗ" — lỗ CAD chỉ sâu **30 mm** (luật ghi 45 mm; luật là chuẩn khi mâu thuẫn, chờ đo thật V-29). Cột chỉ chìm được 30 mm; hạ cao độ nhả cờ 15 mm so với brief.
- **Vị trí thả cờ phải trúng lỗ:** vòng 1 đế cờ ở tư thế cờ tại Y=−245,6/Z=221,9, lệch 45,6 mm qua tâm lỗ (Y=−200, Z=160) và 61,9 mm trên miệng lỗ — cờ rơi sẽ qua cả mép trước bệ đỉnh (Y=−240), rơi khỏi bệ xuống sườn núi. Tính lại độ treo cờ (offset dưới trục tay / L tư thế cờ) sao cho **đế cờ ở đúng trên miệng lỗ (Y=−200, Z=160)** khi thả; trình diễn cắm cờ 5/5 lần lọt lỗ (V-30).
- **"Đặt", không "thả rơi":** hạ kẹp tới sát đáy rãnh rồi mới mở kẹp. Cao độ thả tối đa **13,8 mm (R1) / 20,8 mm (R2/R3)** (số tính nhạy cảm với hệ số nảy e=0,85 chưa đo — chốt sau thử thả 10 bóng/rãnh, ≥9/10 nằm lại trong rãnh). Gờ rãnh thật thấp: R1 chỉ cao 10 mm trên đáy, R2/R3 15 mm; bóng lăn với v ≥0,44 m/s vượt được gờ R1.

### 4.7. Tỉ lệ 1 unit = 1 mm; dimensionsMm đúng cả 14 module (P1-12, P1-13, P2-02, P2-13, P2-16)
- Đổi `MM` về **1.0 (1 unit = 1 mm)**, không phải 0.01 (1 unit = 100 mm như vòng 1). Mọi số đo hiển thị đều qua hàm đổi mm; đo thử 3 kích thước đã biết trên mô hình khớp brief.
- `dimensionsMm` của **14/14 module** phải bằng hộp bao đo từ `geometryBuilders.ts` (**sai số ≤1 mm**) — vòng 1 sai cả 14 module (C01 cao lệch 20, C02 dài lệch 52, C05 cả 3 trục, C13 rộng 30 vs thực 89 do lá cờ…). Số drawer hiển thị cho học sinh phải là số đo từ hình học, không phải số viết tay.
- Một số duy nhất cho mỗi mảnh: tiết diện ống đoạn 1 (P2-02: ba số 38×34/dày 2,8; 46×48; 42×36/dày 3,2) và con lăn (P2-16: lõi Ø40 vs "lõi Ø34 + lớp bám 5 mm") đều chốt theo bảng §3.

### 4.8. Võng đầu tay ≤5 mm (R-C-03, V-C6, G-P1-07)
- Võng đầu tay **≤5 mm** ở R3 (L=347) và ở cờ (L=442), mang bóng/cờ thật; lệch ngang đầu tay khi cắm cờ **≤7,5 mm**. Ngân sách võng ≤5 mm so với khe hở đế cờ Ø30 trong lỗ Ø45 chỉ 7,5 mm mỗi bên → biên còn 2,5 mm cho mọi sai số còn lại (lệch ngang do ray, rung, lái căn không vuông góc).
- Trượt V-C6 → tăng dày thành tay / tăng chồng lấn / giảm khối lượng tay; lái đặt bóng chậm, tay dừng 1 s cho hết rung mới mở kẹp.

### 4.9. Chiều rộng kẹp <44 mm (S-P1-03)
- Rộng kẹp **<44 mm** mới lọt giữa 2 vách rãnh trạm chờ (rãnh 44 mm tại X=170, Y=60) để gắp bóng ở trạm. Xem C12-3.

### 4.10. Con lăn bọc cao su (F-C4)
- Mẫu C chưa ghi vật liệu con lăn — chốt: **con lăn bọc cao su** toàn mặt lăn (xem C03-2). Thử V-C1 quyết định: 20/20 bóng vào rãnh, kẹt 0, xe không bênh bánh quá 10 mm.

### 4.11. Khe trượt tay ≤0,5 mm/bên (P1-02, R-C-03, §7.3)
- Khe trượt **≤0,5 mm/bên** ở cả 2 khớp trượt (đoạn 1–2 và đoạn 2–3). Vòng 1 hở 1,1–2,4 mm/bên (đoạn 2 ngoài 32×26 trong đoạn 1 35,6×29,6 → hở 1,8 mm/bên; đoạn 3 ngoài 22×18 → hở 2,4 mm ngang / 1,4 mm dọc). Sửa bằng cách tăng kích thước ống trong hoặc thêm đệm trượt/PTFE; **thử mẫu in thật** (độ trượt/kẹt, không chỉ đo võng V-C6).

### 4.12. Mọi kích thước phụ thuộc V-29 để dạng tham số / chờ đo, không chốt số (V-29, S-P0-01, G-P1-03)
- V-29 chưa đo trên núi thật — chặn chốt cờ cả 3 mẫu. Lỗ cờ CAD: cách mép chân **195–214 mm** khi tiếp cận vuông góc (danh nghĩa 204,5 mm), tới ~262 mm khi tiếp cận lệch; Ø45; sâu 30 mm (CAD) vs 45 mm (luật). Nếu lỗ **>237 mm** thì tay cờ phải tính lại toàn bộ.
- Mọi kích thước tay cắm cờ (L cờ 446,7 mm, dài vươn, bảng R01 tư thế cờ, cao độ nhả cờ) đều là **CÓ ĐIỀU KIỆN theo V-29** — để dạng tham số/chỉnh được trong mô hình, không chốt số cắt. Đo V-29 đủ 9 hạng (cách chân núi 4 hướng, Ø lỗ, sâu lỗ, Z miệng lỗ, độ phẳng mặt đỉnh, khoảng trống xe tiến trước chân núi) trên núi thật, đo cả 4 núi; tiêu chí: lỗ 195–214 mm vuông góc, sâu ≥30 mm, Ø45.
- Quy tắc lái (ghi vào hướng dẫn vận hành): **phải căn mặt trước vuông góc với mép chân núi trước khi cắm cờ** — nếu tiếp cận lệch theo trục sân, lỗ có thể cách mặt trước tới ~230–262 mm, vượt tầm với của cả 3 mẫu.

## 5. CUA U — CẤM STUDIO TỰ CHỌN (P1-01, P0-18, S-P0-02, F-C1, F-C2)

- **Quyết định R=25 hay R≈40 ĐANG CHỜ ÔNG CHỦ — lệnh này ghi rõ: "chưa chốt, không tự chọn".** Studio KHÔNG được tự chọn bán kính cua, không được tự dời làn, không được tự sửa §C.3.
- Mâu thuẫn đã xác minh: 2 làn tâm X=120/170 cách nhau 50 mm → bán kính đường tâm cua **bắt buộc = 25 mm**; số "~40 mm" trong §C.3 không thể đúng cùng lúc với vị trí 2 làn. Với R=25, mép ngoài cua Y = 230+25+22 = **277 mm > khung Y≤260 (vượt 17 mm)**; mép trong cua r = 3 mm (gần như góc nhọn).
- **Phương án khuyến nghị — ghi rõ là "đề xuất chờ duyệt", không phải số chốt:** chấp nhận **R=25, dời tâm cua về Y≈210–213** (mép ngoài Y=257–260, vừa khung; tổng đường đi ~419,5 mm, ~10,5 chỗ bóng; làn 1 ngắn còn 83 mm, làn 2 còn 153 mm; sức chứa vận hành 8 bóng vẫn đủ nhưng đệm chỉ còn ~2,5 chỗ trống). Phương án còn lại (nới 2 làn ra 80 mm để được R~40) đổi nhiều tọa độ nhất, không khuyến nghị.
- Dù ông chủ chọn cách nào, §C.3 phải sửa theo: ghi R chốt, sửa tâm cua, sửa tổng đường đi (~454 mm nếu giữ tâm Y=230, hoặc ~420 mm nếu dời tâm về Y≈210–213), sửa sức chứa, và ghi rõ mép trong r=3 mm (nếu R=25) là điểm cần thử kẹt V-C3.
- Rủi ro kẹt ở cua (F-C2): lực đẩy băng cho bóng ở cua chỉ **~8 mN**; chỉ cần bóng chạm vách với lực ép > ~26 mN thì lực cản ma sát vách đã vượt lực đẩy tối đa của băng → bóng kẹt cứng, băng trượt dưới bóng, cả hàng đơn phía sau tắc. Khe hở chỉ 2 mm/bên. **Phép quyết định: V-C3** — 20 bóng qua đường đua đầy đủ (dốc → làn 1 → cua U → làn 2 → trạm chờ), **kẹt 0/20** mới được giữ thiết kế racetrack; trượt → chuyển sang băng tải thẳng + sức chứa 5–6 bóng (dự phòng đã có trong brief). Thử mockup trước khi cắt: cắt mockup cua U bằng Formex (rãnh 44 mm, R=25, tâm Y≈210–213), đẩy tay 20 bóng qua, 0 kẹt mới giữ.
- "≥1 khoảng trống ở cua U" (§C.3): vòng 1 có 2 bóng cùng lúc trong cua (cua dài ~80 mm chỉ chứa ~2 bóng). Studio xác nhận cách hiểu "khoảng trống" (ô trống hay khe hở giữa bóng) rồi chừa 1 ô trống ở cua trong bố cục hàng đợi (P2-04).

## 6. HỒ SƠ CHẾ TẠO ĐỂ HỌC SINH LÀM ĐƯỢC (CG-3..CG-8)

1. **Bản vẽ cắt laser từng tấm (DXF/SVG):** cho mọi mảnh phẳng Formex 10 mm / mica 5 mm trong bảng §3 (C01-1..5, C04-1..3, C05-2..4/6, C06-1/2, C07-1/3, C14-1). Mỗi tấm: tọa độ lỗ M3 (gốc tọa độ từng tấm, Ø lỗ, vị trí từng lỗ), dung sai cắt **±0,5 mm**, ghi chú lắp ráp từng tấm. **Đo kerf/khe lắp trên máy laser thật rồi ghi số đo** (vòng 1: "Kerf laser 0,15 mm; khe lắp ±0,20 mm" chỉ là chuỗi mô tả, chưa đo — P2-08). Đối chiếu lỗ bắt hai mặt khớp nhau trước khi giao bản vẽ (P0-11: không dùng bu-lông trang trí thay cho lỗ).
2. **Danh sách STL từng chi tiết PETG:** cho mọi chi tiết PETG trong bảng §3 (lõi + cánh gạt con lăn, puli ×4, ống tay C09–C11, kẹp C12, bánh răng Z12/Z48, gá servo, chụp cảm biến…). Mỗi chi tiết: tên, số lượng, kích thước, infill/hướng in/support, **khổ máy in tối thiểu** (ống tay 180 mm — học sinh dùng máy khổ nhỏ 180×180 mm có thể không in được; P2-09). Bánh răng Z12/Z48 mô-đun 1,25: ghi độ rơ ăn khớp ≤0,3 mm, đo trên mẫu in thật.
3. **BOM giá thật từng món:** từng mảnh/vật tư + số lượng + kích thước + vật liệu + ốc M3 + đơn giá + tổng tiền; ghi theo khoảng nếu còn món chưa có giá (R-C10 — không chốt tổng tuyệt đối khi còn món chưa có giá). Đổi tên tab "Modules & BOM" nếu chưa có BOM thật (P2-10); thêm nút xuất BOM CSV/JSON trong app.
4. **Trình tự lắp ráp từng bước:** tách bước 6 cũ (gộp 4 module C09–C12) thành từng đoạn tay riêng (C09, C10, C11, C12); mỗi bước ghi mảnh + ốc M3 + dụng cụ + thứ tự; gắn từng ốc vào từng lỗ; bấm từng bước highlight đúng mảnh trên mô hình 3D (P1-06). Trình tự phải kiểm chứng khi chạy trên preview (không chỉ văn bản trong code).
5. **Bảng R01 mọi tư thế:** đo từ mô hình thật ở mọi tư thế (xem §4.3) — số đo + biên an toàn từng tư thế; hộp R01 vẽ đúng 300×300×850.
6. **Bảng cổng 4 TT + 5 servo (S5 dự phòng):** đúng phân bổ §C.4 (M1/M2 lái, M3 con lăn, M4 băng tải; S1 duỗi/thụt, S2 nghiêng, S3 kẹp, S4 ngón chặn, S5 dự phòng trống); 1 mạch ThingBot, 1 tay PS2, đúng 2 cell 18650; 0 microswitch; không tự thêm cổng/cảm biến/công tắc khi chưa họp (RE05, §7.2).
7. **Phân rã / bấm mảnh / quét xuyên nhau:** kéo thanh trượt phân rã qua 3 mức (0% → 50% → 100%) và bấm "Lắp lại" để lắp về đúng vị trí; `explodeOffset` không đẩy chi tiết xuống dưới mặt sàn (vòng 1: C01 xuống Z −51, C02 xuống Z −35, C03 xuống Z −3 — P2-14); bấm từng mảnh (đủ 14 mảnh) hiện mã + vật liệu + độ dày + kích thước thật (mm) + khối lượng + tham chiếu §C.3; quét va chạm ở tư thế lắp ráp (= 0 cặp) và ở 3 mức phân rã trung gian 25%/50%/75% bằng script độc lập (không miễn trừ), liệt kê số cặp kiểm tra + số cặp xuyên nhau = 0 (P1-24).
8. **Số đo thật các gate chặn cắt:** V-29 (9 hạng lỗ cờ), V-1 (mạch ThingBot), V-C1 (hút gầm 20/20), V-C2 (đọc màu ≥19/20) — với số đo thật + kết quả đạt, cập nhật số liệu nếu V-29 lệch. Thêm V-9 (stall + kích thước servo thật), V-3 (kích thước TT thật), V-C4 (gắp trạm 10/10 với ngón ≤30 mm), V-C6 (võng ≤5 mm), V-C7 (giữ/nhả cờ 5/5), V-30 (cắm cờ 5/5), V-C9 (CoG Z ≤170 mm), V-C3 (cua U 20 bóng, kẹt 0) — mỗi phép đo ghi cách làm + dụng cụ + tiêu chí đạt bằng số, theo §C.7.
9. **Mô phỏng tương tác + video:** thay kịch bản-thời-gian bằng mô phỏng tương tác vật lý thật đủ chuỗi hút → truyền → phân loại → tay → vào khu → cắm cờ trong 180 s (theo checklist tương tác 14 điểm C-THU-01–06, C-THA-01–06, C-TIME-01–02 trong báo cáo vòng 1); video mô phỏng kèm theo (chỉ là bản ghi bổ sung). Nhịp băng khớp đường đua: đường đi ~453,5 mm (R=25, tâm Y=230) hoặc ~419,5 mm (tâm Y≈210–213) ở tốc độ băng ~0,2 m/s → ~2,3 s/vòng hoặc ~2,1 s/vòng (brief ghi ~2,5 s/vòng cho đường ~500 mm — tính lại theo đường thực sau khi chốt R).
10. **Push toàn bộ code + file giao lên repo `fanroc-bot3`** (không để file chỉ nằm trong workspace Studio). Đặt tên app đúng "ThingBot CAD 3D — Mẫu C" (không còn "Untitled").

## 7. LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 3

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio có thể chưa đồng bộ repo — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-02.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ. **Áp dụng Lệnh 01 TRƯỚC, rồi mới Lệnh 02** — nếu Lệnh 01 chưa áp dụng thì làm Lệnh 01 trước.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-02.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §C + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục — Lệnh 01 TRƯỚC, rồi mới Lệnh 02. Trọng tâm Lệnh 02:
tăng độ chính xác từng mảnh — mỗi mảnh trong bảng §3 (56 mảnh, 14 module
C01–C14) phải có hình dạng và kích thước đầy đủ, học sinh làm được ngoài
đời thật. Ngón kẹp ≤36 mm (khuyến nghị ≤30 mm) và chứng minh ngón ngắn
vẫn gắp được bóng Ø40 10/10 (thử V-C4); thêm liên động L-theo-góc
(khóa cứng L≤440 khi S2 ≥ +11°, L≤366 khi S2 ≤ −35°); đo lại bảng R01
từ mặt trước nhất thật ở mọi tư thế (dài cất thực ~285 mm, cao cất
thực ~285 mm — bảng cũ ghi sai 260/450 mm); hộp giảm tốc S2 về 4:1
(bánh bị động Z48, không phải Z36), tính lại mô-men theo tỉ số thực;
TCS3200 đọc ngang 15±2 mm (không phải khe ~4 mm nhìn xuống);
dimensionsMm đúng cả 14 module (sai số ≤1 mm), massG tính từ thể
tích × khối lượng riêng, 1 unit = 1 mm; võng đầu tay ≤5 mm; rộng
kẹp <44 mm; con lăn bọc cao su; khe trượt tay ≤0,5 mm/bên. Cua U:
R=25 hay R≈40 ĐANG CHỜ ÔNG CHỦ — chưa chốt, KHÔNG tự chọn; chỉ ghi
phương án khuyến nghị (R=25, tâm cua Y≈210–213) là "đề xuất chờ duyệt".
Mọi kích thước phụ thuộc V-29 (lỗ cờ núi thật chưa đo) để dạng tham
số/chờ đo, không chốt số bịa. Kèm đủ hồ sơ chế tạo (bản vẽ laser
DXF/SVG từng tấm, file STL từng chi tiết PETG, BOM giá thật từng món,
trình tự lắp từng bước, bảng R01 mọi tư thế, bảng cổng 4 TT + 5 servo).
Sửa xong commit + push lên repo fanroc-bot3.
```

## 8. CHECKLIST GIAO NỘP — 10 MỤC (nghiệm thu từng mảnh: kích thước đo lại khớp brief ±0,5 mm)

| # | Hạng mục giao nộp | Tiêu chí nghiệm thu |
|---|---|---|
| 1 | Preview chạy được, mô hình đúng Mẫu C, tên app đúng | Mở link app thấy mô hình 3D ngay, không kẹt quá 10 giây; tên app "ThingBot CAD 3D — Mẫu C" (không còn "Untitled") |
| 2 | Mô hình 3D phân rã được từng cụm/mảnh; bấm từng mảnh hiện đúng thông tin | Đủ 14 mảnh bấm được, mỗi mảnh hiện mã + vật liệu + độ dày + kích thước thật (mm) + khối lượng + tham chiếu §C.3; tỉ lệ 1 unit = 1 mm; không xuyên nhau ở tư thế lắp ráp (= 0 cặp, quét bằng script độc lập) và ở 3 mức phân rã trung gian 25%/50%/75%; `explodeOffset` không đẩy chi tiết xuống dưới mặt sàn |
| 3 | Bản vẽ cắt laser DXF/SVG cho mọi mảnh phẳng | Đủ tấm Formex 10 mm / mica 5 mm trong bảng §3, kèm tọa độ lỗ M3, dung sai cắt ±0,5 mm, ghi chú lắp ráp từng tấm; kerf/khe lắp là số đo trên máy thật; **nghiệm thu từng mảnh: kích thước đo lại trên bản vẽ khớp brief ±0,5 mm** |
| 4 | File STL cho mọi chi tiết PETG + danh sách chi tiết PETG | Đủ chi tiết PETG trong bảng §3 (tên, số lượng, kích thước, infill/hướng in/support, khổ máy tối thiểu); bánh răng Z12/Z48 mô-đun 1,25, độ rơ ≤0,3 mm; **nghiệm thu từng mảnh: kích thước STL đo lại khớp brief ±0,5 mm** |
| 5 | BOM có giá thật + nút xuất CSV/JSON | Từng mảnh/vật tư + số lượng + kích thước + ốc M3 + đơn giá + tổng tiền; món chưa có giá ghi "chưa có giá"; tab "Modules & BOM" không gây hiểu nhầm |
| 6 | Bảng kiểm R01 đo từ mô hình thật ở mọi tư thế + bảng cổng | R01: số đo + biên an toàn từng tư thế (cất / trạm chờ / R1 / R2 / R3 / cắm cờ / thả cam), đo tới mặt trước nhất thật (ngón kẹp, cờ, bánh xe); hộp R01 vẽ đúng 300×300×850; bảng cổng đúng 4 TT + 5 servo, S5 dự phòng |
| 7 | Trình tự lắp đã kiểm chứng khi chạy + danh sách dụng cụ từng bước | Mở được drawer trên preview, bấm từng bước highlight đúng mảnh; bước 6 cũ tách thành từng đoạn tay riêng (C09, C10, C11, C12); từng ốc gắn từng lỗ; không có bước "lắp không được" |
| 8 | Mô phỏng tương tác chạy được đủ chuỗi trong 180 s + video kèm theo | Chuỗi hút → truyền → phân loại → tay → vào khu → cắm cờ theo checklist tương tác 14 điểm; bóng di chuyển vì bị con lăn/băng/tay tác động, dừng vì bị S4 chặn, rơi vì kẹp mở; các liên động thực thi trong code (S4, S3 nhả cờ, L-theo-góc, M3 kẹt >3 s tự ngắt + còi); đồng hồ 180 s; nhịp băng khớp đường đua |
| 9 | Số đo thật các gate P0/P1 với kết quả đạt | V-29, V-1, V-C1, V-C2 (chặn cắt) + V-9, V-3, V-C4, V-C6, V-C7, V-30, V-C9, V-C3 — mỗi phép đo có số đo thật + kết quả đạt; mảnh "chưa đo" trong bảng §3 đã có số đo thật hoặc vẫn để dạng tham số (không chốt số bịa) |
| 10 | Push toàn bộ code + file giao lên repo `fanroc-bot3` | Không để file chỉ nằm trong workspace Studio; code mới nhất trên repo thì vòng sau mới thẩm định lại được |

**Tiêu chí nghiệm thu từng mảnh (áp dụng cho cả 56 mảnh trong bảng §3):** kích thước đo lại trên mô hình 3D / bản vẽ laser / file STL khớp brief (bảng §C.3 đã hiệu chỉnh ở §4.6) với sai số **±0,5 mm**; `dimensionsMm` khớp hộp bao đo từ hình học với sai số **≤1 mm**; khối lượng `massG` khớp thể tích × khối lượng riêng; mảnh nào chưa đạt thì ghi rõ "chưa đạt — lý do + cách sửa", không báo đạt sai.
