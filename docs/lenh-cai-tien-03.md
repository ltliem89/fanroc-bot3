# LỆNH CẢI TIẾN 03 — BOT 3 / MẪU C: SỬA LỖI VÒNG 2 (KIỂM CHỨNG ĐỘC LẬP) + MÔ PHỎNG TƯƠNG TÁC THẬT

- **Bot:** Bot 3 — Mẫu C (hút gầm + băng racetrack + tay thò thụt 3 đoạn), repo `ltliem89/fanroc-bot3`, app Studio "Untitled" (metadata ghi Mẫu C), tài khoản `phuthienle722@gmail.com`.
- **Ngày lệnh:** 02/12/2026. **Người ra lệnh:** ông chủ (Lê) — hướng "tối ưu và hiện thực được", không hỏi lại.
- **Đội thực hiện:** nhóm agent Bot 3 (xây dựng + hồ sơ chế tạo + kiểm chứng độc lập). **KHÔNG push git** — Mi na kiểm chứng rồi đẩy.
- **Căn cứ:** `docs/VERIFICATION_BOT3.md` (kiểm chứng độc lập sau Lệnh 01/02: CHƯA ĐẠT 14 P0 / 30 P1 / 23 P2, 7 mặt) + `docs/BUILD_NOTES_BOT3.md` (§9 hồ sơ, §10 code Lệnh 03) + báo cáo kiểm chứng độc lập Lệnh 03 (`research_notes/fanroc-robot-design/vong2-bot3/kiem-chung-doc-lap-lenh03.md`).
- **Kết quả Lệnh 03 (đã kiểm chứng độc lập): CHƯA ĐẠT — 11 P0 / 35 P1 / 25 P2.** P0 giảm 3 (14 → 11) nhưng kiểm chứng sâu phát hiện thêm 4 P0 mới. Chi tiết §3–§4.

## 1. QUYẾT ĐỊNH ĐÃ CHỐT CỦA ÔNG CHỦ (02/12/2026 — không ai được tự đổi)

1. **Cua U: R=25, tâm cua Y≈210–213.** Sửa §C.3 + R-C8 + code theo R=25. Không dùng R≈40 (sai hình học: 2 làn tâm cách 50 mm bắt buộc R đường tâm = 25 mm). Tổng đường băng với R=25 xem §4.5 (đang mâu thuẫn, chờ chốt định nghĩa ở Lệnh 04).
2. **L cờ: MỘT định nghĩa duy nhất — L = 431 mm tính từ ĐIỂM KẸP** (lệch lỗ chỉ 0,8 mm). Số 446,7 mm (gốc cổ tay) là SAI (lệch lỗ 16,3 mm) — đã sửa mọi chỗ trong code còn dùng 446,7 làm L (không còn "446" nào trong `src/`). File Lệnh 02 giữ nguyên làm lịch sử; đính chính ghi ở đây + `BUILD_NOTES_BOT3.md`.
3. **S2 giữ 4:1 (Z48/Z12) — CHỜ đo thật V-9 (stall servo).** Nếu stall <9,4 kg·cm thì S2 bắt buộc lên 5:1. Ghi rõ điều kiện này trong code, không tự chốt 5:1 khi chưa có V-9.
4. **Không bịa số đo.** V-29/V-9/V-1/V-C1/V-C3/V-C6/V-30/V-C4/V-C8 vẫn CHƯA ĐO — giữ tham số "chưa đo — phải đo thật". **Cấm cắt laser / in 3D loạt** tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).

## 2. VIỆC ĐÃ SỬA Ở LỆNH 03 (đã kiểm chứng độc lập — xem §3)

### 2.1. Code (`src/`)

| Mã | Việc sửa | Số liệu cuối (đã kiểm chứng) |
|---|---|---|
| N-P0-01 | S1 đồng trục: pinion về đúng trục spline servo | Servo S1 → arm-local (23,34,−64); spline → (0,34,−74) = tâm pinion. Thân servo chạm mặt phẳng x=3 của pinion, không xuyên thể tích. Ăn khớp rack giữ: đáy pitch 20,25 vs đỉnh rack 20,2 (chênh 0,05 mm) |
| N-P0-02 | S2 đồng trục, giữ 4:1 | Spline → spec (X=**184,5**, Y=241, Z=172,98) = đúng trục pinion Z12. Trục nối dài 31 mm (X 187,5..218,5). Tâm cách pivot √(6²+37,02²)=37,503 mm ≈ 37,5; hướng ăn khớp −80,8°; cung răng Z48 −155°..−25° phủ được. Tuyến S2 dời +6 mm về sau (Y): servo (161,5,172,98,251), pinion (214,5,172,98,241), lỗ trụ (241,172,98). Bích servo cắt 52→40 mm. Ổ bi 606ZZ dạng vành (thay ổ đặc) → audit giảm 4 cặp c07↔c08. Hở mép vách ở −35° ≈ 0,84 mm (tính lại 2D; builder ghi 1,46 mm chưa tái hiện được — cùng kết luận "hở, mỏng") |
| N-P1-02 + P2-11 | Cờ runtime đúng điểm kẹp + rơi có chuyển động | Gốc cờ = điểm kẹp (0,−25,−(L+12)). Điểm kẹp lúc cắm (−205,33 / 264,61) — lệch lỗ CAD (−204,5) **0,83 mm**. Rơi 0,9 s tới planted (0,−73,7,−433,3); tổng rơi **49,66 mm** (19,61 mm tới miệng lỗ Z=160 + 30 mm trong lỗ) |
| N-P1-03 | Thả bóng đúng tâm rãnh | Điểm kẹp = tâm bóng. Nghiệm (tính lại độc lập, khớp `POSE_PRESETS` tới 0,05 mm): pickup 204,6/−30,0°; R1 308,2/−30,7°; R2 319,8/−15,0°; R3 356,4/−8,6°. Gờ rãnh: R1 hở 3,71 mm; R2 hở 0,62 mm; R3 hở 0,62 mm. Đáy rãnh thật Z 5/80/110 (brief cũ 15/95/130 là SAI) |
| N-P1-04 | Má kẹp xuống dưới xích đạo | `vPadBall` z −24..−14, tâm bóng z=−12 → má đã dưới xích đạo. **Nhưng xem N-P0-06 (§4.1): má vẫn xuyên bóng theo phương X + hàm kẹp quay ngược chiều** |
| P0-14 + P0-16 | Mô phỏng tương tác thật thay kịch bản-thời-gian 24 s | Bỏ vòng demo 24 s; máy trạng thái flag→intake→pickup→place→done, đồng hồ **180 s** dừng không lặp. Bóng có trạng thái pile/intake/belt/waiting/station/inGripper/placed; S4 chỉ mở khi trạm trống + pha intake + bóng tới s≥275; bóng dừng ở s=295 khi S4 đóng (không xuyên trạm). FIFO thật theo sự kiện; TCS đọc 2 lần + "không rõ" + còi (xem N-P1-09: nhánh "không rõ" hiện là dead code); 2 nút PS2 "Đồng bộ lại hàng đợi" + "Nhả cờ riêng" trong `BottomControlDock` (chỉ hiện khi `simPlaying`); đếm bóng theo vị trí thật. Băng 35 mm/s (~13 s/vòng — xem N-P1-10: mâu thuẫn với `SPEC_C.beltSpeedMmPerSec`=200) |
| N-P2-01 | `SPEC_C.sensorY` stale | 146 → **142** (vị trí dựng thật; `CadViewport` + `SPEC_C` khớp; cửa sổ TCS s∈[−2,26]) |
| P1-13 | Đồng bộ `dimensionsMm` theo as-built | 8 module: C02 152→150; C06 77→75; C07 73×133→72×125; C08 57×94×93→67×93×83; C09 53→65; C12 36×39→31×38; C13 30×78×140→45×78×141; C14 76→73. Audit §1 **MAX DIM ERR = 0,5 mm** (trước 14,6 mm) |
| P0-04 + P2-10 | Nút xuất BOM trong app | Nút Xuất BOM CSV/JSON thật từ `BOM_ITEMS` (12 món, 2 món "chưa có giá"), tải qua Blob. Sửa lỗi `tsc` có từ trước: `s2TorqueAfter4to1KgCm` (không tồn tại) → `s2TorqueWithFlag80KgCm` |
| S-P0-02 + N-P1-01 | Cua U R=25 + L cờ 431 | R=25 trong đường bóng (`π×25` trong `sampleBallTrackSpec`) và `RACETRACK_TOTAL_BELT_MM`. Không còn "446" trong `src/`. Cập nhật §C trong **bản copy** `docs/concepts_3_mau.md` (536 dòng): R=25/tâm Y≈210–213, L=431 điểm kẹp, R-C8, V-29/V-C5/V-C6, §C.5 timeline. **Bản master trong `research_notes/` KHÔNG sửa** (đã đối chiếu: master vẫn giữ số cũ) |
| K | `scripts/audit_cad.ts` chạy được | Chạy lại bằng tsx: §1 max dim err 0,5 mm; §2 explode minZ 0,0 PASS cả 4 mức; §3 R01 như builder báo (trừ lỗi visibility — xem N-P2-04); §4 tổng **41 cặp / 8 lần quét** (33 chuẩn + 8 R1 mới thêm). Thêm lần quét tư thế R1 (L=308,2, −30,7°) vào audit |

**Kiểm chứng cuối Lệnh 03:** `tsc --noEmit` PASS 0 lỗi; `vite build` PASS (2,21 s, 1673 modules, chunk 981 kB, cảnh báo chunk >500 kB); quét import/export 0 lỗi; 2 export Vercel còn nguyên (`sampleBallPathWorld` `geometryBuilders.ts:463`, `R01_POSE_AUDIT` `thingbotSpecs.ts:1525`).

**Số liệu builder báo SAI, đã hiệu chỉnh trong kiểm chứng (ghi rõ để Lệnh 04 không dùng lại số sai):**
- Spline S2 "(197,172,98,241)" trong `BUILD_NOTES` §10.2 là SAI — 197 là vị trí CŨ (servo X=174+23); số đúng **184,5** (kết luận đồng trục vẫn đứng).
- "Bích S2 tới Y≈261,2" (§10.7-H và hồ sơ) là SAI — đo mesh thật: **thân/bích servo S2 tới Y=271** (chìa sau khung 260 đúng 11 mm); răng Z48 ngoài tới Y≈263,3. Đây là N-P1-08.
- Hở mép vách S2 ở −35° builder ghi 1,46 mm — tính lại 2D là **0,84 mm** (cùng kết luận "hở, mỏng").
- Tổng khối lượng khai 2.384 g vs vòng 1 ghi 2.367 g (lệch 17 g) vẫn **chưa giải thích được**; audit tính 1.911 g (thiếu tag khối lượng) nên không dùng để đối chiếu; `massG` không sửa — chờ cân thật V-C8/M-m.

### 2.2. Hồ sơ chế tạo (`docs/che-tao/`)

- Độ phủ thật **37/56** (14 laser + 12 STL + 11 BOM) — tăng từ 25/56 (Lệnh 02). **Hiệu chỉnh:** bản README trước ghi 40/56 rồi 41/56 là SAI — 4 mã C04-5, C06-4, C12-2, C12-3 được liệt kê là "có STL" nhưng không có file trên đĩa; 19 mảnh chưa có file (xem README §5.2). Đã sửa README về 37/56 trong đợt kiểm chứng cuối Lệnh 03.
- Mới: 5 STL (`c04-6`, `c06-3`, `c08-1`, `c08-2`, `c12-1`), 7 DXF, 2 SVG (`sheet_c05_u`, `sheet_c14_1`), `laser/DOI-CHIEU-LO-M3.md`, `bom/KHOI-LUONG.md`, 2 script sinh file (`stl/gen_stl_bot3.py`, `laser/gen_dxf_bot3.py`); STL pinion S1 C09-2 đã có file (30,0×29,8×6,0 — khớp Z22 m=1,25; tên file ghi `KHONG_LO` = chưa có lỗ spline, chờ V-9).
- Kiểm lại STL bằng đo bbox: `c09-2` 30,0×29,8×6,0 ✓; `c08-2` 17,5×17,5×8,0 ✓ (Ø ngoài 17,5, dày 8); `c12-1` 42×40×44 ✓. DXF parse được (ENTITIES + EOF); 7 SVG đều XML hợp lệ.
- BOM đồng bộ 12/12 món với `BOM_ITEMS`, tổng phần đã có giá **1.337.000₫**; b03 (cắt laser) và b08 (mạch ThingBot) vẫn "chưa có giá", tổng tuyệt đối chưa chốt. **Chênh 1 món:** BOM trong app có 12 món, README hồ sơ đếm 11 (N-P2-08 — đối chiếu ở Lệnh 04).
- Lỗ M3 thật trong mesh sàn: 6× Ø3,2 + khe đai M3 + lỗ ổ trục Ø6,4 trên má (khớp DXF `sheet_c01_4`) → P0-11 đóng. Bảng đối chiếu lỗ: 26 lỗ + 4 rãnh so với 83 ốc, 53 ốc chưa có lỗ đối chiếu.
- R01 hồ sơ (`r01/R01-moi-tu-the.md`): đã sửa L cờ 431 + cua U R=25 + bích S2 Y=271; **nhưng bảng vẫn stale** (hàng R1/R2/R3 còn tư thế cũ 295,1/−32,8°; 326,3/−15,1°; 349,4/−9,1°; số cờ/khóa thiếu ~8 mm so với mesh thật — xem N-P1-12). Đồng bộ lại ở Lệnh 04 sau khi sửa code `computeLiveR01`.
- Bước lắp 5/6 đã đồng bộ theo số đồng trục cuối (S1: servo (23,34,−64), spline (0,34,−74); S2: servo (161,5,172,98,251), pinion (214,5,172,98,241), lỗ trụ (241,172,98), spline (184,5,172,98,241)).
- 3 mục STL có file nhưng CHƯA ĐẠT để in: chụp C04-6 (chờ V-10 — GY-31 31×31 không vừa chụp 26 mm), khối bao C06-3 (KHÔNG IN), kẹp C12-1 (rãnh V tạm, chờ V-C4). Z12 và pinion S1 chưa có lỗ spline (chờ V-9 đo spline thật).

## 3. KẾT QUẢ KIỂM CHỨNG ĐỘC LẬP LỆNH 03

**Verdict: CHƯA ĐẠT — 11 P0 / 35 P1 / 25 P2** (baseline trước Lệnh 03: 14/30/23 — P0 giảm 3, phát hiện mới đẩy P1/P2 tăng).

| Mặt | Verdict | Lý do chính |
|---|---|---|
| 1. Tuân thủ brief/thông số | CHƯA ĐẠT | N-P1-08, N-P1-10, N-P1-12, N-P1-15, N-P1-16, N-P1-17 |
| 2. Tuân thủ luật V4 | CHƯA ĐẠT | N-P0-03, N-P0-04, P0-10 |
| 3. Khả thi chế tạo cho học sinh | CHƯA ĐẠT | P0-02, P0-03 (37/56), P0-10; pinion chưa có lỗ spline |
| 4. Vận hành qua mô phỏng chạy thật | CHƯA ĐẠT | N-P0-05, N-P0-06, P0-12, P0-13, N-P1-09, N-P1-11 |
| 5. Chất lượng mô hình 3D | CHƯA ĐẠT | 33 cặp xuyên/7 lần quét chuẩn (+8 ở R1); N-P0-05, N-P0-06, N-P1-14 |
| 6. Tối ưu vật liệu & kiến trúc | CHƯA ĐẠT | Chưa có bằng chứng đạt; bích S2 chìa 11 mm là điểm trừ kiến trúc |
| 7. Truyền động & di chuyển | CHƯA ĐẠT (một phần) | S1/S2 đạt (đồng trục, 4:1 giữ); băng tải mâu thuẫn tốc độ (N-P1-10) + V-3/V-9 chưa đo |

**Thu: CHƯA ĐẠT** — kẹp không giữ được bóng Ø40 (N-P0-06).
**Thả: CHƯA ĐẠT** — tư thế thả đã đúng, nhưng tay va trạm ở R1 (N-P0-05) và kẹp không giữ được bóng (N-P0-06).
**Điểm thật (có điều kiện):** sim báo 95đ/215đ nhưng sim không kiểm va chạm/kẹp nên số này không phản ánh thực tế. Cờ cắm đầu tiên = 40đ; 5 cam = 25đ; R1 = 5đ; R2 = 10đ; R3 = 15đ (tổng robot 95đ; trận 215đ).
- Nếu Lệnh 04 sửa được R1 + kẹp + 2 liên động: **95đ / 215đ** (giữ nguyên mục tiêu).
- Nếu chỉ R1 còn kẹt: **90đ / 210đ** (−5đ R1).
- Nếu kẹp chưa sửa (không giữ được bóng nào): chỉ còn cờ **40đ** — mất toàn bộ 55đ bóng.

**P0 đã đóng ở Lệnh 03 (7):** N-P0-01 (S1 đồng trục), N-P0-02 (S2 đồng trục — bích chìa Y=271 tách thành N-P1-08), P0-04 (nút xuất BOM), P0-11 (lỗ M3), P0-14 (FIFO/PS2), P0-16 (mô phỏng 180 s + máy trạng thái), S-P0-02 (cua U R=25).
**P1 đã đóng (5):** N-P1-01 (L cờ 431), N-P1-02 (cờ runtime), N-P1-03 (tư thế thả), N-P1-04 (má kẹp xuống dưới xích đạo), P1-13 (dimensions — audit §1 max dim err 0,5 mm).
**P2 đã đóng (4):** N-P2-01 (sensorY=142), N-P2-02 (bích S2 — nay đo thật Y=271, tách thành N-P1-08), P2-10 (nút xuất BOM), P2-11 (cờ runtime).
**P0 còn mở từ trước (7):** P0-01 (preview chưa chạy thật), P0-02 (DXF/SVG — 9/14 mã chỉ "trong tấm gộp", đường bao từng chi tiết chưa đối chiếu 3D), P0-03 (STL — 12 file thật, độ phủ 37/56), P0-05 (video), P0-10 (4 gate), P0-12 (thu), P0-13 (thả).

## 4. LỖI MỚI PHÁT HIỆN Ở LỆNH 03 → CHUYỂN SANG LỆNH 04 (theo thứ tự ưu tiên)

### 4.1. P0 mới (4) — chặn Lệnh 04

**N-P0-03 — Liên động R01 góc dương sai: tư thế khóa (440, +11°) FAIL R01 thật (nặng nhất).**
`computeLiveR01` đo sai cả hai đầu: (a) mép sau hardcode 260, thật là **271** (thân/bích servo S2); (b) mặt trước công thức chỉ tính tới mũi ngón `(L+28)·cosθ`, bỏ qua thành phần Y của độ hạ 25 mm và góc má kẹp — điểm trước nhất thật ở góc dương là góc má kẹp arm-local (y=−33, z=−(L+30)).
Đo mesh thật (loại mesh ẩn): cất (185, 0°) 278,0/281,0 PASS (biên 19,0); cắm cờ (431, +10,3°) **495,5/498,5 PASS nhưng biên chỉ 1,5 mm** (không phải 20,4 mm như bảng cũ); **khóa (440, +11°) 503,7/506,7 FAIL — vượt 6,7 mm**; R1 (308,2, −30,7°) 322,5/325,5 PASS.
Công thức đúng mặt trước ở góc dương: `frontY = 235 − 33·sinθ − (L+30)·cosθ`; `L_max(θ) = (461 − 33·sinθ)/cosθ − 30`; **L_max(+11°) = 433,2 mm** (liên động hiện cho 440 — vượt 6,8 mm).
**Sửa ở Lệnh 04:** `getMaxSafeArmLengthMm` — `r01Limit = 472/cosT − 28` (dùng mép sau 260 + mũi ngón) và khóa cứng `if (tiltDeg >= 11) limit = min(limit, 440)` (440 → ~433); `rearmostYMm` = max(260, 271). Sửa xong chạy lại audit §3 (kèm sửa lỗi visibility ở N-P2-04) để có bảng R01 mesh thật. Lưu ý: ngay cả tư thế cắm cờ cũng chỉ còn biên worst **1,5 mm** — cần đo thật V-29 trước khi tin biên này.

**N-P0-04 — Liên động sàn chỉ bảo vệ cổ tay, không bảo vệ kẹp.**
`getMaxSafeArmLengthMm` dùng `floorLimit = 210/|sinθ|` (điểm wrist Z=0), cho L≤366 ở −35°. Đo mesh thật: ở (366, −35°) bóng kẹp chìm tới **Z=−47,3**, má kẹp **−44,4** (11 cặp va chạm khi quét audit thêm); (326, −30,7°) −4,2/−0,3 (chạm sàn); (308,2, −30,7°) +4,9/+8,8 (hở, an toàn); (289, −35°) −3,1/−0,2 (vẫn chạm).
Giới hạn sàn đúng theo điểm thấp nhất của kẹp (góc má kẹp arm-local y=−33, z=−(L+30)): `L ≤ (33·cosθ − 210)/sinθ − 30` → **L ≤ 288,9 mm ở −35° (tay không); L ≤ 283,5 mm ở −35° (đang cầm bóng Ø40 — bóng là ràng buộc chặt hơn)**.
**Sửa ở Lệnh 04:** khóa cứng `if (tiltDeg <= -35) limit = min(limit, 366)` hạ xuống **~283 mm** (lấy theo trường hợp cầm bóng).

**N-P0-05 — Tay va trạm chờ ở tư thế R1 (builder báo, kiểm chứng xác minh đúng).**
Đáy ống Đoạn 2 tại Y=38,5 → Z=74,7; Đoạn 3 → Z=78,2; tấm chặn mũi trạm `stFront` (X 146..196, Y 36,8..40,3, Z 60..92) đỉnh Z=92, cao hơn đáy ống ~13–17 mm → ống cắt qua tấm. Chỉ R1 bị (R2/R3 đáy ống Z=143,9/167,1 > 92 nên thoát). **Đồng thời:** Đoạn 3 xuyên dầm trước khung (Y 4..24, Z 72..82) suốt Y 4..24; chạm con lăn ~3,7 mm.
**Cả 3 hướng sửa builder đề xuất đều CHƯA ĐỦ** (chỉ xử lý stFront, không xử lý dầm trước và con lăn): (a) hạ đỉnh stFront ≤74 mm — dầm + con lăn vẫn còn; nguy cơ mất chức năng giữ bóng ở trạm (bóng chờ tâm Z≈64,4 — cần V-C1); (b) khoét rãnh 40 mm trên stFront — như (a); rãnh đúng vị trí X của bóng chờ (X≈170) nên nguy cơ bóng lọt qua; (c) dời trạm về sau ~25 mm — mạnh nhất cho stFront nhưng xâm lấn nhất (giải lại tư thế pickup + đường băng + S4/cảm biến); vẫn cần thêm cách sửa dầm + con lăn.
**Hướng Lệnh 04:** cần thêm **cách sửa thứ 4 cho dầm trước** (khoét rãnh thẳng hàng với đường quét của tay qua cả stFront + dầm trước, hoặc dời dầm — dời xuống thì đụng con lăn Ø44 đỉnh Z=68, dầm hiện chỉ hở 4 mm trên đỉnh con lăn) **và cách sửa cho con lăn** (vát lõm mặt dưới ống Đoạn 3 tại vùng giao nhau, hoặc dời con lăn về sau ~6 mm — nhưng dời con lăn đổi họng hút). **Đo trước khi chọn: V-C1** (hình học trạm + vị trí nghỉ của bóng chờ so với tường) **và V-C4** (vai trò kết cấu của dầm trước + giao diện băng/trạm). Hướng khả thi nhất hiện tại: rãnh thẳng hàng qua stFront + dầm (đúng đường quét R1) + vát lõm ống Đoạn 3 tại chỗ giao con lăn — sau khi V-C1/V-C4 đo xong.

**N-P0-06 — Hình học kẹp sai (có từ trước Lệnh 03).**
Hàm kẹp quay **ngược chiều**: `jawLeft.rotation.y = −jawAngle; jawRight.rotation.y = +jawAngle`, với `jawAngle = gripperOpen×0,48`. Ngón vươn theo −Z: sau quay +θ, đầu ngón lệch x′ = −L·sinθ — ngón phải (+X) quay +θ → đầu ngón lệch −X = **vào trong**; ngón trái quay −θ → lệch +X = **vào trong**. Cả hai hàm đều quay vào trong khi "mở" — ngược dấu. Ở open=0,85: má kẹp phải về X 2,7..10,8 (đáng lẽ mở ra); độ xuyên bóng **+7,48 mm**. Với dấu đúng, open≈0,4–0,5 mới tiếp tuyến bóng.
Má kẹp xuyên bóng dù z đã dưới xích đạo: `vPadBall` z −24..−14 đúng là dưới xích đạo (z=−12), nhưng má quá gần nhau theo X (mặt trong x=±12,25). Điểm gần nhất của hộp má tới tâm bóng (0,0,−12) là góc trên-trong (12,25; 0; −14), cách **12,41 mm** → xuyên **7,59 mm** ở trạng thái đóng (open=0,05 — đúng trạng thái sim dùng để "kẹp chặt bóng"). Sim dùng gripperOpen=0,05 để giữ bóng là **không thể về hình học**.
**Sửa ở Lệnh 04:** đổi dấu hai hàm kẹp + nới mặt trong má ra (hoặc thu hẹp má) sao cho ở trạng thái đóng mặt trong cách tâm bóng ≥20 mm; đo lại mesh sau khi sửa. Đây là lỗi chặn chế tạo: kẹp in ra như hiện tại không giữ được bóng Ø40.

### 4.2. P1 mới (10)

| Mã | Nội dung | Sửa ở Lệnh 04 |
|---|---|---|
| N-P1-08 | Bích/thân servo S2 tới **Y=271**, chìa sau khung 260 đúng 11 mm (vi phạm spec khung Y≤260; `computeLiveR01` vẫn hardcode mép sau 260) | Xem N-P0-03 (sửa `rearmostYMm`); đội ý tưởng xem lại nắp hộp số về Y≤258 |
| N-P1-09 | TCS dead code: nhánh "không rõ" + còi không bao giờ chạy (`readColor` luôn được gán bằng `b.color`) | Nối nhánh "không rõ" vào logic đọc thật (đọc 2 lần không khớp → "không rõ" + còi) |
| N-P1-10 | Tốc độ băng mâu thuẫn: sim 35 mm/s ↔ `SPEC_C.beltSpeedMmPerSec`=200 ↔ brief R-C8 "~0,2 m/s — nhịp thật ~13 s/vòng" (tự mâu thuẫn: 0,2 m/s × 13 s = 2,6 m ≠ đường bóng ~0,51 m) | Chốt MỘT tốc độ băng + nhịp vòng; sửa `SPEC_C` và R-C8 cho khớp |
| N-P1-11 | Còi kẹt giả: `jamSeconds>3` kêu cả khi tay đang gắp trong lúc chờ S4 bình thường | Chỉ kêu kẹt khi bóng thật sự không di chuyển (không phải khi chờ S4) |
| N-P1-12 | Hồ sơ R01 stale: hàng R1/R2/R3 vẫn tư thế CŨ (295,1/−32,8°; 326,3/−15,1°; 349,4/−9,1°), "biên góc R1 2,2°" cũ; số cờ/khóa sau hiệu chỉnh +11 mm (487,6/495,4) vẫn thiếu ~8 mm so với mesh thật (495,5/503,7) | Đồng bộ bảng R01 hồ sơ theo tư thế Lệnh 03 + số mesh thật, sau khi sửa `computeLiveR01` |
| N-P1-13 | Chuỗi stale trong code: `thingbotSpecs.ts:449` vẫn ghi "tổng dài 481,1 mm (worst 484,1 ≤ 500 mm)" — suy từ 446,7, hồ sơ đã ghi là "bỏ" nhưng code chưa sửa; số thật là 495,5/498,5 | Xóa/sửa chuỗi stale theo số mesh thật |
| N-P1-14 | Dây đai M3 xuyên mép trước sàn 0,5 mm: rãnh đai bắt đầu Y=40,5 trong khi sàn bắt đầu Y=40 (đai đi qua mặt mép trước sàn tại Z≈47,6 trước khi vào rãnh) — có từ trước, audit báo c01↔c03 mọi lần quét | Dời rãnh đai hoặc mép sàn cho khớp (0,5 mm) |
| N-P1-15 | Hồ sơ ghi quá độ phủ STL: README §5.1 ghi 16 file STL nhưng trên đĩa chỉ có 12 (thiếu C04-5, C06-4, C12-2, C12-3) → độ phủ thật 37/56, 19 mảnh chưa có file | Đã hiệu chỉnh README về 37/56 trong đợt kiểm chứng cuối Lệnh 03; bổ sung 4 STL thiếu (hoặc giữ 37/56 và ghi rõ lý do từng mảnh) ở Lệnh 04 |
| N-P1-16 | Các con số "độ dài băng" không định nghĩa/không khớp nhau: 419,5 (đề xuất cũ, chưa chốt) / 441,7 (đường bóng con lăn→trạm — 25 mm sàn phẳng Y 15→40 + √(90²+60²)=108,17 mm dốc + 80 mm làn 1 + π×25=78,54 mm cua U + 150 mm làn 2 = 441,71 mm; đống→trạm = +70 mm = 511,71 mm) / 453,5 (builder, sai +11,8) / 468,54 (tổng đơn vị s của sim, KHÔNG phải độ dài vật lý — s nén dốc: 133,17 mm hình học trên 90 đơn vị s) / 450 (BOM b11, không rõ là đại lượng nào). Dốc thực 33,7° (ΔY=90, ΔZ=60), không phải 30° danh nghĩa — chính giả định 30° đã sinh ra số 453,5 (dốc 120 mm thay vì 108,17 mm thật) | Chốt định nghĩa: (a) độ dài đường bóng, (b) độ dài vòng đai kín để đặt mua; sửa mọi chỗ dùng số sai (kể cả BOM b11) |
| N-P1-17 | `SPEC_C` C05-1 + `uTurnProposedPathLengthMm` vẫn ghi "R=25 hay R≈40 ĐANG CHỜ ÔNG CHỦ — KHÔNG tự chốt" / status `CHỜ QUYẾT`, dù R=25 đã chốt ngày 02/12/2026 | Cập nhật status → đã chốt R=25 |

### 4.3. P2 mới (6)

| Mã | Nội dung |
|---|---|
| N-P2-03 | Số builder chưa khớp: spline S2 "(197,172,98,241)" trong BUILD_NOTES §10.2 là SAI (số đúng 184,5); hở mép vách S2 ở −35° tính lại 2D là 0,84 mm (builder ghi 1,46 mm — chưa tái hiện được); "bích S2 Y≈261,2" mâu thuẫn nội bộ BUILD_NOTES (§10.2: 271 đúng; §10.7-H: 261 sai) — xem §2.1 bảng hiệu chỉnh |
| N-P2-04 | Phương pháp audit §3 sai: `Box3.expandByObject` không kiểm tra visibility; vòng lặp audit chỉ kiểm `o.visible` của từng mesh (mesh con của group ẩn vẫn `visible=true`) nên cờ ẩn vẫn bị tính ở pickup/R1/R2/R3 (R1 audit báo 338,3/295,0, thật 322,5/246,0; R2 378,0 → thật 369,8; R3 419,0 → thật 415,8). Sửa audit: kiểm tra visibility hiệu dụng (duyệt cả chuỗi parent) trước khi đo |
| N-P2-05 | `fifoQueue` báo cáo map "unknown"→"orange" |
| N-P2-06 | `fireCount` tối đa 5 nhưng chỉ có 3 mesh bóng cam |
| N-P2-07 | Trừu tượng mô phỏng (đã ghi chú trong code): bóng nhảy tức thời từ đống về s=−160 (đoạn s dài 160 trong khi hình học đống→đầu làn chỉ 133,17 mm — thừa 26,8 mm); lúc đặt bóng không có chuyển động rơi (bóng trong kẹp ẩn đi, bóng `scoredBalls` hiện ra); tốc độ hình học trên dốc không đều theo đơn vị s (133,17 mm hình học trên 90 đơn vị s → nhanh gấp 1,48×) |
| N-P2-08 | BOM trong app có 12 món, README hồ sơ đếm 11 — đối chiếu lại 1 món chênh |

### 4.4. Xuyên nhau còn lại (audit §4 — 41 cặp / 8 lần quét; Lệnh 03 giảm ròng 4 cặp ở tư thế chuẩn, thêm ròng 0)

- Lắp ráp (6): c01↔c03 (đai M3 xuyên mép sàn 0,5 mm — N-P1-14); c04↔c05 dốc/puli; c05↔c06 vách làn/đế trạm; c09↔c10 rack ~1,2 mm; c11↔c12; c12↔c13 cột cờ sượt yoke ~0,5 mm — xuyên thật (nhỏ).
- Phân rã 25%/50%/75%: 9 / 3 / 1 cặp trên đường tách — tiếp xúc trên đường tách (xem lại khe hở tách ở Lệnh 04).
- Pickup (5): gồm c06↔c12 kẹp vs tấm chặn mũi lấn ~1,6 mm theo Y (có từ trước).
- R1 (+8): 4 cũ + 4 mới do tư thế R1 (stFront ×2, dầm trước, con lăn — N-P0-05).
- R3 (4), Cờ (5): đối chiếu lại từng cặp ở Lệnh 04.

## 5. CÁCH KIỂM (cho hội đồng vòng sau + đội Lệnh 04)

1. **Danh tính (5 dấu):** title App "ThingBot CAD 3D — Mẫu C"; `SPEC_C`/`MODEL_C_MODULES`; cơ chế hút gầm + racetrack + tay 3 đoạn; mã mảnh C01–C14 (`SUB_PARTS_56` = 56 mục); concepts copy `docs/concepts_3_mau.md` §C — diff với master chỉ chạm §C + hàng §7 liên quan + header ghi chú; master không sửa.
2. **Build:** `tsc --noEmit` 0 lỗi; `vite build` pass; quét import/export 0 lỗi; 2 export Vercel còn nguyên.
3. **R01 thật:** đo mesh bằng script dump riêng (loại mesh ẩn — duyệt cả chuỗi parent kiểm visibility hiệu dụng; `Box3` với hình cầu phải hiệu chỉnh về bán kính thật, không dùng khối lập phương ngoại tiếp đã xoay). Kiểm: cất 278,0/281,0; cờ 495,5/498,5; khóa (440,+11°) phải ≤500 sau khi sửa liên động; R1 322,5/325,5.
4. **Liên động:** kiểm `getMaxSafeArmLengthMm` — khóa dương +11° ≈ 433 mm (không phải 440); khóa sàn −35° ≈ 283 mm khi cầm bóng / 288,9 mm tay không (không phải 366). Quét audit thêm ở (366,−35°) phải 0 cặp va chạm sau khi sửa (trước sửa: 11 cặp).
5. **Kẹp:** đo mesh sau khi sửa — hàm kẹp quay đúng chiều (mở ra khi "mở"); mặt trong má cách tâm bóng ≥20 mm ở trạng thái đóng; không xuyên bóng (trước sửa: xuyên 7,6 mm).
6. **R1:** tư thế (308,2, −30,7°) không còn cặp xuyên với stFront/dầm trước/con lăn (trước sửa: ống xuyên stFront + dầm, chạm con lăn 3,7 mm). Chỉ chốt phương án sau khi đo V-C1 + V-C4.
7. **Mô phỏng:** đọc code (không chạy preview được thì ghi rõ) — vòng demo 24 s đã bỏ; máy trạng thái theo sự kiện; FIFO + TCS đọc 2 lần + "không rõ" chạy thật (không dead code); còi kẹt chỉ khi bóng thật sự không di chuyển; đếm theo vị trí thật; 2 nút PS2 hiện khi `simPlaying`.
8. **Hồ sơ:** đếm file thật trên đĩa (không tin số README ghi) — STL phải đủ 12 file đo bbox khớp spec; README 37/56; 4 file thiếu (C04-5, C06-4, C12-2, C12-3) phải có hoặc ghi rõ lý do; bảng R01 hồ sơ đồng bộ tư thế Lệnh 03 + số mesh thật.
9. **Audit:** chạy `scripts/audit_cad.ts` bằng tsx; §1 max dim err ≤0,5 mm; §3 đo mesh thật (đã sửa visibility); §4 liệt kê từng cặp còn lại + phân loại (tiếp xúc thiết kế / xuyên thật).

## 6. VIỆC CÒN TẮC (chặn Lệnh 04 / chặn cắt-in loạt)

1. **4 gate P0 chưa đo thật:** V-29 (vị trí lỗ cờ — biên cắm cờ chỉ 1,5 mm, mọi sai số đo đều ăn vào biên), V-1, V-C1 (quyết định hướng sửa R1), V-C2. **Cấm cắt/in loạt tới khi đủ 4 gate.**
2. **S2 chờ V-9 đo stall thật:** giữ 4:1; nếu stall <9,4 kg·cm thì bắt buộc lên 5:1.
3. **Chưa có quyết định sửa R1:** 3 hướng cũ đều chưa đủ (xem §4.1 N-P0-05); cần đo V-C1 + V-C4 trước khi chọn.
4. **Chưa xác minh chạy thật:** preview/app chưa chạy trên browser/Vercel (P0-01); cần ông chủ deploy lại Bot 3 trên Vercel để xác nhận bản sửa 2 lỗi build.
5. **Chưa đo:** V-3 (động cơ TT thật — gá C02-2, trục C02-3), V-C9 (CoG Z≤170 mm — code ghi 118 mm là ước tính), V-10/V-C3/V-C4 (lỗ, vách, băng).
6. **Hồ sơ:** 4 file STL ghi "có" nhưng không có trên đĩa (C04-5, C06-4, C12-2, C12-3); 9/14 mã laser chưa có đường bao riêng đối chiếu 3D; R01 hồ sơ stale (N-P1-12); tư thế thả bóng cam `fire_zone` còn cao độ thả 56 mm (tư thế cũ, chưa thuộc N-P1-03).

---
*Lệnh 03 — đội agent Bot 3, 02/12/2026. Không push git — Mi na kiểm chứng rồi đẩy. Lệnh 04 viết sau khi có quyết định sửa R1 (cần V-C1 + V-C4) và số đo V-9/V-29.*
