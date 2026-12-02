# Hội đồng thẩm định 3 bot FANROC — Điều lệ hoạt động

- **Ngày thành lập:** 01/12/2026. **Người thành lập:** Lê (ông chủ).
  **Chủ trì:** Mi na — kiểm soát tiến độ, tổng hợp kết quả, báo cáo ông chủ,
  mở Issue lệnh cải tiến.
- **Đối tượng thẩm định:** mô hình 3D + tài liệu bên giao trên 3 repo
  (Bot 1: fanroc-bot2, Bot 2: fanroc-botclb, Bot 3: fanroc-bot3 — đổi từ
  fanroc-bot ngày 01/12/2026 theo yêu cầu ông chủ; bản đồ chỉnh lại ngày
  02/12/2026 theo dặn của ông chủ: đừng quan tâm tên repo, Bot 1 =
  fanroc-bot2, Bot 2 = fanroc-botclb), đối chiếu
  brief `docs/concepts_3_mau.md` (§A/B/C + §7) và ràng buộc
  `docs/HUONG_DAN_GG_STUDIO.md`.
- **Trạng thái:** đã thành lập; vòng 1 đã thẩm định Bot 1 và Bot 2 ngày
  01/12/2026 (cả 2 CHƯA ĐẠT), Bot 3 đang build, chờ vòng 2.

## Quy tắc tên bot trong lệnh cải tiến (ông chủ dặn 01/12/2026)

- Mỗi file lệnh cải tiến PHẢI ghi rõ tên bot: tên app trong Studio + repo +
  tài khoản Studio + mẫu (A/B/C) mà bot đó làm.
- Trước khi phát lệnh cải tiến, Mi na phải đối chiếu tên bot trong lệnh với
  đúng app/repo/tài khoản đã kiểm tra. Nếu tên không khớp, hoặc nghi nhầm
  bot (ví dụ mẫu gán cho bot chưa được ông chủ xác nhận), thì DỪNG LẠI,
  phản hồi xin phép ông chủ trước — không được cải tiến khi chưa rõ đúng bot.
- Quy tắc này áp dụng cho cả 3 bot, mọi vòng sau.

## Nguyên tắc làm việc của đội ngũ (ông chủ dặn 02/12/2026)

- **Đội ngũ làm việc PHẢI có kiểm định và LUÔN nghiên cứu để có sản phẩm hiệu quả nhất, chi tiết vào.**
- **Kiểm định độc lập mọi bản giao:** 7 chuyên viên, mỗi người 1 mặt, đọc trực tiếp file và tự tính/kiểm tra lại — KHÔNG tin mù con số bên giao tự báo (bài học v2/v3). Kiểm cả đường đi (không chỉ đích), quét mịn (không chỉ lấy mẫu thưa), chạy lại script kiểm chứng bằng tay.
- **Nghiên cứu TRƯỚC mỗi vòng lệnh cải tiến:** agent nghiên cứu chạy trước mỗi vòng (xem `agent-nghien-cuu-cai-tien.md`), qua đủ 8 cổng CG-1..CG-8, so sánh các phương án, chọn phương án hiệu quả nhất, chi tiết số đo/cách đo/tiêu chí đạt. Không bịa số — số nào chưa đo thật thì ghi rõ "chưa đo — phải đo thật".
- **Chuẩn đưa lên trang web 3 bot (ông chủ dặn 02/12/2026):** sản phẩm phải đúng với thực tế, từng mảnh ghép phải chế tạo được trong thực tế, hoạt động đúng luật vật lý và tương tác đúng với môi trường; bánh răng chính xác đến từng mm và từng tỷ số truyền (tính từ số răng/module thật); bố trí động cơ servo phải thực (vị trí gắn, stall so với tải, giới hạn quay, đi dây). Không bot nào được đưa lên web khi chưa qua đủ cổng kiểm.
- **Quy trình mỗi vòng:** bên giao hoàn thành → hội đồng thẩm định độc lập (7 mặt) → agent nghiên cứu (tìm cách sửa khả thi nhất, chi tiết) → Mi na viết lệnh cải tiến từ kết quả nghiên cứu → nhóm agent xây dựng sửa → hội đồng thẩm định lại cho tới khi ĐẠT.

## 7 mặt thẩm định (mỗi mặt 1 chuyên viên độc lập)

| # | Mặt | Chuyên viên kiểm tra gì | Căn cứ |
|---|---|---|---|
| 1 | **Tuân thủ brief (thông số)** | Đối chiếu từng thông số giao với bộ số brief đã chốt (§A/B/C.3): bao hình, tầm với tay, góc làm việc, mô-men, ngân sách cổng, điểm mục tiêu | `concepts_3_mau.md` §A/B/C.3, §5, §6 |
| 2 | **Tuân thủ luật V4 (ràng buộc cứng)** | R01 lúc cất VÀ lúc vươn (cả tư thế mở rộng), vật liệu, số cổng, không linh kiện cấm (LEGO/VEX/REV), bóng Ø40 không hư, không trèo núi (P12) | Luật V4, `HUONG_DAN_GG_STUDIO.md` §3 |
| 3 | **Khả thi chế tạo (học sinh tự làm)** | Tấm Formex 10 mm / mica 5 mm cắt laser, chi tiết PETG in 3D, ốc M3; lỗ bắt phải khớp nhau, dung sai đủ, thứ tự lắp được, không có chi tiết "không thể cắt/lắp" | `HUONG_DAN_GG_STUDIO.md` §3–§4, bài học v1–v3 |
| 4 | **Vận hành (mô phỏng chạy thật)** | Chuỗi hút → truyền → tay → vào khu chạy trọn vẹn trong video mô phỏng; trong 180 s; không kẹt, không rơi bóng, không va chạm giữa các cơ cấu khi chạy | Brief từng mẫu (§A/B/C.5 timeline), luật V4 |
| 5 | **Chất lượng mô hình 3D (tương tác + số liệu)** | Phân rã/lắp lại được, bấm từng mảnh xem đúng vật liệu + độ dày + kích thước, đúng tỉ lệ 1 unit = 1 mm, không xuyên nhau ở vị trí lắp ráp VÀ vị trí trung gian khi phân rã | `HUONG_DAN_GG_STUDIO.md` §2, bài học v2 (bbcheck báo giả) |
| 6 | **Tối ưu vật liệu và kiến trúc** | Bot chắc chắn nhưng ít vật liệu: khung chịu lực đủ cho tải làm việc (tay vươn, leo, va chạm nhẹ) mà không thừa tấm/dầm; không dùng tấm dày nơi tấm mỏng đủ, không dùng 2 lớp nơi 1 lớp đủ; các mảnh gia cường đặt đúng chỗ chịu lực (gối tay, chân đế, khớp xoay); tổng khối lượng và chi phí vật liệu ghi rõ, so với brief | Brief từng mẫu, Lệnh 02 (bảng mảnh), thẩm định môi trường 02/12 (trọng lực/ma sát/không gian) |
| 7 | **Hệ thống truyền động và di chuyển** | Bánh xe + động cơ TT + bánh răng/dây đai: đủ mô-men kéo tải thật (kể cả khi tay vươn xa, leo), đủ tốc độ chạy sân trong 180 s; bánh không trượt trên sân EVA, không kẹt khi quay/chuyển hướng; bố trí động cơ không va khung, dây/cáp không vướng cơ cấu; kiểm tra dừng/khóa khi cần (giữ vị trí leo, giữ tay); bánh răng chính xác từng mm và từng tỷ số truyền (tính từ số răng/module thật); bố trí servo phải thực (vị trí gắn, stall so với tải, giới hạn quay, đi dây) | Brief từng mẫu, luật V4 (R01 di chuyển, RC01), thẩm định môi trường 02/12 |

- **Mặt 6–7 do ông chủ thêm ngày 02/12/2026**, áp dụng từ vòng 2 trở đi.
  Verdict chung mỗi bot: ĐẠT chỉ khi cả 7 mặt ĐẠT hoặc ĐẠT CÓ ĐIỀU KIỆN
  và P0 = 0.

## Thẩm định riêng cơ chế thu bóng và thả bóng (theo từng bot)

Mỗi bot có cách thu và thả khác nhau nên hội đồng chấm thu và thả RIÊNG
BIỆT: một bot có thể thu ĐẠT nhưng thả CHƯA ĐẠT (hoặc ngược lại). Lỗi P0 ở
một trong hai khâu = bot CHƯA ĐẠT.

### Mẫu A — Băng nghiêng + tay 2 bậc (Bot 1)

- **Thu:** con lăn trước hút bóng → băng nghiêng 35–40° (Z40→280).
- **Thả:** tay 2 bậc (2-DOF MG996R) gắp/thả bóng vào rãnh; TCS3200 + cửa
  chuyển hướng, dừng-đọc 0,5 s.
- **Điểm kiểm tra tương tác:** bóng chuyển con lăn→băng có kẹt không; bóng
  có lăn ngược khi băng dừng không; tay gắp có trượt bóng Ø40 không; cửa
  chuyển hướng có kẹt không.

### Mẫu B — Vít tải đứng + tháp xoay (Bot 2)

- **Thu:** hút bên hông → vít tải đứng Ø50 trong ống Ø56 đưa bóng lên Z~300.
- **Thả:** tháp xoay ±180° + tay 1-DOF + cốc nhả; nắp lật + khay 2 ngăn
  phân loại; TCS3200.
- **Điểm kiểm tra tương tác:** bóng có kẹt trong ống vít không (khe hở
  3 mm/bên); vít có làm xước bóng không; tháp xoay 180° có va khung không;
  cốc nhả có rơi đúng rãnh không; bước lấy cờ đã có chưa.

### Mẫu C — Hút gầm + băng ngang + tay thò thụt (Bot 3)

- **Thu:** khe hút gầm 46 mm + con lăn Ø44 → băng ngang dạng đường đua Z=60.
- **Thả:** tay thò thụt 3 đoạn (vươn tối đa 460 mm) + khớp nghiêng + kẹp
  (gripper) đặt bóng vào rãnh/lỗ cờ; phân loại bằng phần mềm FIFO,
  1 TCS3200.
- **Điểm kiểm tra tương tác:** bóng có kẹt ở khe gầm không (R-C1); đọc màu
  khi băng chạy có đúng không (R-C2); tay vươn xa có rung/lệch không; kẹp
  có trượt bóng không; bóng có lăn khỏi băng khi rẽ không.

## Khâu thẩm định tương tác thực tế (bắt buộc, không thay bằng đọc số liệu)

Khâu này nằm trong bước 2 của quy trình, do chuyên viên mặt 4 chủ trì,
các chuyên viên mặt 1–3 hỗ trợ đối chiếu số liệu.

- Chuyên viên mặt 4 PHẢI chạy mô phỏng tương tác và xem bóng di chuyển thật
  qua toàn bộ chuỗi thu → truyền → thả — không được chỉ đọc thông số tĩnh
  hay xem video quay sẵn của studio.
- Kiểm tra từng điểm chuyển tiếp (handoff) giữa hai cơ cấu: bóng có kẹt,
  rơi, trượt không.
- Kiểm tra va chạm động: các cơ cấu có va nhau khi đang chạy không (tay
  quay, tháp xoay, băng chạy).
- Kiểm tra độ chính xác thả: bóng rơi đúng rãnh mục tiêu không, có lăn ra
  ngoài không.
- Kiểm tra trong giới hạn 180 s: đủ thời gian cho chuỗi thu–thả không.
- Nếu bên giao chưa giao mô phỏng chạy được (chỉ có mô hình tĩnh) → mặt 4
  ghi CHƯA ĐẠT, ghi rõ "chưa có mô phỏng tương tác để thẩm định", không
  chấm đậu dựa trên số liệu tĩnh.

## Thang lỗi và verdict

- **P0 — chặn:** sai bộ số brief, vi phạm ràng buộc cứng, cơ cấu không chạy
  được, không lắp/chế tạo được. Còn P0 = CHƯA ĐẠT, phải sửa mới được duyệt.
- **P1 — nặng:** lệch đáng kể nhưng có đường sửa rõ (ví dụ biên R01 < 2 mm,
  mô-men sát giới hạn, timeline căng).
- **P2 — nhỏ:** ghi chú, sửa khi thuận tiện (đặt tên, ghi chú thiếu, hiển thị).
- **Verdict mỗi mặt:** ĐẠT / ĐẠT CÓ ĐIỀU KIỆN / CHƯA ĐẠT.
  **Verdict chung mỗi bot:** ĐẠT chỉ khi cả 7 mặt ĐẠT hoặc ĐẠT CÓ ĐIỀU KIỆN
  và P0 = 0.

## Quy trình mỗi vòng thẩm định

1. Nhóm agent xây dựng giao mô hình + hồ sơ lên repo của bot (GG Studio không chạy được nữa từ 02/12/2026) → Mi na đọc commit và file giao.
   **Chỉ thẩm định lại khi bên giao xong (đã áp dụng hết lệnh cải tiến vòng trước và commit + push) — ông chủ dặn 02/12/2026: đợi bên giao hoàn
   thành rồi mới thẩm định lại, không thẩm định giữa chừng.**
2. 7 chuyên viên làm việc độc lập, mỗi người 1 mặt, đọc trực tiếp file
   trong repo và tự tính/kiểm tra lại — KHÔNG tin mù con số bên giao tự báo
   (bài học v2: script tự kiểm chứng báo giả; v3: 59 vi phạm chỉ lộ khi
   quét độc lập, kể cả vị trí trung gian của thanh phân rã).
3. Mi na tổng hợp: bảng P0/P1/P2, verdict từng mặt, verdict chung.
4. Báo ông chủ. Nếu CHƯA ĐẠT: agent nghiên cứu chạy trước (tìm cách sửa khả thi nhất, chi tiết, qua 8 cổng CG-1..CG-8), rồi Mi na viết file lệnh cải tiến
   (`docs/lenh-cai-tien-NN.md`, ghi rõ thông số lệch, yêu cầu sửa, hạn sửa)
   từ kết quả nghiên cứu và đẩy thẳng lên git repo của bot đó, đồng thời ghi vào không gian quản
   lý (mục Lệnh cải tiến). Không cần mở Issue, vì bên giao đọc file trong repo chắc chắn hơn đọc Issue.
5. Nhóm agent xây dựng sửa theo lệnh cải tiến và giao lại → hội đồng thẩm định vòng tiếp theo cho tới khi ĐẠT.

## Bài học v1–v3 áp dụng thẳng vào hội đồng này

- Đường cấp bóng phải liên tục, không kẹt (v1 không có đường cấp; v3 bóng
  nằm sau pít-tông nên không nạp được).
- Cơ cấu quay/kéo không được kẹt vào cụm servo (v2 nòng chỉ xoay 0–12°).
- Cờ phải có TRUYỀN ĐỘNG thật (v2 ray cờ không có động cơ nên không bao giờ
  tới được lỗ).
- Tời leo tính theo mô-men LÀM VIỆC, có chốt khóa suốt hành trình.
- Kiểm chứng hộp bao phải quét cả vị trí trung gian, không miễn trừ blanket;
  kiểm tra R01 cả ở tư thế vươn ra, không chỉ lúc cất.
