# LỆNH CẢI TIẾN 01 — BOT 3 (MẪU C) — VÒNG 1

- **Bot:** Bot 3 — app Studio "Untitled" (tên đúng trong `metadata.json`: "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt") — repo `ltliem89/fanroc-bot3` — tài khoản Studio: phuthienle722@gmail.com
- **Mẫu:** Mẫu C — Hút gầm + băng tải ngang + tay thò thụt 3 đoạn (`concepts_3_mau.md` §C + §7)
- **Ngày lệnh:** 01/12/2026 (sau thẩm định vòng 1 ngày 01/12/2026)
- **Verdict vòng 1: CHƯA ĐẠT — 18 P0 / 24 P1 / 17 P2** (hợp nhất từ 71 phát hiện thô của 5 chuyên viên độc lập; báo cáo đầy đủ: `danh-gia-bot3-vong1.md`)
- **Kiểm tra tên bot trước khi làm:** app "Untitled" + metadata.json "ThingBot CAD 3D — Mẫu C" + repo `fanroc-bot3` + tài khoản `phuthienle722@gmail.com` đều chỉ về cùng một bot — Bot 3 / Mẫu C. Nếu thấy tên/mẫu trong lệnh này không khớp với app đang mở thì DỪNG LẠI, báo ông chủ trước, không tự sửa.

## BƯỚC 0 — LÀM TRƯỚC MỌI SỬA KHÁC

1. **Sửa preview cho chạy được:** chẩn đoán nguyên nhân kẹt "App is loading" (đã kẹt suốt ~11 phút dù Reload/tải lại trang/mở toàn màn hình); mở link app là thấy mô hình 3D ngay, không kẹt quá 10 giây; đặt tên app đúng "ThingBot CAD 3D — Mẫu C" (không còn "Untitled").
2. **Push toàn bộ code đang giữ trong workspace lên repo `fanroc-bot3`:** lịch sử Studio ghi "Edited 15 files" nhưng chưa push sau commit `9411b306` — hội đồng chỉ thẩm định được code trên git; code mới nhất phải có trên repo thì vòng 2 mới thẩm định lại được.
3. **Đọc đủ 2 file brief đính kèm** (`docs/concepts_3_mau.md` §C + §7, `docs/HUONG_DAN_GG_STUDIO.md`) — mọi số dưới đây lấy từ §C.3 (bảng số đóng băng); nếu phát hiện mâu thuẫn nội bộ trong brief thì báo lại, không tự chọn số.

## A. LỖI P0 — BẮT BUỘC SỬA (18 lỗi)

### U3-B3-P0-01 — Preview kẹt "App is loading", không có mô hình nào để thẩm định
- **Hiện trạng:** khung Preview kẹt suốt ~11 phút kiểm tra (10:40–10:51), dù Reload/tải lại trang/mở toàn màn hình; không có thông báo lỗi cụ thể; mô hình 3D không hiển thị.
- **Cách sửa:** tự chẩn đoán và sửa cho preview chạy được (kiểm tra build, cài Three.js + GenAI SDK, WebGL). Mở link app là thấy mô hình 3D ngay. Không trình diễn bằng mô tả panel hay lời "build pass" thay cho preview chạy.
- **Tham chiếu:** §7.1(1); bằng chứng kiểm tra Studio 01/12/2026.

### U3-B3-P0-02 — Không có bản vẽ cắt laser (DXF/SVG)
- **Hiện trạng:** repo không có file `.dxf`/`.svg` nào; kích thước trong code chỉ là kích thước bao từng cụm module (ví dụ C01 260×240×68 là cả cụm khung), không phải kích thước từng tấm phẳng riêng lẻ.
- **Cách sửa:** giao bản vẽ cắt laser DXF/SVG cho mọi mảnh phẳng Formex 10 mm / mica 5 mm, kèm tọa độ lỗ bắt ốc M3 từng tấm, dung sai cắt ±0,5 mm, ghi chú lắp ráp từng tấm.
- **Tham chiếu:** §7.1(3); §C.3.

### U3-B3-P0-03 — Không có file in 3D (STL) cho chi tiết PETG
- **Hiện trạng:** repo không có file `.stl` nào; chỉ có mô tả vật liệu/kích thước trong `MODEL_C_MODULES`.
- **Cách sửa:** giao file STL cho mọi chi tiết PETG (con lăn, puli, khay, bánh răng, ống tay, kẹp, chụp cảm biến… — danh sách suy ra từ code §2 báo cáo mặt 3) + danh sách chi tiết PETG đầy đủ (tên, số lượng, kích thước, infill/hướng in/support, khổ máy in tối thiểu).
- **Tham chiếu:** §7.1(3); §C.3.

### U3-B3-P0-04 — Không có BOM có giá thật
- **Hiện trạng:** tab "Modules & BOM" chỉ là bảng thông số 14 module trong code; tìm `price|giá|VND` = 0 kết quả; không đơn giá, không tổng tiền, không nút xuất CSV/JSON.
- **Cách sửa:** giao BOM có giá thật (từng mảnh/vật tư + số lượng + kích thước + ốc M3 + đơn giá + tổng tiền; ghi theo khoảng nếu còn món chưa có giá — R-C10) + nút xuất BOM CSV/JSON trong app; đổi tên tab nếu chưa có BOM thật.
- **Tham chiếu:** §7.1; §C.6/§5.

### U3-B3-P0-05 — Không có video mô phỏng cơ cấu chạy
- **Hiện trạng:** không có file video nào trong repo; preview kẹt nên cũng không có mô phỏng tương tác nào để xem chuỗi hút → truyền → phân loại → tay → cắm cờ.
- **Cách sửa:** giao video mô phỏng cơ cấu chạy đủ chuỗi (bóng di chuyển liên tục không kẹt, có đồng hồ 180 s). Video chỉ là bản ghi bổ sung — mặt 4 yêu cầu mô phỏng tương tác chạy được trên preview (xem P0-16).
- **Tham chiếu:** §7.1(4).

### U3-B3-P0-06 — Hộp giảm tốc S2 dựng 3:1 thay vì 4:1 đóng băng, S2 quá tải
- **Hiện trạng:** `geometryBuilders.ts` (C08): bánh bị động 36 răng (comment ghi Z48), pinion 12 răng, pitch radii 26/9 mm → tỉ số thực 3,0. Mô-men giữ tay ngang duỗi hết: 14,0 kg·cm → servo chịu **4,67 kg·cm (ngân sách 0,70 kg) / 3,86 kg·cm (khối lượng khai 0,56 kg) > 3,8 giới hạn**. Hàm `computeLiveR01` vẫn chia cho 4 nên tự báo ĐẠT — che mất lỗi.
- **Cách sửa:** đổi bánh bị động Z36→Z48 (pitch radius ~35 mm, tâm cách ~44 mm) hoặc nâng giảm tốc lên 5:1; tính lại mô-men theo tỉ số THỰC (không chia cho số khai); cân tay + kẹp thật (V-C8) rồi tính lại với khối lượng thật.
- **Tham chiếu:** §C.3, §C.6 (S2 biên mỏng ~1,1×), §C.7 V-C8.

### U3-B3-P0-07 — TCS3200 dựng ở khe hở ~4 mm thay vì 15 ±2 mm, nhìn xuống thay vì nhìn ngang
- **Hiện trạng:** `SPEC_C.sensorDistanceMm` khai 15. Hình học dựng (C04): cụm cảm biến tại Y=66 trên dốc, đáy LED Z=67,5; đỉnh bóng qua dưới cảm biến Z=63,4 → khe hở ~4 mm (lệch ~11 mm); code đặt cảm biến trên cao nhìn xuống, brief yêu cầu "mắt nhìn ngang qua rãnh 44 mm".
- **Cách sửa:** nâng cụm cảm biến lên ~11 mm hoặc dời về vị trí đọc ngang đúng 15 ±2 mm, mắt nhìn ngang qua rãnh 44 mm.
- **Tham chiếu:** §C.3, §C.2(d), R-C2.

### U3-B3-P0-08 — R01 tư thế cắm cờ vượt giới hạn: dài thực 517,8 mm > 500 mm
- **Hiện trạng:** brief §C.3 và `computeLiveR01` chỉ tính tới "đầu tay" = gốc kẹp rồi báo dài 460 mm, biên 37 mm — **bỏ sót 60 mm ngón kẹp** (ballPad vươn tới −60 mm so với gốc kẹp). Dài thực tư thế cờ (L=442, +11°): 517,8 mm danh nghĩa / 520,8 mm worst-case. Đồng hồ R01 trong app báo "ĐẠT" sai. Ghi chú V-29 trong drawer ("tới 220 mm vẫn đạt, dài 480 mm") cũng thiếu 60 mm này.
- **Cách sửa:** rút ngắn tầm với cờ (giảm L tư thế cờ và/hoặc rút ngắn ngón kẹp), hoặc dời đế tay về sau, sao cho **mặt trước nhất kể cả ngón kẹp** ≤ 500 mm ở tư thế cờ và ở mọi L/góc; sửa `computeLiveR01` đo tới mặt trước nhất thật (gốc kẹp + 60 mm) thay vì tới "đầu tay"; sửa lại ghi chú V-29 cho đúng. Lưu ý: L cờ 442 mm còn tùy V-29 đo lỗ thật (lỗ >237 mm → tính lại toàn bộ tay cờ).
- **Tham chiếu:** §C.3 (bảng kiểm R01), §7.2, §C.7 V-29.

### U3-B3-P0-09 — Không có liên động ngăn tay duỗi hết L=460 ở góc dương
- **Hiện trạng:** `SpecsAndCalibrationDrawer.tsx` có 2 thanh trượt độc lập — S1 L 185–460 mm, S2 −35°…+15° — không có ràng buộc chéo nào; gọi được L=460 ở +11° → dài ~535 mm, ở +15° → ~527 mm. Khẳng định brief "dài nhất chính là tư thế cờ (460)" là sai.
- **Cách sửa:** thêm liên động L-theo-góc (ví dụ L tối đa cho phép giảm khi S2 > 0°, hoặc khóa cứng L ≤ 440 khi S2 ≥ +11°), và/hoặc cữ cứng cơ khí; bổ sung tư thế L=460 ở góc dương vào bảng kiểm R01.
- **Tham chiếu:** §C.3 (bảng kiểm R01), §7.2.

### U3-B3-P0-10 — Chưa có số đo thật cho cả 4 kiểm chứng tiên quyết P0 chặn cắt (V-29, V-1, V-C1, V-C2)
- **Hiện trạng:** `VERIFICATION_GATES` chỉ ghi tiêu chí, `blocksCutting: true`, không có trường trạng thái/kết quả đo. Studio vẽ xong trước khi đo, trái thứ tự §C.7 ("đo P0 trước, rồi P1") và §6 ("V-29 + V-C1 + V-C2 phải ĐẠT trước khi studio vẽ").
- **Cách sửa:** **CẤM cắt laser / in 3D trước khi đo xong.** Đo đủ 4 gate với số đo thật + kết quả đạt (V-29: 9 hạng lỗ cờ thật; V-1: kích thước mạch ThingBot thật; V-C1: hút gầm 20/20 bóng, kẹt 0; V-C2: đọc màu FIFO ≥19/20 mỗi màu trên 20 bóng lăn) và cập nhật số liệu nếu V-29 lệch (lỗ >237 mm → tính lại toàn bộ tay cờ).
- **Tham chiếu:** §C.7 (V-29, V-1, V-C1, V-C2 đều P0), §6.

### U3-B3-P0-11 — Không có tọa độ lỗ bắt M3
- **Hiện trạng:** ốc trong mô hình 3D chỉ là trang trí: 24 bu-lông `InstancedMesh` ở khung C01 (vị trí hard-code dọc chu vi để hiển thị) và 1 lỗ khoan tâm bánh răng. Không có bảng tọa độ lỗ, không có lỗ trên tấm phẳng — không kiểm chứng được lỗ bắt có khớp nhau không.
- **Cách sửa:** lập bảng tọa độ lỗ M3 cho mọi tấm phẳng (gốc tọa độ từng tấm, Ø lỗ, vị trí từng lỗ), vẽ lỗ thật vào mô hình 3D (không dùng bu-lông trang trí thay cho lỗ), đối chiếu lỗ bắt hai mặt khớp nhau trước khi giao bản vẽ laser.
- **Tham chiếu:** §7.1(3); §C.3.

### U3-B3-P0-12 — Khâu THU không kiểm chứng được
- **Hiện trạng:** không có bóng nào đi từ sàn vào khe trong code; không có logic chuyển bóng con lăn→dốc→làn 1; bóng trên băng chỉ di chuyển theo đường path có sẵn theo thời gian và **đi xuyên trạm chờ bất kể S4 đóng hay mở** (không có logic dừng bóng tại trạm).
- **Cách sửa:** làm mô phỏng tương tác thật (xem P0-16) trong đó bóng di chuyển vì bị con lăn/băng tác động, dừng vì bị S4 chặn; trình diễn từng điểm chuyển: sàn→khe gầm 46 mm→con lăn Ø44→dốc 30°→làn 1→cua U→làn 2→trạm chờ (X=170, Y=60, tâm Z=80).
- **Tham chiếu:** §C.2(a)–(e); R-C1, R-C8.

### U3-B3-P0-13 — Khâu THẢ không kiểm chứng được
- **Hiện trạng:** bóng trong kẹp / bóng đã đặt / cờ chỉ hiện-ẩn theo mốc thời gian `simTime`; cờ chỉ đổi trạng thái hiển thị tức thời (`flagGroup` ẩn / `plantedFlag` hiện), không có chuyển động rơi 45 mm vào lỗ Ø45.
- **Cách sửa:** làm mô phỏng tương tác thật (xem P0-16) trong đó bóng rơi vì kẹp mở, cờ rơi 45 mm vào lỗ Ø45 và đứng vững; trình diễn gắp ở trạm chờ (L=204, −31°), đặt R1 (L=290, −31°), R2 (L=323, −13°), R3 (L=347, −6°), thả cam, cắm cờ trước tiên (L=442, +11°).
- **Tham chiếu:** §C.2(f)–(i); §C.7 V-30 (5/5 lần lọt lỗ).

### U3-B3-P0-14 — Đọc màu + FIFO không có trong code mô phỏng
- **Hiện trạng:** không có logic đọc TCS3200 2 lần/bóng, không có "không rõ", không có còi, không có cấu trúc hàng đợi FIFO (`fifoQueue` báo lên UI chỉ là màu của bóng đặt sẵn); **không có nút PS2 "đồng bộ lại hàng đợi"** trong `BottomControlDock.tsx` (cũng không có nút nhả cờ riêng).
- **Cách sửa:** thực thi logic đọc màu trong mô phỏng (bóng lăn qua cửa hút được đọc 2 lần, 2 lần đồng ý mới ghi vào hàng đợi; khác nhau → "không rõ" + còi dài; hàng đợi hiển thị đúng thứ tự hút vào: còi cam 1 bíp / xanh 2 bíp cho bóng đầu hàng đợi + nhìn qua nắp mica); thêm nút PS2 "đồng bộ lại hàng đợi" và nút nhả cờ riêng (không chung nút thả bóng).
- **Tham chiếu:** §C.2(d), §C.5 (chi phí xả bóng sai), R-C2, V-C2.

### U3-B3-P0-15 — Liên động nhả cờ (L≥430 + S2 ở +11° ±3°) không được thực thi
- **Hiện trạng:** kẹp mở theo mốc thời gian (`simTime > 3.2`), không kiểm tra L hay góc S2; điều kiện chỉ nằm trong ghi chú văn bản C12.
- **Cách sửa:** thực thi liên động trong code: S3 chỉ mở cờ khi L≥430 VÀ S2 ở +11° ±3° (thử mở kẹp khi chưa đủ L/góc → kẹp KHÔNG mở); nhả cờ = S3 mở kẹp trực tiếp bằng servo (~12 N), KHÔNG Bowden, KHÔNG cam thụ động.
- **Tham chiếu:** §C.6 R-C6; §C.2(i).

### U3-B3-P0-16 — Mô phỏng trong code là kịch bản-thời-gian, không phải mô phỏng vật lý
- **Hiện trạng:** vòng lặp mô phỏng dài 24 s (`simTime = (simTime + dt) % 24.0`); bóng/cờ hiện-ẩn theo mốc thời gian; không có collision detection, không có logic kẹt; tay, S4, băng, bóng chạy theo các bộ đếm thời gian độc lập.
- **Cách sửa:** thay bằng mô phỏng có tương tác vật lý thật (bóng di chuyển vì bị con lăn/băng/tay tác động, dừng vì bị S4 chặn, rơi vì kẹp mở); thêm kiểm tra va chạm động/kẹt bóng (R-C1, R-C8); nếu giữ kịch bản thời gian thì phải chứng minh bằng kiểm tra va chạm/kẹt độc lập (quét vị trí bóng theo từng khung hình, bóng không xuyên vách, không xuyên nhau). Trình diễn theo checklist tương tác 14 điểm (C-THU-01–06, C-THA-01–06, C-TIME-01–02) trong báo cáo thẩm định vòng 1.
- **Tham chiếu:** §C.2, §C.5 (timeline 180 s), điều lệ hội đồng (khâu tương tác thực tế bắt buộc).

### U3-B3-P0-17 — Dầm trước C01 xuyên cụm hút C03, con lăn không quay/lắp được
- **Hiện trạng:** dầm vát trước C01 (X 0–240, Y 0–28, Z 56–66) chắn ngang đúng chỗ con lăn: con lăn lõi Ø40 + 8 cánh gạt quét tới **Ø48** (không phải Ø44 như §C.3), đỉnh Z≈70 giao dầm; 2 gối đỡ trục và dây đai M3 cũng xuyên dầm.
- **Cách sửa:** dời/hạ dầm vát hoặc dời cụm con lăn sao cho con lăn quay tự do (quét Ø44 đúng §C.3) không chạm dầm/gối/dây đai; sửa số liệu con lăn cho nhất quán (lõi Ø40 trong code vs `thicknessMm` khai "lõi Ø34 + lớp bám 5 mm" — chốt một số duy nhất).
- **Tham chiếu:** §C.3 (con lăn Ø44, trục Y=15 Z=46); §7.1(1).

### U3-B3-P0-18 — Hình học cua U C05 không khớp, đường bóng bị chặn đứng
- **Hiện trạng:** sàn cua `rotateX(+π/2)` chìa về sau Y 230–278 (vượt khung Y=260), xuyên tường sau C01 (Y 250–260) và trụ trái C07; tường cua `rotateX(−π/2)` (ngược dấu) chìa về trước Y 178–230, vành khuyên r 47–52 cắt ngang làn 1 tại ~(108, 193) và làn 2 tại ~(182, 193), cao Z 60–108 đúng chỗ bóng chạy — bóng không thể qua được.
- **Cách sửa:** sửa hình học cua U (sàn và tường cùng chiều, không xuyên tường/trụ, không chắn đường bóng); **bán kính cua thì đội ý tưởng chốt trước** (dời 2 làn ra xa để được R~40, hoặc chấp nhận R=25 và sửa §C.3 + R-C8) — studio không được tự chọn, chờ ông chủ/đội ý tưởng quyết rồi mới sửa.
- **Tham chiếu:** §C.3 (băng racetrack); R-C8; §C.7 V-C3 (20 bóng qua cua, kẹt 0).

## B. LỖI P1 — SỬA TRONG VÒNG NÀY (24 lỗi)

### U3-B3-P1-01 — Cua U dựng R≈25–26 mm thay vì ~40 mm; brief tự mâu thuẫn
- Sàn cua vành khuyên R4–R48 → đường tâm ~26 mm; đường bóng dùng R=25. Nguyên nhân: làn 1/2 cách nhau 50 mm nên R bắt buộc = 25. **Chờ đội ý tưởng chốt** (dời làn ra xa để R~40, hoặc chấp nhận R=25 và sửa §C.3 + R-C8) — không tự chọn. Tham chiếu: §C.3, R-C8.

### U3-B3-P1-02 — Khe trượt tay vượt giới hạn §7.3 (≤0,5 mm/bên)
- Dựng hở 1,1–2,4 mm/bên (ống đoạn 1 trong 35,6×29,6; đoạn 2 ngoài 32×26; đoạn 3 ngoài 22×18). Sửa: tăng kích thước ống trong hoặc thêm đệm trượt/PTFE cho khe ≤0,5 mm/bên; thử mẫu in thật (độ trượt/kẹt, không chỉ đo võng V-C6). Tham chiếu: §7.3, R-C3.

### U3-B3-P1-03 — Bảng kiểm R01 không phải số đo từ mô hình
- Cao cất bảng ghi 450 mm nhưng hình học thực ~285 mm; dài cất ghi 260 mm nhưng thực ~270–287 mm; cao cờ bảng audit ~310 mm nhưng hàm live tính 450 mm — hai chỗ trong cùng file mâu thuẫn nhau. Sửa: đo bounding box thật của mô hình 3D ở từng tư thế (kể cả ngón kẹp, cờ, bánh xe) rồi ghi số đo + biên; thống nhất 1 con số chiều cao giữa bảng audit và hàm live; vẽ lại hộp R01 đúng 300×300×850. Tham chiếu: §7.1(5).

### U3-B3-P1-04 — Hành vi duỗi tay/chồng lấn/góc S2/liên động trong app chạy chưa kiểm chứng được; code trên git có thể cũ hơn workspace
- Sửa: push code mới nhất lên repo (xem Bước 0); trình diễn trên preview: kéo slider L 185→460 mm và góc −35°…+15°, thấy 3 đoạn trượt không kẹt, chồng lấn ≥40 mm/khớp ở mọi mức duỗi; 7 tư thế §C.3 đều tới đúng đầu tay (Y, Z) trong bảng. Tham chiếu: §C.3.

### U3-B3-P1-05 — Vị trí thả cờ không trúng lỗ
- Đế cờ ở tư thế cờ tại Y=−245,6/Z=221,9, lệch 46 mm qua tâm lỗ (Y=−200, Z=160) và 62 mm trên miệng lỗ; cờ rơi sẽ qua cả mép trước bệ đỉnh (Y=−240). Sửa: tính lại độ treo cờ (offset dưới trục tay / L tư thế cờ) sao cho đế cờ ở đúng trên miệng lỗ khi thả; trình diễn cắm cờ 5/5 lần lọt lỗ (V-30). Tham chiếu: §C.3, §C.7 V-30.

### U3-B3-P1-06 — Trình tự lắp 7 bước chỉ là văn bản trong code, chưa kiểm chứng khi chạy
- Sửa: mở được drawer 7 bước trên preview, bấm từng bước highlight đúng mảnh trên mô hình 3D; bổ sung danh sách dụng cụ từng bước; tách bước 6 thành từng đoạn tay riêng (C09, C10, C11, C12); gắn từng ốc vào từng lỗ. Tham chiếu: §7.1.

### U3-B3-P1-07 — Khối lượng tay + kẹp 560 g chỉ là số dự toán, chưa cân thật (V-C8)
- Sửa: cân tay + kẹp thật (V-C8); tính lại mô-men S2 với khối lượng thật; bỏ kết luận "đạt V-C8!" trong ghi chú C12 cho tới khi cân xong. Nếu nặng hơn 0,70 kg thì tăng giảm tốc lên 5:1 hoặc khoét nhẹ tay. Tham chiếu: §C.6, §C.7 V-C8.

### U3-B3-P1-08 — Gá mạch rãnh trượt ±15 mm chưa xác định được rãnh có trong mô hình 3D không
- Sửa: chứng minh bằng hình ảnh rãnh trượt + số đo rãnh 30 mm trong mô hình 3D (không chỉ chuỗi mô tả); không khoan lỗ cố định trước V-1. Tham chiếu: §7.2, §C.7 V-1.

### U3-B3-P1-09 — S4 mở trong khi tay đang ở trong trạm (ngược §C.2(e))
- Pha 3 `targetGate = 1` suốt lúc tay ở L=204/−31° đang gắp. Sửa: S4 KHÔNG bao giờ mở khi tay đang ở trong trạm; S4 chỉ mở ~1 s cho đúng 1 bóng tiếp theo vào trạm rồi đóng lại. Tham chiếu: §C.2(e).

### U3-B3-P1-10 — Timeline 180 s không có cơ sở trong mô phỏng
- Vòng lặp 24 s, không có đồng hồ 180 s; các pha không khớp timeline §C.5. Sửa: thêm đồng hồ 180 s hiển thị; chạy trọn chuỗi theo timeline §C.5 (cờ 20 s + hút lượt 1 30 s + đặt 8 bóng 25 s + về đống 10 s + hút lượt 2 30 s + đặt lượt 2 25 s + đệm 40 s), đủ lượt 1 (cờ + 5 cam + 3 xanh = 95đ robot). Tham chiếu: §C.5.

### U3-B3-P1-11 — Nhịp băng trong kịch bản lệch với đường đua
- Bóng hết 1 vòng ~13 s trong khi pha hút chỉ 5 s; brief tính ~2,5 s/vòng. Sửa: khớp nhịp băng với đường đua (đường đi ~500 mm, tốc độ băng ~0,2 m/s) sao cho bóng vào ở pha hút tới được trạm chờ trong cùng lượt hút. Tham chiếu: §C.2(c).

### U3-B3-P1-12 — Tỉ lệ 1 unit = 100 mm, không phải 1 unit = 1 mm
- `MM = 0.01` trong `geometryBuilders.ts`. Sửa: đổi `MM` về 1.0 (1 unit = 1 mm) hoặc chứng minh mọi số đo hiển thị đều qua hàm đổi mm và đo thử 3 kích thước đã biết trên mô hình khớp brief. Tham chiếu: `HUONG_DAN_GG_STUDIO.md` §2.

### U3-B3-P1-13 — Kích thước bao khai báo (`dimensionsMm`) sai 14/14 module
- Số drawer hiển thị cho học sinh là số viết tay, không đo từ hình học (C01 cao lệch 20, C02 dài lệch 52, C05 cả 3 trục, C13 rộng 30 vs thực 89 do lá cờ…). Sửa: `dimensionsMm` của 14 module phải bằng hộp bao đo từ `geometryBuilders.ts` (sai số ≤1 mm); khối lượng `massG` tính từ thể tích × khối lượng riêng, không khai tay. Tham chiếu: §7.1(2).

### U3-B3-P1-14 — Tay thò thụt không trượt được: rack/pinion/puli/cáp đoạn 2 xuyên vách đoạn 1
- Rack (X 166–174, Z 222,5–227,5) và pinon S1 xuyên tấm trên đoạn 1 (Z 224,8–228); 2 puli + cáp xuyên vách phải đoạn 1 (X 187,2–190,4). Sửa: khoét rãnh trên đoạn 1 cho rack/pinion và chừa khe cho puli/cáp, nếu không tay kẹt cứng khi thò/thụt. Tham chiếu: §C.3.

### U3-B3-P1-15 — Cổ tay hạ 25 mm xuyên đáy đoạn 1 + đoạn 2 khi cất
- `dropNeck` (X 157–183, Z 180–212, Y 52–66) đâm qua đáy đoạn 2 (Z 197–199,6) và đáy đoạn 1 (Z 192–195,2) ở Y 55–66. Sửa: chừa chỗ cho cổ tay khi cất (khoét đáy hoặc dời vị trí cất của đoạn 3) sao cho cổ tay không xuyên đáy ở mọi mức duỗi. Tham chiếu: §C.3.

### U3-B3-P1-16 — Servo S1 xuyên trụ trái C07; servo S2 xuyên trụ phải C07
- S1 (tâm X=148) giao trụ trái (X 131–141, Y 207–213, Z 226–238); S2 (tâm X=194) giao trụ phải (X 199–209, Y 220,8–261, Z 165–185); mặt bích S2 chìa sau tới Y=268,3. Sửa: dời S1 về tâm X=170 (khe giữa hai trụ chỉ 58 mm, X 141–199); dời/chỉnh S2 và mặt bích cho khỏi trụ phải và khỏi vượt khung Y=260. Tham chiếu: §C.3 (đế tay 170, 235, 210).

### U3-B3-P1-17 — Motor M4 xuyên trụ phải C07; giằng chéo cắt nắp mica
- Thân TT + vỏ động cơ (X 203–225, Z 59–77, Y 170–240) giao trụ phải (X 199–209, Y 207–240, Z 59–77). Sửa: dời motor M4 hoặc dời trụ phải cho khỏi xuyên nhau; kiểm tra giằng chéo C07 cắt nắp mica C05 (Z 106–110, Y≈170–176) bằng mắt trên preview. Tham chiếu: §C.4 (cổng M4).

### U3-B3-P1-18 — 4 puli dẫn động băng tải xuyên sàn bụng / dốc / trạm chờ
- Cả 4 puli Ø20 (tâm Z=50, Z 40–60) đâm qua tấm nằm ngang ở Z 46–56. Sửa: khoét lỗ trên sàn cho puli (ghi rõ vị trí + kích thước lỗ trên bản vẽ cắt laser) hoặc dời puli xuống dưới mặt sàn. Tham chiếu: §C.3 (băng Z=60).

### U3-B3-P1-19 — Cột cờ không chạm má kẹp, cờ "lơ lửng" trong tay
- Má kẹp X 149–155/185–191, cột cờ X 165–175, hở ~10 mm mỗi bên; đế cờ treo lơ lửng. Sửa: dời cụm cờ vào đúng rãnh V Ø10 hoặc khép hàm kẹp cho tới khi má chạm cột; ở tư thế cất, cột cờ chạm cả 2 má kẹp, đế không lơ lửng. Tham chiếu: §C.3 (cờ kẹp trong tay từ lúc setup).

### U3-B3-P1-20 — Cụm dốc C04 cắt con lăn C03 và sàn sau C01
- Tường dốc + cánh phễu cắt qua trụ con lăn (Y≈15–35, Z≈24–45); mặt dốc + tường dốc cắt mép trước sàn sau (Y≈117–127, sâu ~4 mm); đầu trước mặt dốc chìm ~3 mm dưới mặt sàn (Z≈−3). Sửa: chỉnh tường/cánh phễu và mặt dốc cho khỏi cắt con lăn và sàn; đầu dốc ngang mặt sàn (Z=0). Tham chiếu: §C.3 (dốc Y 25–130, Z 0→60).

### U3-B3-P1-21 — Trụ sau C07 xuyên tường sau C01; kẹp gá motor xuyên sàn; trục con lăn xuyên má (chưa có lỗ)
- Trụ tháp (Y 207–261) xuyên tường sau (Y 250–260) ở Z 56–112, chìa sau tới Y=261; kẹp gá TT đội lên sàn C01 ở Z 46–51,5; trục thép con lăn Ø6 xuyên 2 má trước C01 mà vách vẫn đặc. Sửa: dời trụ/kẹp/trục cho khỏi xuyên nhau; chỗ nào xuyên có chủ đích (trục qua má) thì vẽ lỗ ổ trục thật trong mô hình. Tham chiếu: §7.1(1).

### U3-B3-P1-22 — Phân rã/lắp lại chưa kiểm chứng được khi chạy
- Slider + nút + phím Space có trong code nhưng chưa từng kéo thử hay bấm "Lắp lại". Sửa: trình diễn kéo thanh trượt phân rã qua ít nhất 3 mức (0% → 50% → 100%) và bấm "Lắp lại" để lắp về; quay video màn hình ghi lại 14 cụm tách rời và lắp lại đúng vị trí; offset phân rã không đẩy chi tiết xuống dưới mặt sàn. Tham chiếu: §7.1(1).

### U3-B3-P1-23 — Bấm từng mảnh chưa kiểm chứng được khi chạy
- Raycast + drawer 4 tab có trong code nhưng chưa từng bấm mảnh nào trên preview. Sửa: trình diễn bấm vào từng mảnh (tất cả 14 mảnh, không chọn mẫu) phải hiện: mã mảnh, vật liệu, độ dày, kích thước thật (mm), khối lượng, tham chiếu §C.3; không mảnh nào "chưa rõ vật liệu". Tham chiếu: §7.1(2).

### U3-B3-P1-24 — Xuyên nhau ở vị trí trung gian khi phân rã (25%/50%/75%) chưa xác định được
- Preview kẹt; code không có kiểm tra va chạm (chỉ có raycast để chọn mảnh). Sửa: quét va chạm ở ít nhất 3 mức phân rã trung gian (25%/50%/75%) và ở các tư thế tay (cất / trạm chờ / R3 / cắm cờ) bằng script độc lập (không miễn trừ), liệt kê số cặp kiểm tra + số cặp xuyên nhau = 0. Tham chiếu: §7.1(1); bài học v2 (43 cặp xuyên nhau chỉ lộ ở vị trí trung gian).

## C. LỖI P2 — SỬA KHI THUẬN TIỆN (17 lỗi)

| Mã | Nội dung | Cách sửa |
|---|---|---|
| U3-B3-P2-01 | L/góc các tư thế không tái tạo đúng đầu tay Z của bảng brief (cờ Z 294,3 vs 290, +4,3 mm; R2 −2,7 mm; R3 −1,3 mm); `POSE_PRESETS` và `computeLiveR01` mâu thuẫn nhau trong cùng file | Chốt một bộ số duy nhất (L/góc/đầu tay khớp nhau 100%; góc cờ cần +10,4° mới đúng Z=290) |
| U3-B3-P2-02 | Tiết diện ống tay đoạn 1 có ba số khác nhau (38×34/dày 2,8; 46×48; dựng 42×36/dày 3,2) | Sửa cho một số duy nhất |
| U3-B3-P2-03 | Gối trục con lăn đặt X=16/224 thay vì X=20/220; khối gối lấn 2 mm mỗi bên vào cửa hút; trục con lăn dài 224 mm | Dời gối trục về X=20/220 |
| U3-B3-P2-04 | 2 bóng hàng đợi cùng lúc trong cua U; cua chỉ chứa ~2 bóng nên không còn "≥1 khoảng trống ở cua U" | Xác nhận cách hiểu "khoảng trống" rồi chừa 1 ô trống ở cua trong bố cục hàng đợi |
| U3-B3-P2-05 | Tên app trong Studio vẫn "Untitled" | Đặt tên app đúng "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt" |
| U3-B3-P2-06 | Hộp R01 vẽ trong mô hình không khớp số brief và không chứa được robot ở tư thế cờ (hộp cất 300×460×300 vs brief cao 450 vs thực ~285; comment ghi 480; hộp vươn tới Y=−240 nhưng ngón kẹp tới Y=−257,8) | Vẽ lại hộp R01 đúng 300×300×850, chứa được robot ở mọi tư thế |
| U3-B3-P2-07 | Ống tay đoạn 3 (C11) vẽ bằng vật liệu Formex trong khi dữ liệu module ghi PETG | Đổi vật liệu hiển thị ống đoạn 3 sang PETG |
| U3-B3-P2-08 | C01 ghi "Kerf laser 0,15 mm; khe lắp ±0,20 mm" chỉ là chuỗi mô tả, chưa có mẫu cắt thử | Đo kerf/khe lắp trên máy laser thật rồi ghi số đo |
| U3-B3-P2-09 | Chưa ghi khổ máy in 3D tối thiểu / hướng in / support cho ống tay 180 mm và bánh răng Z12/Z48 mô-đun 1,25 | Bổ sung hướng in/support/khổ máy tối thiểu cho từng chi tiết PETG |
| U3-B3-P2-10 | Tên tab "Modules & BOM" gây hiểu nhầm (tab không chứa BOM) | Đổi tên tab hoặc bổ sung BOM thật có giá + nút xuất CSV/JSON |
| U3-B3-P2-11 | Cắm cờ chỉ là đổi trạng thái hiển thị tức thời, không có chuyển động rơi 45 mm, không kiểm tra lệch tâm ±7,5 mm | Làm chuyển động rơi cờ 45 mm vào lỗ Ø45 trong mô phỏng; kiểm tra 5/5 lần lọt lỗ (V-30) |
| U3-B3-P2-12 | Nguyên nhân preview kẹt chưa xác định được | Studio tự chẩn đoán và báo nguyên nhân khi sửa xong preview |
| U3-B3-P2-13 | Khối lượng `massG` chỉ là số khai tay, không tính từ thể tích × khối lượng riêng | Tính khối lượng từ thể tích × khối lượng riêng vật liệu |
| U3-B3-P2-14 | Một số `explodeOffset` đẩy chi tiết xuống dưới mặt sàn ở phân rã 100% (C01 xuống Z −51; C02 xuống Z −35; C03 xuống Z −3) | Sửa dấu/hướng offset phân rã, kiểm chứng bằng mắt |
| U3-B3-P2-15 | Va chạm nhỏ ở mép: khay điện C14 chạm mép nắp mica C05 ~1 mm; lá cờ chìa tới X=244; nắp hộp số C08 chìa sau tới Y=263 | Dời các chi tiết cho khỏi chạm/vượt mép |
| U3-B3-P2-16 | Số liệu con lăn vênh nhau: lõi Ø40 trong code vs `thicknessMm` khai "lõi Ø34 + lớp bám 5 mm" | Chốt một số duy nhất cho lõi + lớp bám con lăn |
| U3-B3-P2-17 | Cảnh báo "This app is from another developer…" và ghi chú "User declined paid API key setup" | Ghi nhận, không ảnh hưởng mô hình 3D |

## D. HỒ SƠ PHẢI GIAO KHI SỬA XONG (để học sinh phân rõ + chế tạo thật)

1. Preview chạy được (không kẹt quá 10 giây), mô hình đúng Mẫu C, tên app đúng.
2. Mô hình 3D phân rã được từng cụm/mảnh; bấm từng mảnh hiện mã + vật liệu + độ dày + kích thước thật (mm) + khối lượng + tham chiếu §C.3; tỉ lệ 1 unit = 1 mm; không xuyên nhau ở vị trí lắp ráp (= 0 cặp, quét bằng script độc lập) và ở 3 mức phân rã trung gian 25%/50%/75%.
3. Bản vẽ cắt laser DXF/SVG cho mọi mảnh phẳng (Formex 10 mm / mica 5 mm), kèm tọa độ lỗ bắt ốc M3, dung sai cắt ±0,5 mm, ghi chú lắp ráp từng tấm.
4. File STL cho mọi chi tiết PETG + danh sách chi tiết PETG đầy đủ.
5. BOM có giá thật (từng mảnh/vật tư + số lượng + kích thước + ốc M3 + đơn giá + tổng tiền) + nút xuất CSV/JSON.
6. Bảng kiểm R01 đo từ mô hình thật ở mọi tư thế (số đo + biên an toàn từng tư thế) + bảng cổng (đúng 4 TT + 5 servo, S5 dự phòng).
7. Trình tự lắp 7 bước đã kiểm chứng khi chạy (bấm từng bước highlight đúng mảnh), kèm danh sách dụng cụ từng bước.
8. Mô phỏng tương tác chạy được đủ chuỗi (hút → truyền → phân loại → tay → vào khu → cắm cờ) trong 180 s theo checklist tương tác 14 điểm; video mô phỏng kèm theo.
9. Số đo thật 4 gate P0 (V-29, V-1, V-C1, V-C2) với kết quả đạt.
10. Push toàn bộ code + file giao lên repo `fanroc-bot3` (không để file chỉ nằm trong workspace Studio).

## LỆNH NGẮN — ÔNG CHỦ DÁN VÀO PHIÊN STUDIO BOT 3

> **LƯU Ý CHO ÔNG CHỦ:** workspace của Studio có thể chưa đồng bộ repo — phải **đính kèm 3 file** vào phiên Studio thì studio mới đọc được: file lệnh này (`docs/lenh-cai-tien-01.md`) + `docs/concepts_3_mau.md` + `docs/HUONG_DAN_GG_STUDIO.md`. Chỉ đẩy lên git là không đủ.

```
Đọc file lệnh cải tiến tôi đính kèm (docs/lenh-cai-tien-01.md) và 2 file brief
đính kèm (docs/concepts_3_mau.md §C + §7, docs/HUONG_DAN_GG_STUDIO.md) rồi
làm theo từng mục: sửa preview cho chạy được, sửa R01 tư thế cắm cờ
(517,8 mm vượt 500 mm — đo tới mặt trước nhất kể cả 60 mm ngón kẹp, thêm
liên động L-theo-góc), sửa hộp giảm tốc S2 về 4:1 và vị trí TCS3200
(15 ±2 mm, nhìn ngang), sửa hình học cua U và hết các cặp xuyên nhau
ở tư thế cất, thay mô phỏng kịch bản-thời-gian bằng mô phỏng tương tác
vật lý thật đủ chuỗi hút → truyền → tay → vào khu → cắm cờ trong 180 s,
kèm đủ hồ sơ chế tạo (bản vẽ laser DXF/SVG, file STL, BOM có giá thật,
bảng R01, bảng cổng). Đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2) trước
khi cắt laser/in 3D. Sửa xong commit + push lên repo fanroc-bot3.
```
