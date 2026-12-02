# TRÌNH TỰ LẮP RÁP — BOT 3 (MẪU C) — 10 BƯỚC

- **Nguồn:** `ASSEMBLY_STAGES` trong `src/data/thingbotSpecs.ts` (đã tách riêng C09/C10/C11/C12
  theo Lệnh 02 §6.4, P1-06).
- **Hệ tọa độ:** X 0–240 (trái→phải, nhìn từ sau), Y 0–260 (0 = mặt trước, 260 = mặt sau), Z 0 = mặt sàn.
- **Nguyên tắc:** lắp theo đúng thứ tự 1→10; mỗi ốc gắn đúng lỗ đã ghi trên bản vẽ laser;
  lỗ bắt 2 mặt phải khớp nhau (P0-11). Bước nào chưa đủ số liệu thì ghi rõ — không lắp mò.
- **CẤM lắp ráp hoàn chỉnh trước khi đo xong 4 gate P0** (V-29, V-1, V-C1, V-C2): các chi tiết
  "chưa đo" trong các bước dưới đây chỉ lắp tạm dạng tham số/rãnh điều chỉnh, không chốt cứng.
- ✅ **KHỚP S1/S2 ĐÃ ĐỒNG BỘ (N-P0-01/N-P0-02 — đồng bộ cuối Lệnh 03, 02/12/2026):**
  agent xây dựng đã sửa đồng trục trong code (`geometryBuilders.ts`, build pass) và hồ sơ
  này đã đồng bộ theo `BUILD_NOTES_BOT3.md` §10.1–10.2. **S1:** servo → arm-local
  (23, 34, −64), spline → (0, 34, −74) = đúng tâm pinion (lệch cũ 29,2 mm đã hết).
  **S2:** cả tuyến dời +6 mm về sau (Y) — servo → (X=161,5; Y=251; Z=172,98), pinion Z12 →
  (X=214,5; Y=241; Z=172,98), lỗ trục Ø10 trụ phải → (Y=241; Z=172,98), spline →
  (X=184,5; Y=241; Z=172,98) = đúng trục pinion (lệch cũ 14,1 mm đã hết); giữ tỉ số 4:1.
  Số trong bước 5/6 dưới đây là số cuối — lắp theo số này, kiểm đồng trục theo mục
  "Kiểm tra" từng bước. Lưu ý: số spline X=184,5 lấy theo code (servo X=161,5 + offset
  spline +23); con số 197 trong bản tóm tắt giao việc là số cũ ở bước sửa 1 (servo X còn
  174) — không dùng 197.

## Bước 1 — Ghép khung gầm & sàn bụng Z=46 mm (C01)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C01-1 sàn bụng (4 ô khoét puli), C01-4 hai má hông (lỗ Ø6,4), C01-2 cánh tường sau, C01-3 dầm vát trước (Z=72–82), C01-5 mép vát bụng 30° |
| Ốc M3 | 20× vít M3×16 + 20× ecu cài, vào đúng tọa độ lỗ DXF C01-1/2/3/4 |
| Dụng cụ | Tua vít lục giác M3, thước kẹp, keo dán Formex (tùy chọn) |
| Thứ tự | Ghép sàn bụng C01-1 → 2 má hông C01-4 → cánh tường sau C01-2 → dầm vát trước C01-3 tại Z=72–82 → vát mép bụng trước C01-5 đúng 30° |
| Kiểm tra | Đặt bóng Ø40 dưới sàn bụng: phải lăn tự do, khe hở trên đỉnh bóng đúng 6 mm (gầm 46 mm) |
| ⚠️ Chưa đủ số | Tọa độ lỗ M3 trên tấm C01-1 chỉ có 6 lỗ trong `LASER_SHEETS`, ít hơn 20 ốc ghi ở bước này — các lỗ còn lại nằm trên tường/dầm/má ghép cùng; đối chiếu lỗ 2 mặt trước khi bắt ốc (P0-11). Chiều dài sàn 222 mm vs 260 mm chưa thống nhất (xem README laser §4). Mép vát C01-5 chưa có tấm riêng trong `LASER_SHEETS`. **RÃNH R1-a qua dầm trước — ĐÃ CHỐT Lệnh 05, CHỜ V-C4 MỚI ĐƯỢC CẮT (N-P0-05):** tư thế R1 mới L=339,7, −26,3° (lùi xe 55 mm — Lệnh 06 rút 15 mm theo đệm; Lệnh 05: 354,7); rãnh dầm X 150..190 (rộng 40 mm), sâu 5 mm (Z 77..82) — chỉ khoét sau khi đo V-C4 (vít mép ≥3 mm, thử uốn 10 N võng ≤2 mm; xem bước 4 + README laser § sheet_c01_3). |

## Bước 2 — Lắp cụm lái M1/M2 & con lăn cao su M3 (C02, C03)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C02-1 bánh Ø65 ×2, C02-2 gá TT ×2, C02-3 trục bánh + khớp nối ×2; C03-1 lõi Ø34, C03-2 bọc cao su 5 mm (=Ø44), C03-3 cánh gạt ×8, C03-4 trục thép Ø6×224, C03-5 gối trục ×2, C03-6 dây đai M3 |
| Ốc M3 | 4× M3×30 (gá TT lái), 4× M3×12 (gối C03-5), 2× bạc đạn 606ZZ |
| Dụng cụ | Tua vít M3, cờ lê 5,5 mm, thước đo phủ bì 300 mm |
| Thứ tự | Gắn 2 TT lái M1/M2 dưới sàn (Z≤45,5 mm) và 2 bánh Ø65 ngoài khung (rộng 292 mm) → luồn trục Ø6×224 qua lỗ Ø6,4 trên má C01-4 → lắp lõi Ø34 bọc cao su 5 mm (=Ø44) và gối tại X=20/220 → lắp M3 + dây đai bên trái ngoài dầm |
| Kiểm tra | Quay con lăn bằng tay: quét đúng Ø44, không chạm dầm C01-3; phủ bì bánh đúng 292 mm (≤295 worst) |
| ⚠️ Chưa đủ số | **C02-1:** vị trí trục bánh theo Y chưa đo thật (tạm Y=128) — đo V-3 trên khung lắp, sai số ≤1 mm. **C02-2/C02-3:** kích thước TT thật chưa đo (V-3) — gá để dạng rãnh điều chỉnh, không khoan lỗ cố định. **C03-6:** chiều dài dây đai M3 chưa đo — đo dài thực sau khi lắp (thước dây, ≤1 mm). **C03-3:** cánh gạt chưa có STL (bề dày gờ chưa ghi). |

## Bước 3 — Dốc 30°, TCS3200 đọc ngang 15 mm & Racetrack M4 (C04, C05)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C04-1 tấm dốc, C04-2 hai tường dốc, C04-3 hai cánh phễu, C04-5 cụm TCS3200 + gá, C04-6 chụp che sáng; C05-1 băng tải racetrack, C05-2 sàn cua U, C05-3 vách cua U, C05-4 vách rãnh làn 1/2, C05-5 puli Ø20 ×4, C05-6 nắp Mica, C05-7 motor M4 + gá |
| Ốc M3 | 16× M3×12/16, 4× M2,5 (GY-31), 4× trục Ø4 (puli Ø20) |
| Dụng cụ | Tua vít M3, tua vít M2,5, thước đo 15 mm |
| Thứ tự | Lắp tấm dốc C04-1 (mép trước đúng Z=0 tại Y=40) → 2 tường & phễu lùi sau con lăn → gắn hộp TCS3200 nhìn NGANG qua cửa sổ vách trái, cách mặt bóng 15±2 mm → lắp 4 puli Ø20 vào 4 ô khoét sàn → vách làn cao 48 mm → nắp Mica 5 mm → M4 trước trụ phải |
| Kiểm tra | Kiểm cua U (**R=25 ĐÃ CHỐT**, tâm Y=210 — ông chủ 02/12/2026) không chạm tường sau; kiểm khoảng cách mắt TCS3200–bóng = 15 mm |
| ⚠️ Chưa đủ số | **C05-1/2/3 (cua U): R=25 ĐÃ CHỐT nhưng chưa thử V-C3** — không cắt/lắp loạt sàn/vách cua trước khi thử 20 bóng đạt 0 kẹt. Tấm sheet_c05_u đã có SVG+DXF (khung tấm + lỗ/cửa sổ), đường bao từng chi tiết chờ DXF rời từ mô hình 3D. **Băng Lệnh 04:** tốc độ **35 mm/s**; đường bóng con lăn→trạm **441,71 mm**, đống→trạm **511,71 mm**; đai vòng kín **~946 mm (ước tính, chờ V-C3)**; nhịp **~12,6 s/vòng**. **Dốc: tấm dốc 30° (góc tấm vật lý) nhưng đường tâm bóng dốc 33,7°** — 2 số khác nhau, không mâu thuẫn (xem README laser § sheet_c04_1). **C04-4:** khía chống lăn ngược để tham số (tạm 1,5 mm), chốt sau thử V-C1. **C04-6:** chụp che sáng đã có file STL tạm (CHƯA ĐẠT — đo GY-31 thật, V-10). **C05-7:** kích thước TT thật chưa đo (V-3). |

## Bước 4 — Trạm chờ S4 & Tháp trụ sau khe 58 mm (C06, C07)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C06-1 đế trạm chờ, C06-2 vách trạm chờ, C06-3 ngón chặn S4, C06-4 gá servo S4; C07-1 hai trụ tháp, C07-2 đế tay/gối ổ trục, C07-3 thanh giằng chéo |
| Ốc M3 | 16× M3×12/20, 2× vít M2 (SG90 S4), 2× bạc đạn 606ZZ |
| Dụng cụ | Tua vít M3, tua vít M2, ê-ke vuông 90° |
| Thứ tự | Lắp đế/vách trạm chờ tại (170, 60) và servo SG90 S4 → dựng 2 trụ tháp sau C07-1 (trong Y≤256, khe giữa đúng 58 mm X=141–199) bắc cầu trên cao vượt qua cua U → lắp thanh giằng chéo C07-3 bên phải ngoài nắp Mica |
| Kiểm tra | Đo tâm ổ bi 606ZZ đạt đúng (170, 235, 210) ±0,5 mm; thanh giằng không chạm nắp Mica |
| ⚠️ Chưa đủ số | **C06-1/C06-2:** chưa có tấm laser trong `LASER_SHEETS` (đế/vách trạm chờ — khe trạm nay **50 mm**, Lệnh 05 nới từ 44 mm). **C06-4:** gá S4 chưa đo (V-9 — đo SG90 thật). **C07-2:** gối ổ trục chưa có kích thước đầy đủ/STL. **Lỗ Ø16 trên tấm C07-1 ghi "lắp bạc đạn 606ZZ" mâu thuẫn với Ø ngoài 606ZZ = 22 mm** — xác minh trước khi lắp ổ bi (xem README laser §4). **R1-a — KHÔNG cắt rãnh stFront (Lệnh 05):** stFront giữ nguyên vai trò chắn bóng chờ + đỡ cổng S4; tư thế R1 mới L=339,7, −26,3° (lùi xe 55 mm) đã hết xuyên stFront (hở +3,6 mm) nên rãnh stFront X 149..191, Z 73..92 của Lệnh 04 chỉ còn là tham số dự phòng R1-b. **2 vấn đề cổng S4 — ĐÃ XỬ LÝ Lệnh 06 (BUILD_NOTES §13.4):** tay xoay ĐÃ BỎ, thay bằng cổng trượt đứng + cam Ø45 (trục cam trái (140,66,121)); audit 4 vòng: 0 va chạm cổng mới ở tư thế vận hành; còn chờ bench V-C4 (T2: tay đòn follower cam→tấm + độ cứng 2 trụ ray + gá kẹp thân servo S4). |

## Bước 5 — Hộp giảm tốc S2 4:1 Z12→Z48 (C08)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C08-1 bánh bị động Z48, C08-2 pinion Z12, C08-3 hộp số + nắp hộp số, C08-4 gá servo S2 |
| Ốc M3 | 4× M3×16, 1× chốt ngang M3, trục thép Ø6 |
| Dụng cụ | Tua vít M3, chốt khóa trục, thước lá kiểm khe răng |
| Thứ tự | Lắp MG996R S2 vào gá trong khe trụ → đặt servo tại **(X=161,5; Y=251; Z=172,98)**,
  gá đỡ 36 mm tại (X=161,5; Y=251; Z=158,98) → luồn trục nối Ø6 dài 31 mm (tâm X=203)
  qua **lỗ trục Ø10 trụ phải tại (Y=241; Z=172,98)** → gắn pinion Z12 tại
  **(X=214,5; Y=241; Z=172,98)** (trục pinion trùng trục spline tại
  **(X=184,5; Y=241; Z=172,98)**) và bánh bị động Z48 (r=30,0 mm, tâm cách pinion đúng
  37,5 mm, tỉ số thực 4,0:1 — ăn khớp không đổi sau khi dời tuyến +6 mm) → đóng nắp hộp
  số gọn trong Y≤258. Bích servo đã cắt 52→40 mm (nằm trong bao thân, không thò khỏi thân).
  **N-P1-08 (Lệnh 04): thân/bích servo S2 vẫn tới Y=271 (chìa sau khung Y=260 đúng
  11 mm) — nắp hộp số về Y≤258 là việc của đội ý tưởng; hồ sơ không tự sửa hình học
  hộp số.** |
| Kiểm tra | **Kiểm đồng trục (làm trước khi siết):** đo bằng thước kẹp cả 3 tâm theo cùng hệ
  robot — spline S2, pinion Z12, lỗ trục Ø10 trụ phải — đều phải đọc **Y=241, Z=172,98
  ±0,5 mm**; xoay pinion bằng tay 1 vòng: ăn khớp Z48 đều, không bó, không kẹt điểm.
  Độ rơ ăn khớp ≤0,3 mm, không bó răng; góc quay không tải đạt −31°…+15° (vận hành
  Lệnh 05; −35° chỉ là giới hạn cơ khí). **Kiểm hở sau
  khi dời +6 mm:** nghiêng tay tới −35° (cực trị cơ khí), đo khe bằng lá căn — hở mép vách tay **0,84 mm**
  (đo mesh thật Lệnh 04; số cũ 1,46 mm tính tay là SAI — xem BUILD_NOTES §11.6 N-P2-03),
  hở mép tấm đáy 4,8 mm (số tính tay, chưa xác minh trực tiếp — xem kiểm chứng Lệnh 03
  §3.2); hở nhỏ hơn → dừng, báo lại. |
| ⚠️ Chưa đủ số | **C08-1/C08-2:** bánh răng Z48/Z12 đã có STL (Z48 có lỗ trục Ø6; Z12 **chưa có lỗ
  spline** — chờ đo spline MG996R thật V-9; lỗ tròn trơn sẽ trượt, cần vít chí M3 hoặc
  lỗ then sau khi đo). **C08-3:** hộp số + nắp chưa có STL (xuất từ CAD; nắp giữ trong
  Y≤258). **C08-4:** gá S2 chưa đo (V-9 — đo MG996R thật). **Cảnh báo mô-men (§4.4
  Lệnh 02):** mang cờ 80 g → 4,29–4,30 kg·cm > giới hạn làm việc 3,76 kg·cm nếu stall
  thật = 9,4 — bắt buộc đo stall thật V-9 + cân tay thật V-C8; quyết theo quy tắc
  Lệnh 05 `0,4·stall ≥ 4,90·m_tay + 0,87` (tay 456 g → stall ≥ 7,76 kg·cm;
  đính chính: 8,05 trong nghiên cứu là sai số học). |

## Bước 6 — Lắp Tay Đoạn 1 (44×38) & Servo S1 tâm X=170 (C09)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C09-1 ống Đoạn 1 (44×38, thành 2,5 mm), C09-2 pinion S1 r=14 + khớp thanh răng, C09-3 cáp đồng bộ 2:1 + 2 puli, C09-4 servo S1 (MG996R) + gá |
| Ốc M3 | 6× M3×12, 2× puli cáp 2:1 ngoài vách phải |
| Dụng cụ | Tua vít M3, giũa mịn dọn ba-via PETG |
| Thứ tự | Gắn ống hộp Đoạn 1 (44×38, thành 2,5 mm) lên trục bánh bị động Z48 → lắp servo
  MG996R S1 tại **arm-local (23, 34, −64)** (nằm gọn trong khe 58 mm, tâm X=170) → gắn
  pinion S1 r=14 mm tại **arm-local (0, 34, −74)** — **spline servo trùng đúng tâm
  pinion (0, 34, −74)**, ăn khớp qua rãnh khoét mặt trên xuống thanh răng (đáy pitch
  pinion 20,25 vs đỉnh rack 20,2 — giữ nguyên). Thân servo x[3,43] chạm đúng mặt phẳng
  x=3 của pinion (dày 6 mm, x[−3,3]) — chạm mặt, không xuyên. |
| Kiểm tra | **Kiểm đồng trục (làm trước khi siết):** đo tâm spline và tâm pinion trong hệ
  arm-local — cả hai đều phải đọc **(0, 34, −74) ±0,5 mm**; mặt thân servo x=3 chạm
  khít mặt pinion x=3 (lá căn 0,05 mm không lọt vào khe xuyên, chỉ chạm mặt). Nghiêng
  thử toàn dải −31°…+15° (vận hành Lệnh 05; −35° chỉ là giới hạn cơ khí): S1 tuyệt đối không chạm trụ trái/phải C07 (thân thò 14 mm
  khỏi khe trụ theo X nhưng hở trụ ≥6,1 mm khi S2=+15°). |
| ⚠️ Chưa đủ số | **C09-2:** pinion S1 **nay đã có STL** (`c09-2_pinion-S1.stl`, Z22 m=1,25, dày
  6 mm — **chưa có lỗ spline**, chờ đo spline MG996R thật V-9 như Z12). **C09-3:**
  chiều dài cáp + Ø puli chưa ghi — đo sau khi lắp thử (puli Ø10 tại x_local=+25,
  cáp Ø1,8 dài 150 mm theo code — đo lại trên cụm thật). **C09-4:** gá S1 chưa đo
  (V-9). **C09-1:** rãnh trên cho thanh răng (rộng 10 mm) và rãnh cáp chưa có trong STL
  ống — đối chiếu mô hình 3D rồi khoét trước khi lắp. |

## Bước 7 — Lồng Tay Đoạn 2 (38×32) & Thanh răng (C10)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C10-1 ống Đoạn 2 (38×32, thành 2,5 mm), C10-2 thanh răng Đoạn 2 |
| Ốc M3 | 2× chốt cữ hành trình M3, dây cáp PE đồng bộ 2:1 |
| Dụng cụ | Dao cắt băng PTFE 0,3 mm, thước lá 0,5 mm |
| Thứ tự | Dán dải PTFE 0,3 mm giảm ma sát → luồn ống hộp Đoạn 2 (38×32) vào lòng Đoạn 1 (39×33 → khe đúng 0,50 mm/bên) → căn thanh răng nằm gọn trong rãnh trên của Đoạn 1 → xỏ cáp đồng bộ 2:1 ra 2 puli ngoài vách |
| Kiểm tra | Đẩy tay kéo ra/vào suốt hành trình: trượt mượt không kẹt, không chạm vách |
| ⚠️ Chưa đủ số | **C10-2:** thanh răng chưa có STL (biên dạng răng + chiều dài chưa ghi — xuất từ CAD). Thử độ trượt/kẹt mẫu in thật ở khe 0,50 mm/bên (V-C6). |

## Bước 8 — Lồng Tay Đoạn 3 PETG (32×26) & Cổ hạ 25 mm (C11)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C11-1 ống Đoạn 3 PETG (32×26, thành 2,2 mm), C11-2 cổ tay hạ 25 mm |
| Ốc M3 | 4× M3×10 bắt mặt bích cổ tay |
| Dụng cụ | Thước kẹp kiểm chồng lấn ≥40 mm, tua vít M3 |
| Thứ tự | Luồn ống hộp Đoạn 3 PETG (32×26) vào lòng Đoạn 2 (33×27 → khe 0,50 mm/bên) → nối đầu cáp đồng bộ 2:1 → cổ tay hạ 25 mm gắn ở mặt đầu z=−185 mm, nằm ngoài đầu Đoạn 1/2 khi cất |
| Kiểm tra | Duỗi hết L=460 mm đo chồng lấn ≥40 mm mỗi khớp; thu về L=185 cổ tay không chạm đáy |
| ⚠️ Chưa đủ số | **C11-2:** cổ hạ chưa có STL (kích thước đầy đủ chưa ghi — xuất từ CAD). **VÁT LÕM Lệnh 05 (R1-a, N-P0-05a/N-P1-18):** ống Đoạn 3 nay chia 2 đoạn — đoạn gần (tube-local z 0..−105, đủ tiết diện 32×26) + đoạn xa (z −105..−180, dài 75 mm, **đáy nâng 7 mm**: ngoài y −6..13, lỗ trong y −3,8..10,8, giữ thành đáy 2,2 mm). **File STL c11-1 ĐÃ XUẤT LẠI Lệnh 05** (`gen_stl_bot3.py l05`, bbox 180×32×26, thể tích 40.232,7 mm³) — **KHÔNG in file cũ** (ống trơn Lệnh 03/04). Lưu ý: số "đáy ống tại giao con lăn Z=64,3 → 69,5 mm, hở 1,5 mm" của Lệnh 04 là **SAI phương pháp** — đáy thật tại Y=15 là Z=71,2 mm, điểm sượt thật ở Y≈3,7 (xuyên 0,35 mm). **Đoạn vát không còn tỳ lên thành trong ống Đoạn 2 (hở 6,5 mm) — cần thêm dẫn hướng/miếng chêm (đội ý tưởng quyết hình thức + vị trí, gate V-C4)** trước khi chốt bản vẽ ống Đoạn 3. |

## Bước 9 — Lắp Kẹp S3 Phương án D: 1 hàm động cong + 1 hàm cố định V-block (C12) — Lệnh 05

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C12-1 hàm động cong (dog-leg, Lf=23 mm) + hàm cố định V-block, C12-2 rãnh V kép (Ø40/Ø10 — 8 má cao su), C12-3 chiều rộng toàn cụm kẹp (rộng phủ bì 49 mm), C12-4 servo S3 (SG90) + gá + pin thép Ø4 + tay đòn |
| Ốc M3 | 1× pin thép Ø4×24 (trục hàm động) + bu-lông bắt V-block vào cổ hạ C11-2 (chi tiết xưởng), 2× vít M2 servo SG90 |
| Dụng cụ | Tua vít M3, tua vít M2, cân điện tử kiểm V-C8 |
| Thứ tự | Lắp servo SG90 S3 lên trên ống tay tại **(0, 40, −12)** (giá S3: 2 tấm ngang y 26..29 + dải sau) → bắt V-block cố định vào cổ hạ 25 mm → lắp hàm động cong lên pin thép Ø4 tại **(20, 0, +10)** (boss r=3,5) → nối tay đòn S3→đuôi ngón → dán 8 má cao su rãnh V (2 má bóng + 2 má cờ mỗi hàm, nghiêng ±45°) |
| Kiểm tra | Cân thật cụm C09–C12 (V-C8 ≤0,70 kg) và thử gắp bóng Ø40 tại trạm chờ 10/10 lần (V-C4) + giữ cờ 5/5 lần |
| ⚠️ Chưa đủ số | **C12-1:** cụm kẹp nay đã có STL mới theo Phương án D (`c12-1_cum-kep.stl`, bbox 53,7×36×43, chỉ PETG — **KHÔNG in file cũ** Lệnh 03: yoke + 2 ngón đối xứng + bánh răng đồng bộ, má trong ±12,25 mm xuyên bóng 5,37 mm). **C12-2:** rãnh V nay là 8 má cao su trong file c12-1 (mặt trong cách tâm bóng 19,5 mm / cách trục cờ 4,5 mm — chồng lấn đàn hồi 0,5 mm, **CHƯA ĐO — V-C4**); má cắt từ tấm cao su, không có file STL riêng. **C12-3:** yoke cũ **ĐÃ BỎ** theo Phương án D (nay là "chiều rộng toàn cụm kẹp" 49 mm). **C12-4:** gá S3 chưa đo (V-9). **KHÔNG dài ngón kẹp trở lại quá 36 mm** để bù lực gắp (Lệnh 02 §4.1). |
| ✅ ĐÃ THIẾT KẾ LẠI (Lệnh 05) | **Cụm C12 Phương án D đã sửa xong trong code (N-P0-06): 0 mm xuyên bóng** (pin +7,73; thanh dọc 3 mm +1,50; thân S3 29,0 mm; gờ ngang tiếp tuyến 20,02 mm). Không đổi điểm kẹp/góc thả khi thiết kế lại (các tư thế pickup/R1/R2/R3 đã kiểm chứng giữ nguyên). |
| ⚠️ Ràng buộc vận hành | **Kẹp PHẢI ĐÓNG (open=0) khi ở trong khe trạm 50 mm (Lệnh 05 — nới từ 44 mm):** kẹp đóng rộng phủ bì 49 mm, hở 0,5 mm/bên trong khe 50 mm (đo M4: min 0,50 mm). Mở kẹp trong khe làm góc má/thân ngón va vách trạm. |

## Bước 10 — Mạch ThingBot rãnh ±15 mm, Pin 2S & Cờ (C14, C13)

| Hạng mục | Nội dung |
|---|---|
| Chi tiết | C14-1 khay mạch + rãnh trượt ±15 mm, C14-2 pin 2 cell 18650 + khay pin, C14-3 dây/cổng IO + buzzer + PS2; C13-1 cột cờ Ø10×140, C13-2 đế cờ Ø30, C13-3 lá cờ |
| Ốc M3 | 4× trụ đồng M3×10 trên 4 rãnh 30 mm, dây rút pin 2S |
| Dụng cụ | Tua vít M3, đồng hồ VOM kiểm nguồn 8,4 V, dây rút |
| Thứ tự | Gắn hộp pin 2S 18650 thấp tại (X=52, Y=194, Z=68) và khay Mica rãnh trượt 30 mm (cách nắp Mica C05 6 mm) → đấu đúng 4 TT + 4 servo (để trống S5) + TCS3200 + còi → kẹp cột cờ Ø10 khít giữa 2 má kẹp S3, lá cờ quay vào trong khung (X≤240) |
| Kiểm tra | Chạy kiểm tra bounding box R01 (cất & cắm cờ), liên động L-theo-góc, liên động S3 nhả cờ & S4 trạm chờ |
| ⚠️ Chưa đủ số | **C14-1:** khay mạch nay đã có SVG + DXF (4 rãnh trượt 30×3,4 mm) nhưng **CHƯA ĐO (V-1)** — đo mạch thật rồi mới cắt; không khoan lỗ cố định. **C14-2:** vị trí pin/mạch chưa đo thật — kiểm CoG Z ≤170 mm tại V-C9 (ước tính trong code CoG Z=118 mm, chưa đo); lưu ý tọa độ pin còn mâu thuẫn (52,194) vs (44,206) — xem [bom/KHOI-LUONG.md](bom/KHOI-LUONG.md) §4. **C13:** mọi kích thước cắm cờ CÓ ĐIỀU KIỆN theo V-29 (lỗ CAD danh nghĩa 204,5 mm, CHƯA ĐO thật; ngưỡng toàn hệ 204,7 mm, Lệnh 05); **lỗ cờ sâu 45 mm theo luật** (CAD cũ 30 mm là SAI — Lệnh 05); quãng rơi cờ 64,6 mm / 1,0 s. |

## Đối chiếu ốc M3 — lỗ bắt

| Bước | Ốc ghi trong bước | Lỗ trên bản vẽ laser |
|---|---|---|
| 1 (C01) | 20× M3×16 + 20 ecu cài | Tấm C01-1 chỉ ghi 6 lỗ M3 trong `LASER_SHEETS` — các lỗ còn lại nằm trên tường/dầm/má ghép cùng, **chưa đối chiếu đủ** (P0-11) |
| 2 (C02/C03) | 4× M3×30, 4× M3×12 | Lỗ gá TT chờ V-3 (rãnh điều chỉnh, chưa khoan cố định) |
| 3 (C04/C05) | 16× M3×12/16, 4× M2,5, 4× trục Ø4 | Tấm C04-1 ghi 4 lỗ M3; tấm C05_u ghi 4 lỗ M3 + 1 ô TCS — chưa đối chiếu đủ (thiếu 8 lỗ M3, 4 trục Ø4 chưa có lỗ bắt) |
| 4 (C06/C07) | 16× M3×12/20, 2× M2 | Tấm C07-1 ghi 4 lỗ M3 + 1 lỗ Ø16 — chưa đối chiếu đủ; tấm C06-1/2 chưa có |
| 5 (C08) | 4× M3×16, 1× chốt ngang M3 | Gá S2 chờ V-9; **đồng trục xong (N-P0-02)** — lỗ trục pinion Ø10 tại (Y=241, Z=172,98) trên trụ phải C07-1 (có trong mô hình 3D, chưa có trên tấm laser — xem DOI-CHIEU-LO-M3.md §5); Z12 STL chưa có lỗ spline (chờ V-9) |
| 6 (C09) | 6× M3×12 | Chưa có bản vẽ lỗ trên ống PETG; **đồng trục xong (N-P0-01)** — spline = tâm pinion (0, 34, −74) arm-local; pinion S1 đã có STL |
| 7 (C10) | 2× chốt cữ M3 | Chưa có bản vẽ lỗ trên ống PETG |
| 8 (C11) | 4× M3×10 | Chưa có bản vẽ lỗ trên cổ tay |
| 9 (C12) | 1× pin thép Ø4×24 (trục hàm động) + bu-lông V-block, 2× vít M2 | STL kẹp đã có (Phương án D, Lệnh 05) — pin thép Ø4 nằm trong b12, không in |
| 10 (C14/C13) | 4× trụ đồng M3×10 | 4 rãnh trượt 30×3,4 mm trên khay C14-1 (đã có SVG+DXF — **CHƯA ĐO V-1**, cấm cắt) |

**Kết luận:** đối chiếu lỗ bắt 2 mặt mới làm được một phần (khung C01/C04/C07 + khay
C14). Tổng 83 ốc M3 theo 10 bước, chỉ 26 lỗ + 4 rãnh có trên bản vẽ — **53 ốc chưa
có lỗ đối chiếu**. Chi tiết đầy đủ trong [laser/DOI-CHIEU-LO-M3.md](laser/DOI-CHIEU-LO-M3.md)
(P0-11, Lệnh 03). Các lỗ trên chi tiết PETG (ống tay, kẹp, gá servo) và trên tấm
C05/C06/C14 chưa có bản vẽ đầy đủ — phải đối chiếu sau khi có STL/tấm tương ứng,
trước khi cắt/in loạt.
