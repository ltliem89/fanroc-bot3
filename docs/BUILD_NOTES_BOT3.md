# BUILD NOTES — BOT 3 (MẪU C) — AGENT XÂY DỰNG (CODE)

- **Ngày:** 02/12/2026. **Nền code:** head `2e1501b` (commit Studio 02:52 UTC
  "standardize unit system and CAD auditing — 1 unit = 1 mm"), KHÔNG phải code vòng 1
  (`9411b306`). Mọi sửa dưới đây làm trên head `2e1501b`.
- **Phạm vi của agent này:** chỉ viết/sửa CODE Bot 3. Không chấm verdict, không vẽ hồ sơ
  chế tạo (DXF/STL do agent khác làm sau), không sửa Lệnh 01/02, brief, điều lệ.
- **Quy tắc kiểm chứng trong phiên này:** KHÔNG chạy `npm/node/npx/vite/tsc/git/build/test`
  trong thư mục nguồn hay bản sao repo nào (nội dung repo từng bị chặn kiểm tra rủi ro
  thực thi). Kiểm chứng bằng: đọc text toàn bộ file liên quan, tính tay độc lập các số
  R01/tầm với/quy đổi progress, và quét tĩnh import/export bằng script Python chỉ phân
  tích text (`/tmp/bot3_scan.py`). Build thật để phía Vercel khi deploy lại.

## 1. ƯU TIÊN: 2 LỖI BUILD VERCEL (09:55, 02/12/2026) — ĐÃ SỬA

### 1a. `[MISSING_EXPORT] sampleBallPathWorld` — `src/three/geometryBuilders.ts`

- **Nguyên nhân:** `src/components/CadViewport.tsx:15` import `sampleBallPathWorld`
  (gọi ở :744 và :755) nhưng `geometryBuilders.ts` chỉ có `sampleBallTrackSpec(sMm)` và
  `sampleBallTrackWorld(sMm, out)`, không có hàm theo tiến độ phân số 0..1.
- **Cách sửa:** thêm `export function sampleBallPathWorld(progress01, out)` — quy đổi
  `sMm = progress01 × RACETRACK_TOTAL_BELT_MM` (308,54 mm) rồi gọi
  `sampleBallTrackWorld(sMm, out)` (không đổi chữ ký/tên hàm cũ).
  `RACETRACK_TOTAL_BELT_MM = 80 + π×25 + 150 = 308,54 mm` (đầu làn 1 → trạm chờ).
- **Kiểm chứng cửa sổ cảm biến (tính tay độc lập, không bịa):**
  - progress 0,21 → s=64,8 → Y=194,8; 0,227 → s=70,0 → Y=200,0; 0,29 → s=89,5
    (đã qua khỏi làn 1 Y=210, vào cua U). Quy đổi này đúng số học.
  - **NHƯNG cửa sổ 0,21–0,29 KHÔNG khớp vị trí cảm biến as-built.** Cụm TCS3200
    as-built ở Y=142 (`sensorGroup` tại `toWorldZ(142)`, `SPEC_C.sensorY=146`,
    cửa sổ vách làn 1 Y 128–156, nhãn 3D tại Y=142) → bóng qua mắt cảm biến khi
    s ∈ [-2..26], tức progress ∈ [0..0,084], tâm s=12 → progress ≈ 0,039.
    Vị trí này mới đúng brief §C.2(d) "TCS3200 tại cửa hút" (đọc ngay khi bóng vào
    băng). Cửa sổ đèn LED cũ 0,21–0,29 chỉ vào cuối làn 1 (Y≈200) — đó là hằng số
    sót lại từ tuyến băng cũ, không phải vị trí cảm biến hiện tại.
  - **Quyết định:** giữ nguyên vị trí cảm biến as-built (3 nguồn nhất quán + brief),
    sửa cửa sổ đèn LED trong `CadViewport.tsx` thành `progress ∈ [0,00..0,085)`
    (xem §3.3). Nếu đội ý tưởng muốn dời cảm biến về Y≈200 thì phải dời cả cụm
    cảm biến + cửa sổ vách + `SPEC_C.sensorY`, không chỉ đổi hằng số đèn LED.
    Ghi chú kiểm chứng đầy đủ nằm trong comment của `sampleBallPathWorld`.

### 1b. `[MISSING_EXPORT] R01_POSE_AUDIT` — `src/data/thingbotSpecs.ts`

- **Nguyên nhân:** `src/components/SpecsAndCalibrationDrawer.tsx:19` import
  `R01_POSE_AUDIT` (dùng ở :487, các trường `row.pose/result/nominal/worstCase/
  margin/note`) nhưng `thingbotSpecs.ts` chỉ có interface `MeasuredPoseR01` và hàm
  `buildAllPosesR01Table()` / `computeLiveR01()`, không có hằng mảng.
- **Cách sửa:** thêm `export const R01_POSE_AUDIT` (kèm interface `R01PoseAuditRow`)
  map từ `buildAllPosesR01Table()` — đúng 3 tư thế như tiêu đề bảng:
  (1) Cất, (2) Cắm cờ, (3) Khóa góc dương L=440 @ +11°. Số liệu lấy từ
  `computeLiveR01()` (đã kiểm chứng hàm này tính tới ngón kẹp Lf=28 mm — xem §2),
  worst-case ±3 mm.
- **Số đã kiểm chứng lại bằng tính tay độc lập (02/12/2026):**

  | Tư thế | Danh nghĩa (rộng×dài×cao) | Worst-case | Biên worst (rộng/dài/cao) | Kết quả |
  |---|---|---|---|---|
  | Cất (L=185, 0°) | 292×267×284 mm | 295×270×287 mm | 5 / 30,0 / 563 mm | ĐẠT |
  | Cắm cờ (L=431, +10,3°) | 292×476,6×361 mm | 295×479,6×364 mm | 5 / 20,4 / 486 mm | ĐẠT |
  | Khóa góc dương (L=440, +11°) | 292×484,4×368 mm | 295×487,4×371 mm | 5 / 12,6 / 479 mm | ĐẠT |

  Sanity check liên động: không khóa, L=460 @ +11° cho dài worst 507 mm (> 500 mm,
  FAIL); L=460 @ −35° cho đầu tay Z=−53,8 mm (chạm sàn). Liên động là bắt buộc.
- **Lưu ý:** chiều cao tư thế cắm cờ 361 mm là cao đỉnh cờ kẹp theo công thức
  `tipZ + 74` trong `computeLiveR01` (đã có sẵn trong head `2e1501b`); vẫn ĐẠT với
  biên cao 486 mm nên không sửa công thức này trong đợt này.

## 2. PHÁT HIỆN THÊM KHI SỬA BUILD: 3 THUỘC TÍNH `animated` THIẾU — ĐÃ SỬA

Vercel/Rollup chỉ báo 2 lỗi import (nó dừng ở lỗi đầu); quét text phát hiện thêm
3 lỗi sẽ làm app crash ngay khung hình đầu tiên (không phải lỗi build):

| Thuộc tính `CadViewport` dùng | Tình trạng ở head `2e1501b` | Cách sửa (`geometryBuilders.ts`) |
|---|---|---|
| `built.animated.queueBalls` (+ `.progress`) (:629, :742, :754) | KHÔNG tồn tại; chỉ có `simBalls` (không có trường `progress`) | Thêm `progress: number` vào `SimBallVisual`; gán `progress = initS / RACETRACK_TOTAL_BELT_MM` cho 4 bóng trên băng (initS 290/240/190/35), `-1` cho 4 bóng trên sàn; thêm `queueBalls: simBalls.slice(0, 4)` vào `AnimatedParts` + giá trị trả về |
| `built.animated.plantedFlag` (:720) | KHÔNG tồn tại; chỉ có `fallingFlagGroup` (chưa đặt vị trí — nằm ở gốc tọa độ) | Thêm `plantedFlag: THREE.Group` = `fallingFlagGroup`, đặt sẵn đúng tâm lỗ CAD (X=170, Y=−204,5, Z=215 → đế Ø30 ngồi trong lỗ Ø45 sâu 30 mm: miệng Z=160, đáy lỗ Z=130, gốc cờ cách đáy đế 85 mm) |
| `built.animated.scoredBalls` {r1, r2, r3, fire[]} (:616–619, :640–643) | KHÔNG tồn tại | Thêm `scoredBalls` vào `AnimatedParts` + dựng trong khu vực sân: bóng xanh R1 (170, −27,5, Z=25), R2 (170, −79, Z=100), R3 (170, −125,5, Z=130) — tâm bóng = đáy rãnh CAD + 20 mm; 3 bóng cam trong Khu Chữa Cháy (X=−90/−30/30, Y=−70, Z=20). Ban đầu `visible=false`, `CadViewport` bật/tắt theo pha |

## 3. SỬA THEO LỆNH 01/02 TRÊN NỀN MỚI (đợt này)

### 3.1. Mô phỏng — số tư thế CAD + liên động (Lệnh 01 P0-15, P1-09, P1-10, P1-11; Lệnh 02 §4.2, §4.6)

`src/components/CadViewport.tsx` — vòng demo 24 s vẫn là kịch bản-thời-gian (xem §5.1
về phần chưa làm được), nhưng các số và liên động trong nó đã sửa cho đúng:

- Pha 1 cắm cờ: L=442/+11° → **L=431, +10,3°** (tư thế CAD §4.6, lỗ CAD −204,5).
- Pha 3 đặt R1: L=290/−31° → **L=295,1, −32,8°** (đáy rãnh CAD Z=5, tâm bóng Z=25).
- Pha 4: R2 L=323/−13° → **L=326,3, −15,1°**; R3 L=347/−6° → **L=349,4, −9,1°**
  (đáy rãnh CAD Z=80/110).
- Pha 2: "cua U (R40)" → **"cua U (R=25 đề xuất — CHỜ DUYỆT)"**.
- **S4 (P1-09):** pha 3 gắp ở trạm chờ đặt `targetGate = 0` — S4 KHÔNG bao giờ mở
  khi tay đang ở trong trạm (§C.2(e)). Pha 2 giữ xung mở cuối pha (~0,9 s) để đưa
  1 bóng vào trạm khi tay đang cất (không ở trạm).
- **Nhả cờ (P0-15):** pha 1 chỉ mở kẹp khi
  `checkFlagReleaseInterlock(curArmL, curArmTilt).allowed` (L≥430 và S2 ∈ +11°±3°)
  — đã import hàm từ `thingbotSpecs.ts`. Trước đây kẹp mở theo mốc thời gian.
- **Kẹp cứng L-theo-góc (§4.2, P0-09):** mọi `targetL` trong tick đều qua
  `clampSafeArmLength(targetL, targetTilt)` trước khi damping — không pha nào ra
  lệnh được L vượt bảng L_max (≤440 khi S2≥+11°, ≤366 khi S2≤−35°).
- **Đồng hồ trận 180 s (P1-10, một phần):** thêm `matchClockS` vào
  `SimulationStatus`, đếm 0..180 s khi mô phỏng chạy, hiện ở dải pha trên cùng
  App ("Đồng hồ trận (§C.5): MM:SS / 03:00"). Vòng demo cơ cấu vẫn 24 s (lặp) và
  được ghi rõ là vòng demo, KHÔNG mạo nhận là timeline trận §C.5 (xem §5.1).

### 3.2. Liên động cho thanh trượt tay + mặc định lỗ cờ (`src/App.tsx`)

- `onChangeKinematics` (drawer "R01 & Tay") nay kẹp `armLengthMm` qua
  `clampSafeArmLength` — kéo thanh trượt tay không ra lệnh được L vượt liên động.
- Mặc định `flagHoleDistanceMm`: 200 → **204,5** (danh nghĩa CAD TiFa; vẫn chỉnh
  được bằng slider, CHỜ ĐO V-29).

### 3.3. Cửa sổ đèn TCS3200 (`src/components/CadViewport.tsx`)

- `progress ∈ (0,21..0,29)` → **`progress ∈ [0,00..0,085)`** theo vị trí cảm biến
  as-built Y=142 (xem kiểm chứng ở §1a). Đèn LED nay nháy đúng lúc bóng đi qua
  mắt cảm biến thật.

### 3.4. Sửa số liệu mâu thuẫn nội bộ (một nguồn sự thật)

| Chỗ sửa | Cũ (sai/mâu thuẫn) | Mới (đúng + nguồn) |
|---|---|---|
| `POSE_PRESETS.flag.tipTargetMm` (`thingbotSpecs.ts`) | `{y: -204,5, z: 287}` — y là tọa độ lỗ, không phải đầu tay | `{y: -189,1, z: 287}` — đầu tay (gốc kẹp) ở L=431/+10,3°: Y=235−431·cos10,3°=−189,1; Z=210+431·sin10,3°=287,1. Tâm cờ (−205,3 / 264,6) là điểm suy ra, ghi trong comment. Các pose khác đã đúng quy ước này (pickup 60/105, R1 −13/50, R2 −80/125, R3 −110/155 — kiểm chứng khớp ±0,3 mm) |
| `SCORING_TABLE` cắm cờ (`thingbotSpecs.ts`) | `L_gốc=433 (+14 tâm cờ=447)` | `L_gốc=431 (+12 tâm cờ=443)` — khớp `POSE_PRESETS.flag` (L=431 cho tâm cờ lệch lỗ 0,8 mm; L=433 lệch 2,8 mm) |
| Ống bọc cao su con lăn (`geometryBuilders.ts`) | `CylinderGeometry(21,6, 21,6, 194)` — Ø43,2, comment ghi bán kính 22 mm | `CylinderGeometry(22, 22, 196)` — đúng Ø44×196 (§C.3, Lệnh 02 C03-2). Quét tối đa vẫn Ø44 nhờ 8 gờ ở bán kính 22,0; đỉnh con lăn Z=68 < dầm Z=72 (hở 4 mm) không đổi |
| Lỗ ổ trục má C01-4 (`geometryBuilders.ts`) | Cắt `r: 3,3` (Ø6,6) trong khi DXF `sheet_c01_4` + `SUB_PARTS C01-4` ghi Ø6,4 | Cắt `r: 3,2` (Ø6,4) + sửa 1 comment còn ghi Ø6.6 — khớp DXF (trục Ø6, hở 0,2 mm/bên) |

## 4. ĐÃ CÓ SẴN ĐÚNG Ở HEAD `2e1501b` (đọc text kiểm chứng, không sửa lại)

Các mục Lệnh 01/02 dưới đây đã đúng trong code nền mới — agent này chỉ đọc kiểm
chứng bằng text, không viết lại:

- **S2 4:1 thật (P0-06, §4.4):** `SPEC_C.s2DrivenTeeth=48`, `s2PinionTeeth=12`,
  `s2GearRatioActual=48/12=4,0`; bánh bị động `pitchR=30,0 mm` (m=1,25 → Z48:
  1,25×48/2=30,0; tâm cách 37,5 mm). Lưu ý: Lệnh 01 ghi "~35 mm / ~44 mm" là số
  làm tròn ước lượng, không khớp mô-đun 1,25 (P2-09) — bộ số 30,0/37,5 mới là
  nhất quán với m=1,25 nên giữ. `computeLiveR01` tính mô-men theo tỉ số thực 4,0
  (không chia cho số khai), dùng ngân sách worst-case 0,70 kg + cờ 50/80 g.
- **TCS3200 đọc ngang 15±2 mm (P0-07, §4.5):** mắt X=85 nhìn +X tới mặt bóng
  X=100 (đúng 15,0 mm), tại Y=142/Z=80, cửa sổ vách làn 1 Y 128–156.
- **Ngón kẹp Lf=28 mm, rộng 40 mm (P0-08, §4.1, §4.9):** `gripperFingerLengthMm=28`
  (≤30 khuyến nghị, ≤36 cứng), `gripperWidthMm=40` (< 44 lọt rãnh trạm).
  `computeLiveR01` đo tới mặt trước nhất thật = gốc kẹp + 28 mm (đã kiểm chứng
  bằng tính tay ở §1b).
- **Liên động L-theo-góc (§4.2, P0-09):** `getMaxSafeArmLengthMm` /
  `clampSafeArmLength` / `L_MAX_INTERLOCK_TABLE` (bước 5°) đã có; khóa cứng
  L≤440 khi S2≥+11°, L≤366 khi S2≤−35°.
- **Liên động nhả cờ (P0-15):** `checkFlagReleaseInterlock` (L≥430, S2 ∈ +11°±3°)
  đã có; đợt này mới nối vào mô phỏng (§3.1).
- **Tầm với CAD (§4.6):** `POSE_PRESETS` đã dùng L/góc hiệu chỉnh (204/−31°;
  295,1/−32,8°; 326,3/−15,1°; 349,4/−9,1°; cờ 431/+10,3°).
- **1 unit = 1 mm (P1-12, §4.7):** `MM = 1.0` trong `geometryBuilders.ts`.
- **Khe trượt tay ≤0,5 mm/bên (P1-02, §4.11):** ống đoạn 1 ngoài 44×38 / trong
  39×33; đoạn 2 ngoài 38×32; đoạn 3 ngoài 32×26 → khe đúng 0,50 mm/bên cả 2 khớp.
- **Cua U — CHỜ QUYẾT, không tự chọn (§5 Lệnh 02):** toàn bộ code dùng
  `SPEC_C.uTurnProposedRadius=25` / `uTurnProposedCenterY=210` với nhãn
  "ĐỀ XUẤT CHỜ DUYỆT (chưa chốt; chờ ông chủ quyết R=25 vs R≈40)"; làn 1/2
  KHÔNG dời. Tổng đường đi 419,5 mm (đề xuất) vẫn ghi là đề xuất.
- **Hình học xuyên nhau vòng 1:** dầm trước nâng Z=72–82 (khỏi quét con lăn Ø44,
  đỉnh Z=68); gối trục X=20/220; tường/phễu dốc lùi sau con lăn (Y≥40); dốc đầu
  đúng Z=0; S1 về tâm X=170; S2 gọn trong khe trụ (nắp hộp Y≤258); M4 dời khỏi
  trụ phải; 4 puli Ø20 có ô khoét trên sàn/dốc/trạm (DXF `sheet_c01_1` ghi 4 ô
  44×24); tường sau ghép mộng không xuyên; lỗ ổ trục Ø6,4 thật.
- **Hồ sơ trong code:** `SUB_PARTS_56` (56 mảnh, trạng thái CHỐT/CHƯA ĐO/CHỜ QUYẾT),
  `LASER_SHEETS` (tọa độ lỗ M3, dung sai ±0,5 mm, kerf "CHƯA ĐO"), `PETG_STL_LIST`,
  `BOM_ITEMS` (có giá từng món, món chưa có giá ghi "chưa có giá"), `PORT_BUDGET`
  (4 TT + 5 servo, S5 dự phòng), `VERIFICATION_GATES` (V-29/V-1/V-C1/V-C2 chặn cắt,
  đều "CHƯA ĐO THẬT"), `ASSEMBLY_STAGES` 10 bước (đã tách C09/C10/C11/C12 + dụng cụ).
- **Kiểm tra độc lập:** `scripts/audit_cad.ts` (quét va chạm 91 cặp module ở lắp ráp
  + phân rã 25/50/75% + 3 tư thế tay; đo bounding box 14 module so `dimensionsMm`
  ≤1 mm; tính `massG` từ thể tích × khối lượng riêng; đo R01 3D mọi tư thế;
  kiểm căn đế cờ) — script đã đọc text, import của nó khớp hết exports hiện tại
  (xem §6). **Script này CHƯA ĐƯỢC CHẠY trong phiên này** (cấm chạy theo nhiệm vụ).

## 5. CHƯA SỬA ĐƯỢC / CÒN NỢ

### 5.1. Mô phỏng — ĐÃ SỬA Ở LỆNH 03 (xem §10, mục F). Nội dung dưới đây là trạng thái TRƯỚC Lệnh 03, giữ lại làm lịch sử.

- Vòng demo vẫn 24 s theo mốc `simTime`; bóng/cờ hiện-ẩn theo mốc thời gian; chưa
  có collision detection / logic kẹt bóng; bóng trên băng vẫn chạy theo `progress`
  (chưa chạy vì bị con lăn/băng tác động, chưa dừng vì bị S4 chặn theo nghĩa vật lý
  — S4 hiện chỉ là góc xoay cánh cửa, chưa chặn bóng nào); cờ vẫn hiện-ẩn tức thời
  (`flagGroup`/`plantedFlag`), chưa có chuyển động rơi 30 mm vào lỗ Ø45 (P2-11)
  và chưa kiểm tra lệch tâm ±7,5 mm / thử V-30 5/5.
- Nhịp băng: `beltSpeed 0,22 × 0,35` vòng/s → ~13 s/vòng trong khi đường đua
  308,54 mm ở 200 mm/s chỉ ~1,5 s/vòng từ đầu làn 1 tới trạm (P1-11 chưa khớp
  hẳn — tốc độ hiển thị và tốc độ bóng chưa đồng bộ).
- **Cần làm tiếp (vòng sau):** mô phỏng tương tác thật đủ chuỗi hút → truyền →
  phân loại → tay → vào khu → cắm cờ trong 180 s theo timeline §C.5
  (cờ 20 s + hút lượt 1 30 s + đặt 8 bóng 25 s + về đống 10 s + hút lượt 2 30 s +
  đặt lượt 2 25 s + đệm 40 s) và checklist tương tác 14 điểm
  (C-THU-01–06, C-THA-01–06, C-TIME-01–02); logic đọc TCS3200 2 lần/bóng +
  "không rõ" + còi + nút PS2 "đồng bộ lại hàng đợi" + nút nhả cờ riêng (P0-14 —
  hiện drawer/dock chưa có 2 nút này); xung S4 mở ~1 s cho đúng 1 bóng (hiện pha 2
  mở ~0,9 s nhưng chưa gắn với 1 bóng cụ thể nào); M3 kẹt >3 s tự ngắt + còi (R-C1).

### 5.2. Số đo thật — toàn bộ còn "chưa đo — phải đo thật"

- **4 gate P0 chặn cắt (P0-10):** V-29 (lỗ cờ 9 hạng — mọi kích thước cờ để dạng
  tham số `flagHoleDistanceMm`, mặc định 204,5), V-1 (mạch ThingBot — khay giữ
  rãnh trượt 30 mm ±15 mm), V-C1 (hút gầm 20/20), V-C2 (đọc màu FIFO ≥19/20).
  **CẤM cắt laser / in 3D trước khi đo xong.**
- V-3 (kích thước TT thật — gá động cơ để rãnh điều chỉnh), V-9 (stall MG996R/SG90
  thật — nếu stall <9,4 kg·cm thì S2 **bắt buộc lên 5:1** theo §4.4; mô-men mang cờ
  80 g đã tính 4,29 > 3,76 kg·cm nếu stall thật = 9,4), V-10 (chuẩn TCS tĩnh),
  V-C3 (cua U 20 bóng kẹt 0 — quyết định giữ racetrack hay chuyển băng thẳng),
  V-C4 (gắp trạm 10/10 với ngón 28 mm — bắt buộc trước khi tin ngón ngắn),
  V-C6 (võng đầu tay ≤5 mm), V-C7 (giữ/nhả cờ 5/5), V-30 (cắm cờ 5/5),
  V-C9 (CoG Z ≤170 mm — `computeLiveR01.cogZMm=118` chỉ là ước tính, chưa đo).
- Khía chống lăn ngược C04-4 để dạng tham số (tạm 1,5 mm), chốt sau V-C1.
- Vị trí trục bánh theo Y (C02-1, `wheelCenterYNominal=128`) chưa đo thật.
- Kerf laser / khe lắp / độ rơ bánh răng Z12/Z48 (≤0,3 mm) / khổ máy in tối thiểu:
  ghi "CHƯA ĐO" trong code — đo trên máy thật rồi mới ghi số.

### 5.3. Hồ sơ chế tạo file rời — không thuộc phạm vi code

- File DXF/SVG từng tấm + file STL từng chi tiết PETG chưa được sinh ra trong đợt
  này (code chỉ có `LASER_SHEETS`/`PETG_STL_LIST` dạng dữ liệu + tọa độ lỗ);
  BOM có giá nhưng là "giá tham khảo VN 2026", 2 món ghi "chưa có giá" (cắt laser,
  mạch ThingBot) — cần báo giá thật trước khi chốt tổng.
- `dimensionsMm` (14 module) và `massG` khai là "đồng bộ từ kiểm đo hình học
  `audit_cad.ts`" — **chưa chạy lại được trong phiên này** nên chưa xác minh độc lập
  bằng thực thi; cần chạy `scripts/audit_cad.ts` (hoặc CI/Vercel) và đối chiếu kết
  quả trước khi báo cáo vòng 2.

### 5.4. Cua U — ĐÃ CHỐT Ở LỆNH 03: R=25, tâm Y≈210–213 (ông chủ, xem §10 + bản copy `docs/concepts_3_mau.md` §C.3/R-C8). Nội dung dưới đây là trạng thái TRƯỚC khi chốt, giữ lại làm lịch sử.

- R=25/tâm Y=210 chỉ là **đề xuất chờ duyệt** trong code; nếu ông chủ chọn R≈40
  (nới làn ra 80 mm) thì phải sửa `SPEC_C` + tuyến băng + `RACETRACK_TOTAL_BELT_MM`
  + sức chứa + nhãn, rồi chạy lại audit. Mép trong r=3 mm (nếu R=25) là điểm phải
  thử kẹt V-C3.

## 6. KIỂM CHỨNG ĐÃ LÀM TRONG PHIÊN (không chạy build)

1. **Quét tĩnh import/export toàn bộ `src/`** (script Python chỉ phân tích text,
   `/tmp/bot3_scan.py`): 11 file TS/TSX — **0 lỗi**: mọi import đều khớp export,
   mọi file import đều tồn tại. Riêng 2 lỗi Vercel:
   `sampleBallPathWorld` và `R01_POSE_AUDIT` nay **CÓ export**.
   Import của `scripts/audit_cad.ts` cũng khớp hết exports hiện tại.
2. **Tính tay độc lập:** số R01 3 tư thế (§1b), quy đổi progress→s→Y (§1a),
   đầu tay các pose (pickup/R1/R2/R3/cờ, §3.4), L_max liên động (L460@+11° →
   worst 507 mm FAIL; L460@−35° → Z=−53,8 mm), tâm cờ (−205,3 / 264,6, lệch lỗ
   0,8 mm), pitch Z48/Z12 (m=1,25 → 30,0/7,5 mm, tâm cách 37,5 mm).
3. **Đọc text kiểm chứng head `2e1501b`** (§4): S2 Z48, TCS 15 mm ngang, Lf=28,
   liên động, khe trượt 0,50 mm, dầm Z=72–82, cua U "chờ duyệt".
4. **Chưa kiểm chứng được:** build thật trên Vercel (để phía deploy lại),
   chạy `audit_cad.ts` (cấm chạy), đo `dimensionsMm`/`massG` bằng thực thi,
   mọi phép đo phần cứng (§5.2).

## 7. FILE ĐỔI / TẠO (so với head `2e1501b`, trong `~/workspace/fanroc-bot3/`)

| File | Thay đổi |
|---|---|
| `src/three/geometryBuilders.ts` | + `sampleBallPathWorld` (kèm ghi chú kiểm chứng cửa sổ cảm biến); + `progress` vào `SimBallVisual`; + `queueBalls`/`plantedFlag`/`scoredBalls` vào `AnimatedParts` + dựng scoredBalls + đặt vị trí `fallingFlagGroup` đúng tâm lỗ; ống cao su con lăn Ø43,2→Ø44 (r 21,6→22,0, dài 194→196); lỗ ổ trục r 3,3→3,2 (Ø6,6→Ø6,4 khớp DXF) + sửa comment |
| `src/data/thingbotSpecs.ts` | + `R01_POSE_AUDIT` (3 tư thế) + interface `R01PoseAuditRow`; sửa `tipTargetMm` cờ −204,5→−189,1; sửa `SCORING_TABLE` cờ 433/447→431/443 |
| `src/components/CadViewport.tsx` | Import `checkFlagReleaseInterlock`/`clampSafeArmLength`; sửa số pha về CAD (431/+10,3°; 295,1/−32,8°; 326,3/−15,1°; 349,4/−9,1°; cua U "R=25 đề xuất — CHỜ DUYỆT"); S4 đóng khi tay ở trạm; nhả cờ qua liên động; kẹp cứng L-theo-góc cho mọi target; cửa sổ đèn LED 0,21–0,29→0,00–0,085; + `matchClockS` 180 s vào `SimulationStatus` |
| `src/App.tsx` | Import `clampSafeArmLength`; kẹp L cho thanh trượt tay; mặc định lỗ cờ 200→204,5; hiện đồng hồ trận 180 s ở dải pha |
| `src/components/SpecsAndCalibrationDrawer.tsx` | Không đổi (chỉ cần `R01_POSE_AUDIT` đã bổ sung) |
| `src/components/BottomControlDock.tsx` | Không đổi đợt này (2 nút PS2 "đồng bộ lại hàng đợi" + "nhả cờ riêng" thuộc phần mô phỏng tương tác §5.1) |
| `docs/BUILD_NOTES_BOT3.md` | Mới (file này) |
| `scripts/audit_cad.ts` | Tải về nguyên văn từ repo để đọc/kiểm chứng import (không sửa, không chạy) |

## 8. ĐỐI CHIẾU LỆNH 01/02 (tóm tắt trạng thái sau đợt này)

| Mục | Trạng thái trong code |
|---|---|
| P0-01 preview kẹt | Không sửa được từ phía code text (cần chạy/preview thật trên Studio/Vercel để chẩn đoán) — 2 lỗi build đã sửa là 1 phần nguyên nhân có thể; còn lại để deploy lại kiểm chứng |
| P0-02 DXF/SVG, P0-03 STL, P0-04 BOM giá thật, P0-05 video | Dữ liệu trong code đã có (LASER_SHEETS/PETG_STL_LIST/BOM_ITEMS); file DXF/STL/video rời chưa có — agent hồ sơ làm sau |
| P0-06 S2 4:1 | Xong (đã có ở head + tính lại theo tỉ số thực) |
| P0-07 TCS 15 mm ngang | Xong (đã có ở head; cửa sổ LED sửa theo vị trí thật §1a) |
| P0-08 R01 cờ (ngón kẹp) | Xong (Lf=28, đo tới mặt trước nhất thật; bảng audit §1b) |
| P0-09 liên động L-theo-góc | Xong (hàm đã có; nay thực thi cả ở tick mô phỏng + thanh trượt App) |
| P0-10 4 gate P0 | Chưa đo — chặn cắt, để tham số (xem §5.2) |
| P0-11 tọa độ lỗ M3 | Dữ liệu LASER_SHEETS đã có; đối chiếu lỗ 2 mặt + DXF rời còn nợ |
| P0-12 thu, P0-13 thả, P0-14 FIFO, P0-15 liên động nhả cờ, P0-16 mô phỏng vật lý | P0-15 xong (thực thi trong code); còn lại chưa — mô phỏng vẫn kịch bản-thời-gian (§5.1) |
| P0-17 dầm/con lăn, P0-18 cua U | Hình học đã sửa ở head (dầm Z=72–82, sàn/tường cua cùng chiều, trong khung Y≤260); bán kính cua CHỜ QUYẾT |
| P1-01 cua R25 vs R40 | CHỜ QUYẾT — giữ nhãn đề xuất, không tự chọn |
| P1-02 khe trượt ≤0,5 | Xong (0,50 mm/bên) |
| P1-03 bảng R01 đo từ mô hình | Một phần: `R01_POSE_AUDIT` từ `computeLiveR01` (công thức, chưa phải đo mesh 3D) — cần chạy `audit_cad.ts` §3 để đối chiếu số đo mesh |
| P1-04/06/22/23 phân rã/bấm mảnh/lắp | Code đã có (slider, raycast, drawer 10 bước); chưa kiểm chứng khi chạy (cần preview) |
| P1-05 vị trí thả cờ trúng lỗ | Tính lại trong code (tâm cờ −205,3 vs lỗ −204,5, lệch 0,8 mm); thử V-30 5/5 trên núi thật còn nợ |
| P1-07 cân tay V-C8 | Chưa cân — số 0,70 kg là ngân sách, `massG` từ thể tích (chưa chạy audit) |
| P1-08 rãnh trượt mạch | Hình học + DXF đã có rãnh 30 mm thật; kích thước mạch chờ V-1 |
| P1-09 S4 | Xong trong mô phỏng (§3.1) |
| P1-10 timeline 180 s | Một phần: đồng hồ 180 s đã có; timeline §C.5 + lượt 1 đầy 8 bóng chưa |
| P1-11 nhịp băng | Chưa khớp hẳn (§5.1) |
| P1-12 1 unit = 1 mm | Xong (MM=1.0) |
| P1-13 dimensionsMm 14/14 | Khai "đồng bộ từ audit" — chưa chạy lại được (§5.3) |
| P1-14..P1-21 xuyên nhau | Đã sửa ở head theo comment/code (dầm, rack/pinion, cổ tay, servo S1/S2, M4, puli, cờ, dốc, trụ) — cần chạy `audit_cad.ts` để xác nhận 0 cặp |
| P1-24 xuyên nhau vị trí trung gian | Chưa chạy được — `audit_cad.ts` §4 quét 25/50/75% + 3 tư thế tay, để chạy ngoài phiên này |
| P2-01..P2-17 | Phần lớn đã sửa ở head (một bộ số L/góc/đầu tay; tiết diện ống 1 số; gối X=20/220; hộp R01 300×300×850; ống đoạn 3 PETG; tên tab; explodeOffset không xuống dưới sàn); P2-08 kerf, P2-09 khổ máy in, P2-11 rơi cờ 30 mm còn nợ (xem §5) |
| Lệnh 02 §3 (56 mảnh) | Bảng `SUB_PARTS_56` đã có đủ 56 mảnh với trạng thái CHỐT (39) / CHƯA ĐO (14) / CHỜ QUYẾT (3 cua U) |
| Lệnh 02 §4.3–§4.12 | Đã phản ánh trong code: ngón ≤36 (dùng 28), liên động, bảng R01, S2 4:1 + cảnh báo stall, TCS ngang, tầm với CAD, võng ≤5 mm (ngân sách, chưa đo V-C6), kẹp <44 mm, con lăn cao su, khe ≤0,5 mm, V-29 tham số |

## 9. HỒ SƠ CHẾ TẠO — LỆNH 03 (agent hồ sơ, 02/12/2026)

**Quyết định ông chủ đã chốt (hồ sơ theo, §8 có chỗ cũ nay thay đổi):** cua U **R=25, tâm
Y=210** (P1-01 / P0-17/P0-18 không còn "CHỜ QUYẾT" — còn lại thử V-C3); **L cờ = 431 mm
đo tới ĐIỂM KẸP** (số 446,7 mm là L tới gốc cổ tay, sai nếu dùng làm L — đã sửa mọi chỗ
trong hồ sơ; bảng R01 cũ ghi 481,1 mm theo 446,7 đã bỏ, số đúng 476,6/479,6 mm theo
`computeLiveR01` — **nay hiệu chỉnh +11 mm thành 487,6/490,6 mm** (xem "Đồng bộ cuối
Lệnh 03" dưới đây: mép sau nhất Y=271, không còn 260);
S2 giữ 4:1, CHỜ V-9 (stall <9,4 kg·cm thì lên 5:1).

**Độ phủ hồ sơ: 25/56 → 40/56 mảnh** (laser 14, STL 15, mua sẵn/BOM 11; còn thiếu 16:
C01-5, C02-2, C03-3, C04-4, C05-7, C06-1, C06-2, C07-2, C08-3, C08-4, C09-2, C09-3,
C09-4, C10-2, C11-2, C12-4 — xem `docs/che-tao/README.md` §5).
**Đồng bộ cuối Lệnh 03 (02/12/2026): 40/56 → 41/56** (thêm pinion S1 C09-2; còn thiếu 15,
không còn C09-2 trong danh sách thiếu).

| Mục | Trạng thái sau Lệnh 03 (hồ sơ, không phải code) |
|---|---|
| P0-02 laser | **7/7 tấm có SVG + DXF** (DXF R12 sinh từ đúng số `LASER_SHEETS`, đã kiểm tra cấu trúc + tọa độ lỗ/rãnh); 2 tấm cấm cắt (C05_u chờ V-C3, C14_1 chờ V-1); đường bao từng chi tiết trong tấm gộp vẫn cần DXF từ mô hình 3D |
| P0-03 STL | **11/11 mục có STL thật** (12 file — pinion S1 đã có file riêng), bbox đo lại khớp spec; 3 mục còn CHƯA ĐẠT để in (chụp C04-6 chờ V-10, khối bao C06-3 chờ V-9 vẽ lại, kẹp C12-1 rãnh V tạm chờ V-C4); Z12 và pinion S1 chưa có lỗ spline (chờ V-9; N-P0-02 đã xong) |
| P0-04 BOM | **Đồng bộ 12/12 món** `BOM.csv` ↔ `BOM_ITEMS` (script so khớp, tổng phần đã có giá 1.337.000₫); b03/b08 vẫn chưa có giá, tổng tuyệt đối CHƯA CHỐT |
| P0-11 lỗ M3 | Đã có bảng đối chiếu [laser/DOI-CHIEU-LO-M3.md](che-tao/laser/DOI-CHIEU-LO-M3.md): 26 lỗ + 4 rãnh có trên bản vẽ so với 83 ốc — **53 ốc chưa có lỗ đối chiếu**; lỗ trục pinion Ø10 (Y=241, Z=172,98) đã đồng bộ (§5 mới) nhưng **chưa có trên tấm laser C07-1** — bổ sung trước khi cắt |
| P1-06 trình tự lắp | Đã soát lại 10 bước; **bước 5/6 ĐÃ ĐỒNG BỘ đồng trục S1/S2 (N-P0-01/N-P0-02 xong)** — số lắp cuối + cách kiểm đồng trục đã ghi trong từng bước; bước 3 (cua U R=25 đã chốt, chờ V-C3), bước 10 (khay C14-1 đã có SVG+DXF, cấm cắt tới khi V-1 xong) |
| P1-07 cân tay | Đã có bảng khối lượng [bom/KHOI-LUONG.md](che-tao/bom/KHOI-LUONG.md): tổng 2.384 g khai tay, tay+kẹp 456 g (ngân sách ≤700 g); **lệch 17 g với số vòng 1 (2.367 g) chưa giải thích được** — chuỗi "2367" không tìm thấy trong repo/research_notes; cần chạy `audit_cad.ts` hoặc cân thật V-C8/M-m |
| R01 / N-P2-02 | Bảng R01 đã đồng bộ L=431 + **bích S2 tới Y=271** sau khi dời tuyến +6 mm (chìa sau khung 11 mm, không còn ~1 mm); răng Z48 giữ Y≈261,2; **bảng R01 hiệu chỉnh tay +11 mm mọi tư thế** (cất 278, cờ 487,6, khóa 495,4 — biên khóa chỉ còn 1,6 mm worst) vì `computeLiveR01` hardcode mép sau 260 mm — cần sửa code (`rearmostYMm` = max(260, 271)); khẳng định cũ "Y≤255" là sai — nắp hộp số phải trong Y≤258 |
| 4 gate P0 | Vẫn chưa đo (V-29, V-1, V-C1, V-C2) — **cấm cắt/in loạt** tới khi đo xong |
| Mâu thuẫn mới ghi nhận | Tọa độ pin (52,194) vs (44,206); GY-31 31×31 không vừa chụp 26 mm; `SPEC_C.sensorY=146` đã cũ (cảm biến thật Y=142) — xem `docs/che-tao/README.md` §6 |

### Đồng bộ cuối Lệnh 03 — khớp S1/S2 (agent hồ sơ, 02/12/2026)

Nguồn số: `BUILD_NOTES_BOT3.md` §10.1–10.2 + `geometryBuilders.ts` (agent xây dựng, build
pass). Hồ sơ đã đồng bộ, không còn cảnh báo "chờ đồng bộ" ở bước lắp 5/6.

| Mục | Số cuối đã đồng bộ vào hồ sơ |
|---|---|
| S1 (N-P0-01) | Servo → arm-local (23, 34, −64); spline → (0, 34, −74) = đúng tâm pinion; ăn khớp rack giữ (đáy pitch 20,25 vs đỉnh rack 20,2); thân servo x[3,43] chạm mặt pinion x=3, không xuyên. |
| S2 (N-P0-02) | Tuyến dời +6 mm về sau (Y): servo → (X=161,5; Y=251; Z=172,98), giá đỡ 36 mm → (X=161,5; Y=251; Z=158,98), trục nối Ø6×31 tâm X=203, pinion Z12 → (X=214,5; Y=241; Z=172,98), lỗ trục Ø10 trụ phải → (Y=241; Z=172,98); pinion chạy trên vòng tròn tâm pivot cách tâm đúng 37,5 mm nên ăn khớp Z48 không đổi, giữ 4:1; bích servo cắt 52→40 mm; ổ bi 606ZZ dạng vành (ngoài Ø15,2, lỗ Ø6,2, dày 8 mm); hở mép vách 0,84 mm (đo mesh thật Lệnh 04; số 1,46 mm cũ tính tay là SAI), hở tấm đáy 4,8 mm ở −35°; audit sạch ở mọi tư thế tới giới hạn −35°. |
| Pinion S1 C09-2 | Đã có STL `che-tao/stl/c09-2_pinion-S1.stl` (Z22, m=1,25, dày 6 mm; bbox đo 29,98×29,83×6,00 mm, đỉnh xa tâm nhất đúng 15,00 mm; **chưa có lỗ spline** — chờ V-9 như Z12). Độ phủ hồ sơ **40/56 → 41/56**. |
| Lỗ trục pinion Ø10 | Đã đồng bộ vào [laser/DOI-CHIEU-LO-M3.md](che-tao/laser/DOI-CHIEU-LO-M3.md) §5 (Y=241, Z=172,98) — **chưa có trên tấm laser C07-1**, bổ sung vào DXF/SVG trước khi cắt. |
| R01 hiệu chỉnh +11 mm | Mép sau nhất nay là bích S2 Y=271 (không còn khung Y=260) → bảng R01 trong hồ sơ đã cộng tay +11 mm mọi tư thế (cất 278/281, cờ 487,6/490,6, khóa 495,4/498,4). **Biên khóa góc dương chỉ còn 1,6 mm worst — cần hội đồng xem lại.** Nguyên nhân: `computeLiveR01` hardcode `rearmostYMm` = 260 — cần sửa code rồi chạy lại (việc của agent xây dựng). Bảng R01 trong §1 file này (476,6/479,6) nay đã cũ theo hiệu chỉnh này. |

**Hai chỗ số trong bản giao việc / comment code đã đính chính khi đồng bộ (ghi rõ để
không ai dùng lại số cũ):** (1) spline S2 X=**184,5** theo code (servo X=161,5 + offset
+23) — số 197 trong bản tóm tắt giao việc là số cũ ở bước sửa 1 (servo X còn 174);
(2) bích S2 Y tới **271** (BUILD_NOTES §10.2 + hình học flange trong `createMG996RMesh`:
bích 40 mm bằng bao thân) — comment trong code còn ghi "bích servo Y tới 277" là số cũ
trước khi cắt bích 52→40 mm (không sửa code theo nhiệm vụ này, chỉ ghi chú ở đây).

---

## 10. LỆNH 03 — CODE (agent xây dựng, 02/12/2026; KHÔNG push git)

**Quyết định ông chủ đã chốt (không đổi):** (1) cua U **R=25, tâm Y≈210–213**;
(2) **L cờ = 431 mm tính từ ĐIỂM KẸP** (446,7 mm gốc cổ tay là SAI, lệch lỗ 16,3 mm);
(3) **S2 giữ 4:1 (Z48/Z12)**, CHỜ V-9 đo stall thật — nếu stall <9,4 kg·cm thì S2 phải lên 5:1
(ghi rõ điều kiện trong code + dưới đây, KHÔNG tự chốt 5:1).

**Kiểm chứng cuối phiên:** `tsc --noEmit` 0 lỗi; `vite build` PASS (1,91 s, 1673 modules);
`scripts/audit_cad.ts` chạy được (sandbox `/tmp/bot3-build`, KHÔNG chạy trong workspace):
**33 cặp xuyên nhau trên 7 lần quét chuẩn** (baseline code cũ 37 cặp → giảm 4, toàn bộ nhờ ổ bi vành,
xem §10.7) + **8 cặp ở tư thế R1** (lần quét MỚI thêm ở Lệnh 03, xem §10.8). Giữ nguyên 2 export
`sampleBallPathWorld`, `R01_POSE_AUDIT` + 3 thuộc tính `queueBalls`, `plantedFlag`, `scoredBalls`.

### 10.1. A — S1 đồng trục (N-P0-01) — `geometryBuilders.ts`

- Servo S1 dời từ arm-local (−23,34,−56) sang **(23,34,−64)**, `rotation.z = +π/2`.
  Spline local (0,23,−10) → arm-local **(0,34,−74) = đúng tâm pinion** (0,34,−74),
  trục spline −X trùng trục pinion. Ăn khớp rack giữ nguyên: đáy pitch pinion 20,25 vs đỉnh rack 20,2.
- Thân servo arm-local x[3,43], y[24,44], z[−84,−44]: mép x=3 chạm đúng mặt phẳng x=3 của pinion
  (dày 6 mm, x[−3,3]) — chạm mặt, không xuyên thể tích (audit xác nhận: không còn cặp S1 nào).
  Thân thò 14 mm khỏi khe trụ 58 mm theo X (x spec [173,213], khe X[141,199]) — ở vùng Y/Z không có trụ.

### 10.2. B — S2 đồng trục + dời tuyến +6 mm Y + cắt bích (N-P0-02) — `geometryBuilders.ts`

- **Đồng trục (bước 1):** servo S2 từ world (174,162,5,235) sang **(174,172,5,245)**;
  spline local (0,23,−10) với `rotation.z=−π/2` → **(197,172,5,235) = đúng trục pinion Z12**
  (trục spec Y=235, Z=172,5). Trục nối rút còn dài 18, tâm X=209. (197 là giá trị BƯỚC 1,
  servo X còn 174; sau khi dời X về 161,5 ở bước 2 → spline X=**184,5** — xem ghi chú §10 đầu.)
- **PHÁT HIỆN audit (bước 2 — quét tư thế R1 −30,7° và giới hạn liên động −35°):** nâng servo lên
  Z=172,5 để đồng trục đã đưa thân servo (40 mm — rộng hơn khe giữa 2 vách tay Đoạn 1 là 39 mm)
  vào đúng đường quét của mép dưới vách tay: ở Pickup −30° chỉ hở ~0,5 mm, tới **R1 −30,7° đã xuyên
  thật** (c08↔c09), tới −35° xuyên cả bích (c08↔c10). **Dời X KHÔNG sửa được** (xuyên theo Y/Z,
  không theo X — đã thử X=161,5: vẫn xuyên ở −31°).
- **Cách sửa (bước 2): dời cả tuyến S2 +6 mm về sau (Y)** — servo → **(161,5, 172,98, 251)**,
  giá đỡ → (161,5, 158,98, 251) thu hẹp 36 mm, trục nối dài 31 mm tâm X=203,
  pinion Z12 → **(214,5, 172,98, 241)**, lỗ Ø10 trụ phải → **(Y=241, Z=172,98)**.
  Pinion chạy trên vòng tròn tâm pivot, cách tâm đúng 37,5 mm (ΔZ = −√(37,5²−6²) = −37,017),
  nên ăn khớp Z48 KHÔNG đổi, tỉ số vẫn 4:1; cung răng Z48 −155°..−25° vẫn phủ hướng ăn khớp −80,8°.
  Sau dời: thân y[231,271] z[162,98,182,98] — **hở mép vách tay 0,84 mm ở −35°** (đo mesh thật
  Lệnh 04; số 1,46 mm cũ tính tay là SAI — đã kiểm chứng bằng audit: sạch ở mọi tư thế tới −35°).
  Bích servo Y tới 271 (R01 cất vẫn đạt, giới hạn 300).
- **Cắt bích servo 52→40 mm (bước 3 — `createMG996RMesh`, dùng chung S1+S2):** bích cũ dài 52 mm
  (thò 6 mm mỗi bên vượt thân 40 mm) là SAI so với servo thật — tai bắt MG996R nằm trong bao chiều cao
  thân. Bích 52 mm đã cạ mép dưới tấm đáy tay Đoạn 1 (`s1Bot`, y=−19) khi tay nghiêng −30°..−35°
  (xuyên ~0,7 mm). Cắt về 40 mm → **hở mép tấm đáy 4,8 mm ở −35°** (tính tay, audit xác nhận sạch).
  Chỉ làm bích NHỎ lại nên không sinh va chạm mới cho S1 (audit xác nhận).
- **Ổ bi 606ZZ dạng vành (bước 4 — C07):** ổ cũ mô hình ĐẶC (không lỗ) khiến audit báo giả trục Ø6
  xuyên ổ. Mô hình lại dạng vành (ngoài Ø15,2, lỗ Ø6,2, dày 8 mm) — ổ thật có lỗ. Bỏ được cặp
  c07↔c08 ở mọi tư thế (4 lần quét). Khối lượng giữ nguyên (tag 12 g).

### 10.3. C — Cờ runtime đúng điểm kẹp + rơi có chuyển động (N-P1-02 + P2-11) — `CadViewport.tsx`

- `flagGroup.position` nay = đúng điểm kẹp (0,−25,−(L+12)) thay cho (−80,−(L+32)) cũ.
- Khi thả: cờ rơi có chuyển động (nội suy ease `flagFallT²`) từ điểm kẹp tới vị trí planted arm-local
  (0,−73,7,−433,3) trong 0,9 s — **tổng rơi 49,6 mm (19,6 mm tới miệng lỗ + 30 mm trong lỗ)**.
  Lưu ý: nhiệm vụ ghi "rơi 30 mm" nhưng số hình học thực từ điểm kẹp tới vị trí planted là 49,6 mm —
  ghi rõ cả hai con số, không ghi 30 mm tuyệt đối.
- Vị trí dựng lúc build (0,−25,−197) đã đúng — chỉ sửa khối runtime. Lệch tâm ±7,5 mm: điểm kẹp lúc cắm
  Y=−205,3 vs lỗ Y=−204,5 → lệch 0,8 mm (trong dung sai).

### 10.4. D — Thả bóng đúng tâm rãnh (N-P1-03) — `thingbotSpecs.ts` + `geometryBuilders.ts`

- Quy ước cũ "đầu tay = tâm bóng + 25 mm Z" là SAI. Đúng: **điểm kẹp = tâm bóng** (gốc cổ tay lệch
  khỏi điểm kẹp 25 mm hạ + 12 mm trước theo phương tay). Nghiệm đúng (tính lại độc lập):
  pickup **L=204,6 / −30,0°** (tâm bóng 60,80); R1 **L=308,2 / −30,7°** (−27,5,25);
  R2 **L=319,8 / −15,0°** (−79,100); R3 **L=356,4 / −8,6°** (−125,5,130).
  Góc R1 −30,7° còn biên 4,3° tới giới hạn −35° (tốt hơn biên 2,2° của giá trị cũ −32,8°).
- `POSE_PRESETS` + `SCORING_TABLE` + V-C6 cập nhật theo số mới; `gripperBallMesh` từ (0,−10,−22)
  → **(0,0,−12)** = đúng điểm kẹp spec.
- Gờ rãnh: R2 lấn bóng 1,3 mm, R3 lấn ~2,8 mm (tâm bóng tới góc gờ gần nhất <20 mm) → dời gờ
  R2 Y −58→**−56**, R3 Y −106→**−102,5** (cả hai hở bóng 0,6 mm).
- Đáy rãnh thật Z 5/80/110 (brief cũ 15/95/130 là SAI) → tâm bóng 25/100/130 mm.

### 10.5. E — Má kẹp ôm dưới xích đạo (N-P1-04) — `geometryBuilders.ts`

- `vPadBall` từ (side*2.5, 0, −17) → **(side*2.5, 0, −19)** (z −24..−14, toàn bộ DƯỚI xích đạo
  bóng tại z=−12 với tâm bóng mới (0,0,−12); tự khóa hình học). Độ sâu rãnh V còn chờ đo thật V-C4.

### 10.6. F — Mô phỏng theo sự kiện (P0-12/13/14/16 + P1-10/11 + P2-04) — `CadViewport.tsx` + `App.tsx` + `BottomControlDock.tsx`

- Bỏ vòng demo 24 s lặp (`simTime` đã xóa). Máy trạng thái: `flag` → `intake` → `pickup` → `place` →
  `done` (hết 180 s thì dừng, không lặp; bấm Chạy lại sau khi hết giờ thì reset).
- Bóng có trạng thái riêng (`pile`/`intake`/`belt`/`waiting`/`station`/`inGripper`/`placed`); băng chạy
  **35 mm/s** (~13 s/vòng, tổng đường ~453,5 mm); bóng vào khe khi cửa vào trống (không có bóng trong
  s ∈ [−170,−100]); khoảng cách tối thiểu 60 mm; TCS3200 đọc 2 lần trong cửa sổ s ∈ [−2,26]
  (lần 2 khi bóng đi thêm 6 mm), 2 lần khác nhau → "không rõ" + còi, đưa về Chữa Cháy, không tính điểm;
  FIFO thật; S4 chỉ mở ~1 bóng/lần khi trạm trống + tay không ở trạm + có bóng tới gần cửa (s ≥ 275);
  bóng tới cửa khi S4 đóng thì dừng ở s=295 (`waiting`), không đi xuyên; chờ >3 s → hiện trạng thái kẹt
  (`jammed`); đếm bóng đã đặt theo vị trí thật; điểm trực tiếp: cờ 20đ (40đ khi đủ 3 rãnh xanh) +
  rãnh xanh 5/10/15đ + bóng cam 5đ/bóng.
- Trạng thái khởi tạo = đúng cảnh 3D đã dựng: 4 bóng đầu ĐÃ qua cảm biến (s=290/240/190/35) nên vào
  thẳng FIFO; 4 bóng còn lại ở đống, vào khe từng quả một. Vị trí tĩnh 4 bóng ở đống cũ (X 90..166,
  Y −55..−99) **CHÌM TRONG bậc núi R2** — dời ra sàn trống bên trái núi (X<40); cùng 8 điểm
  `PILE_SPOTS` với `CadViewport.resetSim`.
- 2 nút PS2 mới trong `BottomControlDock` (chỉ hiện khi đang chạy mô phỏng): **"Đồng bộ lại hàng đợi"**
  và **"Nhả cờ riêng"** (tay quay về tư thế cắm cờ L=431, +10,3° rồi nhả khi đủ liên động).
- `SimulationStatus` thêm `placedGreen`, `placedOrange`, `flagPlanted`, `jammed`, `scorePts`;
  prop mới `simCommand: { resyncQueue, releaseFlag }`.

### 10.7. G/H/I/J — các sửa còn lại

- **G (N-P2-01):** `SPEC_C.sensorY` 146 → **142** (vị trí dựng thật; chỉ trong ghi chú).
- **H (N-P2-02):** sửa khẳng định sai "bích S2 Y≤255" — bích S2 tới Y=271, răng Z48 tới Y≈261,2,
  chìa sau khung 260 11 mm (R01 vẫn đạt, giới hạn cất 300); chỉ nắp hộp C08-3 gọn trong Y≤258.
- **I (P1-13):** đồng bộ `dimensionsMm` theo audit §1 đo từ mesh (module-level):
  C02 dài 152→150; C06 rộng 77→75; C07 73×133→72×125; C08 57×94×93→67×93×83;
  C09 rộng 53→65; C12 36×39→31×38; C13 30×78×140→45×78×141 (45 = lá cờ, spec cũ chỉ tính đế Ø30);
  C14 rộng 76→73. C01/C03/C05/C10/C11 giữ nguyên (lệch ≤0,5 mm). C04 KHÔNG đổi (đo module lệch 0,3 mm;
  số "dài lệch 2" vòng trước là đo mảnh con, không phải module).
- **P2-13 (khối lượng): KHÔNG sửa `massG` theo audit.** Tổng khai 2.384 g vs vòng 1 ghi 2.367 g
  (lệch 17 g) **chưa giải thích được**; audit tính theo thể tích×density cho 1.911 g nên không dùng để
  đối chiếu (nhiều mesh thiếu tag khối lượng/density — vd C03 tính 308 g vs khai 152 g, C04 tính 44 g
  vs khai 146 g). Cần cân thật V-C8/M-m.
- **J (P0-04 + P2-10):** nút **Xuất BOM CSV** (`BOM_Bot3_MauC.csv`) và **Xuất BOM JSON**
  (`BOM_Bot3_MauC.json`) trong tab "14 Mảnh" của `SpecsAndCalibrationDrawer` (xuất thật từ `BOM_ITEMS`,
  12 món; 2 món chưa có giá ghi rõ "chưa có giá"; tổng phần có giá 1.337.000₫ — kiểm chứng bằng tay).
  Sửa lỗi `tsc` có từ trước (chưa từng chạy `tsc` nên chưa ai phát hiện): drawer dùng
  `r01Report.s2TorqueAfter4to1KgCm` — field này KHÔNG tồn tại trong `LiveR01Report`; sửa về
  `s2TorqueWithFlag80KgCm`.
- **Quyết định 3 (S2 4:1):** tỉ số trong code không đổi (Z48/Z12 = 4,0). Comment điều kiện V-9 tại
  `SPEC_C.mg996rStallNominalKgCm: 9.4`: "S2 GIỮ 4:1; NẾU stall thật <9,4 kg·cm thì S2 BẮT BUỘC lên 5:1
  (3,43 kg·cm với cờ 80 g) — KHÔNG tự chốt 5:1 khi chưa đo V-9."

### 10.8. Kết quả `scripts/audit_cad.ts` (Lệnh 03 — chạy bằng `tsx`, lần đầu chạy được)

- **§1 bounding box:** C01/C03/C05/C10/C11 đúng trong 0,5 mm; 8 module đã đồng bộ (xem §10.7-I).
  Tổng khối lượng audit tính 1.911 g (không dùng để đối chiếu — xem P2-13).
- **§2 explode:** 25%/50%/75%/100% đều minZ = 0,0 mm PASS.
- **§3 R01 3D mọi tư thế (dùng `POSE_PRESETS` mới): TẤT CẢ PASS.** Stowed 292×278×258,9;
  flag 292×495,5×319,6; pickup 292×278×246; r1 292×338,3×295; r2 292×378×246; r3 292×419×249,5.
  Flag Base → X=170,0, Y=−205,3 (lệch lỗ 0,8 mm), Z=179,6 (rơi thẳng vào lỗ Ø45).
- **§4 quét va chạm — 33 cặp trên 7 lần quét chuẩn** (lắp ráp 6, phân rã 25% 9 / 50% 3 / 75% 1,
  pickup 5, R3 4, cờ 5). Baseline code cũ (head `1797868`): 37 cặp → **giảm 4** (c07↔c08 ở 4 lần quét,
  nhờ ổ bi vành §10.2). **Lệnh 03 thêm ròng 0 cặp mới ở các tư thế chuẩn** (2 cặp do dời S2 ở tư thế
  cũ −31° đã sửa xong bằng dời +6Y + cắt bích; ở tư thế đúng −30° không còn).
- **33 cặp còn lại đều CÓ TỪ TRƯỚC** (baseline): lắp ráp 0% 6 cặp (c01↔c03 ống con lăn xuyên sàn bụng;
  c04↔c05 puli vs tường dốc; c05↔c06 vách làn vs đế trạm; c09↔c10 rack vs rãnh Đoạn 1 ~1,2 mm;
  c11↔c12 Đoạn 3 vs kẹp S3; c12↔c13 cột cờ trong kẹp — tiếp xúc theo thiết kế); phân rã 13 cặp
  (va chạm trên đường tách module, chủ yếu c01 vs c03/c04/c05/c06/c07/c14); pickup c06↔c12 (kẹp vs
  tấm chặn mũi trạm — lấn 1,6 mm theo Y) + c11↔c12; R3 c11↔c12; cờ c11↔c12 + c12↔c13.
  Phân loại: một phần là tiếp xúc/chồng lấp theo thiết kế hoặc mô hình thiếu lỗ khoét thật
  (trục đi qua ổ, cột cờ trong rãnh V kẹp), một phần là xuyên thật nhỏ (c01↔c03, c04↔c05, c05↔c06,
  c09↔c10, c06↔c12) — **hội đồng quyết định ở vòng sau; Lệnh 03 không sửa các cặp có từ trước
  ngoài c07↔c08 (ổ bi) và các cặp do chính Lệnh 03 sinh ra.**
- **Lần quét MỚI — tư thế R1 (L=308,2, −30,7°), thêm vào `audit_cad.ts` ở Lệnh 03** (audit chuẩn
  trước đây không quét R1 nên bỏ sót): **8 cặp**, gồm 4 cặp có từ trước (c01↔c03, c04↔c05, c05↔c06,
  c11↔c12) + **4 cặp MỚI PHÁT HIỆN (có từ trước, không do Lệnh 03)** — xem §10.9.

### 10.9. PHÁT HIỆN MỚI — tay va trạm chờ / dầm trước / con lăn ở tư thế R1 (P0, cho Lệnh 04)

- Ở tư thế R1 (L=308,2, −30,7°), ống tay Đoạn 2/3 đi xuyên **tấm chặn mũi trạm chờ `stFront`
  (X 146..196, Y 37..40,5, Z 60..92)** — đáy ống ở Y=38 là Z≈79, thấp hơn đỉnh tấm 92 khoảng 13 mm
  (c06↔c10, c06↔c11); đồng thời ống Đoạn 3 xuyên **dầm trước khung** (c01↔c11, Y 4..24, Z 72..82)
  và chạm nhẹ **con lăn hút** (c03↔c11, ~3 mm). Ở R2 (−15°) và R3 (−8,6°) tay đi cao hơn nên
  KHÔNG va — chỉ R1 (góc dốc nhất) bị. Tư thế cuối R1 tự nó đã xuyên trạm/khung nên không có đường
  đi nào tránh được (không phải lỗi đường đi, là lỗi tư thế).
- **Chưa sửa ở Lệnh 03** (nằm ngoài danh sách A–M; sửa trạm sẽ đổi tư thế pickup + mô phỏng đã kiểm
  chứng). **Hướng sửa đề xuất cho Lệnh 04 (đội ý tưởng/hội đồng quyết):** (a) hạ đỉnh tấm chặn mũi
  `stFront` từ Z=92 xuống ≤74 mm (vẫn chặn được bóng Ø40 nhờ gờ 14 mm + 2 vách bên + ngón S4);
  hoặc (b) khoét rãnh cho tay qua tấm chặn mũi (rộng 40 mm, X 150..190, sâu tới Z≤74); hoặc
  (c) dời trạm chờ về sau ~25 mm (đổi tư thế pickup — tốn kém nhất). Cần đo thật V-C1/V-C4 trước khi chốt.
- Liên quan: ở Pickup, kẹp vs tấm chặn mũi lấn 1,6 mm theo Y (c06↔c12, có từ trước) — kẹp hơi quá
  đà về trước 1,6 mm; sửa cùng đợt với tấm chặn mũi.

### 10.10. Điều kiện còn chờ (giữ tham số, không bịa)

- V-9 (stall MG996R/SG90 thật) → quyết S2 4:1 hay 5:1; V-29 (lỗ cờ 9 hạng) → chốt L cờ + dài vươn;
  V-C4 (độ sâu rãnh V kẹp) → chốt má kẹp; V-1 (mạch ThingBot), V-C1 (hút gầm), V-C3 (cua U 20 bóng),
  V-C6 (võng đầu tay), V-30 (cắm cờ 5/5), V-C8/M-m (cân thật, đối chiếu khối lượng 17 g).
- **Cấm cắt laser / in 3D loạt** tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).
- Tư thế thả bóng cam `fire_zone` còn cao độ thả 56 mm (tư thế cũ L=225, −28°, chưa thuộc N-P1-03).
- §9 hồ sơ: bước lắp 5/6 "CHỜ ĐỒNG BỘ sửa đồng trục S1/S2" — nay code đã sửa xong (đồng trục S1 §10.1,
  S2 §10.2), hồ sơ có thể đồng bộ bước 5/6 theo số mới.

### 10.11. File đổi / tạo ở Lệnh 03 (code)

| File | Thay đổi chính |
|---|---|
| `src/data/thingbotSpecs.ts` | `sensorY` 146→142; comment điều kiện V-9 cho S2; `POSE_PRESETS` pickup/R1/R2/R3 theo điểm kẹp + `SCORING_TABLE` + V-C6; `dimensionsMm` đồng bộ 8 module (I); comment đồng bộ audit §1 + P2-13 |
| `src/three/geometryBuilders.ts` | S1 → (23,34,−64); S2 → (161,5, 172,98, 251) + giá đỡ 36 mm + trục nối 31 mm + pinion (214,5, 172,98, 241) + lỗ trụ (241, 172,98); ổ bi 606ZZ dạng vành; bích MG996R 52→40 mm; má kẹp z −19; `gripperBallMesh` (0,0,−12); gờ R2/R3 −56/−102,5; comment `sensorY`, `plantedFlag` (rơi 49,6 mm); `PILE_SPOTS` dời ra sàn trống |
| `src/components/CadViewport.tsx` | Viết lại mô phỏng theo sự kiện (F); cờ runtime = điểm kẹp + rơi 49,6 mm (C); `simCommand` prop |
| `src/App.tsx` | State `simCommand` + 2 handler; panel trạng thái "mô phỏng theo sự kiện · băng 35 mm/s" + hàng "Đã đặt thật" + điểm `scorePts/95đ` |
| `src/components/BottomControlDock.tsx` | 2 nút PS2 "Đồng bộ lại hàng đợi" + "Nhả cờ riêng" |
| `src/components/SpecsAndCalibrationDrawer.tsx` | Nút Xuất BOM CSV/JSON (J); sửa lỗi `tsc` `s2TorqueAfter4to1KgCm` → `s2TorqueWithFlag80KgCm` |
| `scripts/audit_cad.ts` | Thêm lần quét tư thế R1 (L=308,2, −30,7°) vào `scanConfigs` |
| `docs/concepts_3_mau.md` | **MỚI** — bản copy từ master `research_notes` (534 dòng) + sửa §C: cua U R=25/tâm Y≈210–213/tổng đường ~453,5 mm; tầm với theo điểm kẹp (204,6/308,2/319,8/356,4/431); L cờ 431 điểm kẹp; đáy rãnh 5/80/110; R01 cờ ~477 mm; R-C8; V-29/V-C5/V-C6; §C.5 timeline R1/R2/R3. Bản master KHÔNG sửa |
| `docs/BUILD_NOTES_BOT3.md` | Thêm §10 này; đánh dấu §5.1/§5.4 đã sửa ở Lệnh 03 |

## 11. LỆNH 04 — CODE + ĐỒNG BỘ HỒ SƠ (agent xây dựng, 02/12/2026; KHÔNG push git)

**Phạm vi:** sửa 2 liên động R01 (N-P0-03/N-P0-04) + hình học kẹp (N-P0-06) + va chạm R1
(N-P0-05) + tốc độ/độ dài băng (N-P1-10/16/17) + P1/P2 trong code + đồng bộ bản copy
`docs/concepts_3_mau.md` (§C + §7.3), hồ sơ R01 (`docs/che-tao/r01/R01-moi-tu-the.md`),
README hồ sơ (dòng C05-1) và BUILD_NOTES §10 (N-P2-03). Bản master concepts trong
`research_notes/` KHÔNG sửa. Backup Lệnh 03 tại `/tmp/bot3-l03-backup/`.

**Cách đo (áp dụng mọi mục):** đo mesh thật bằng script `/tmp/bot3-l04/measure.ts` (dựng mô hình
3D bằng three.js, đo `Box3` với visibility hiệu dụng, loại `gripperBallMesh`; hình cầu hiệu
chỉnh về bán kính thật ±20 mm, không dùng khối lập phương ngoại tiếp đã xoay) + chạy
`scripts/audit_cad.ts` bằng tsx (§1 kích thước module, §3 bảng R01, §4 quét va chạm).
Mọi số "trước" là số đo baseline Lệnh 03 (file `/tmp/bot3-l04/baseline.txt`); mọi số "sau"
là số đo sau sửa (`/tmp/bot3-l04/after_fix2.txt`, `/tmp/bot3-l04/audit_after3.txt`).

### 11.1. Liên động R01 (N-P0-03/N-P0-04) — `src/data/thingbotSpecs.ts`

- **Mép sau:** `rearmostYMm` hardcode 260 → `max(260, 271)` = 271 (thân/bích servo S2;
  trường mới `SPEC_C.s2RearmostY: 271`). Công thức cũ thiếu 11 mm mọi tư thế.
- **Mặt trước góc dương:** chỉ tính mũi ngón (y=−32) → thêm 2 ứng viên đúng: **góc má kẹp**
  arm-local (y=−33, z=−(L+30)): `frontY = 235 − 33·sinθ − (L+30)·cosθ`, và **góc thân
  servo S3** (y=0, z=−(L+25)). Mũi ngón không bao giờ vươn xa nhất (đã đo mesh) nên bỏ
  khỏi công thức. Công thức cũ thiếu góc má kẹp 8,3 mm ở tư thế cờ.
- **L_max(+11°):** 440 → **433,2 mm** (khóa cứng 433). L=440 cũ FAIL R01 thật: dài
  503,7/worst 506,7 mm (đo mesh Lệnh 03).
- **Giới hạn sàn:** chỉ bảo vệ cổ tay (L≤366 ở −35°) → theo điểm thấp nhất của kẹp/bóng:
  góc má kẹp `L ≤ (33·cosθ − 210)/sinθ − 30`, bóng Ø40 `L ≤ (25·cosθ − 190)/sinθ − 12`,
  mũi ngón `L ≤ 210/|sinθ| − 28`; lấy min. Khóa cứng −35°: 366 → **283 mm** (cầm bóng,
  chặt hơn tay không 288,9 mm).
- **Cao:** công thức cũ `tipZ+74` ước quá cao 25–41 mm → thay bằng công thức đúng theo mesh:
  max(đỉnh cột cờ `210 + 29,1·cosθ + (L+21,8)·sinθ` khi cầm cờ, đỉnh pinion S1
  `210 + 34·cosθ + 74·sinθ + 15`, đỉnh tháp 246).
- **Bảng R01 sau sửa (mesh thật, audit §3 khớp `computeLiveR01`):**

  | Tư thế | Dài danh nghĩa / worst (mm) | Cao (mm) | Kết quả |
  |---|---|---|---|
  | Cất (185, 0°) | 278,0 / 281,0 | 259 | ĐẠT |
  | Cắm cờ (431, +10,3°) | 495,5 / 498,5 | 320 | ĐẠT (biên worst chỉ 1,5 mm) |
  | Khóa (433, +11°) | 496,8 / 499,8 | 325 | ĐẠT (biên worst chỉ 0,2 mm) |
  | Pickup (204,6, −30°) | 278,0 / 281,0 | 246 | ĐẠT |
  | R1 (308,2, −30,7°) | 322,5 / 325,5 | 246 | ĐẠT |
  | R2 (319,8, −15°) | 369,1 / 372,1 | 246 | ĐẠT |
  | R3 (356,4, −8,6°) | 413,1 / 416,1 | 249,5 | ĐẠT |

  Dư cao R3: mesh 249,5 mm, công thức cho 248 mm (−1,5 mm, không đáng kể so với giới
  hạn 850 mm — ghi chú trong code).
- **Bảng L_max theo góc (từ hàm `getMaxSafeArmLengthMm`, đã chạy bằng tsx):**
  −35°→283,0; −30°→324,6; −25°→383,9; −20°→460,0 (hành trình); −15°→452,2; −10°→443,1;
  −5°→435,6; 0°→431,0; +5°→429,8; +10°→432,2; +10,3°→432,5; +11°→433,0 (khóa cứng);
  +15°→433,0 (khóa cứng).
- **⚠️ Phát hiện mới (Lệnh 04):** biên dài worst ở tư thế cờ chỉ 1,5 mm nên **V-29 đo lỗ
  xa hơn ~206 mm (worst) / ~209 mm (danh nghĩa) thì tư thế cờ FAIL R01** — số cũ trong
  hồ sơ (">227 mm mới phải tính lại", "lỗ trong khoảng 195–214 mm") là SAI theo công
  thức cũ. Đã sửa trong hồ sơ R01 + concepts §C.3. Lệnh 03 đo baseline R3 415,6 mm là
  do dấu kẹp SAI (má xoay về trước 2,5 mm) — sau khi sửa dấu, mesh R3 = 413,1 mm khớp
  công thức; không phải số đo sai.
- **Sửa chuỗi stale (N-P1-13):** `thingbotSpecs.ts:449` "tổng dài 481,1 mm (worst 484,1)"
  → "dài thực 278,0 mm (worst 281,0 ≤ 300), cao thực 258,9 mm (đỉnh pinion S1)" (cất);
  mô tả tư thế cờ → "tổng dài thực 495,5 mm (worst 498,5 ≤ 500 mm, biên worst 1,5 mm)".
- **Sửa phương pháp audit §3 (N-P2-04):** `scripts/audit_cad.ts` thêm `isEffectivelyVisible()`
  (duyệt cả chuỗi parent) — `Box3.expandByObject` không kiểm visibility nên cờ ẩn vẫn bị
  tính ở pickup/R1/R2/R3. Sau sửa: R1 338,3→322,5; R2 378,0→369,1; R3 419,0→413,1 (khớp mesh).
  Đồng bộ hệ số hàm kẹp trong audit 0,42→0,48 + đổi dấu.

### 11.2. Hình học kẹp (N-P0-06) — `src/three/geometryBuilders.ts`, `CadViewport.tsx`

- **Đổi dấu quay hàm:** `jawLeft.rotation.y = −jawAngle; jawRight = +jawAngle` →
  `jawLeft = +jawAngle; jawRight = −jawAngle` (cả `CadViewport.tsx:977–979` và
  `scripts/audit_cad.ts`). Chứng minh: ngón vươn theo −Z nên dấu cũ làm cả hai hàm khép
  vào khi "mở" — đo mesh: khoảng cách má–tâm bóng GIẢM khi open tăng (14,63 mm ở open=0
  → 8,71 mm ở open=1).
- **Má bóng:** `vPadBall` dời ra local x `side*2,5` → `side*7,6`, dày 4,5 → **2,5 mm** →
  mặt trong x=±18,35 mm; điểm gần nhất tới tâm bóng (18,35, 0, −20) = **20,02 mm (tiếp
  tuyến, xuyên 0 mm)**. Sau sửa khoảng cách TĂNG theo open: 0→20,02; 0,05→20,26;
  0,30→21,45; 0,50→22,34; 1,00→24,35 mm (đúng chiều quay).
- **Bản nháp đã thử và HỦY:** má dày 4,5 mm ở local 8,6 (kẹp đóng rộng 45,7 mm) — vượt
  khe trạm 44 mm và va vách trạm ở pickup → hoàn lại má mỏng 2,5 mm. Nới rộng `armPart`
  5,2→8 mm — góc trước armPart va vách trạm 3,56 mm ở pickup (bản gốc chỉ 0,69 mm) →
  hoàn lại 5,2 mm / tâm 4,5. Má gắn lên armPart bằng mặt keo 14×8=112 mm² (chồng 1,15 mm)
  — đủ cho má cao su, ghi trong code.
- **`SPEC_C.gripperWidthMm`:** 40 → **41,7**; C12 "Rộng 40 mm" → "Rộng 41,7 mm",
  `dimensionsMm.width` 38 → 42; SUB_PARTS C12-3; mô tả tư thế pickup; `gripperOpen`
  pickup 0,12 → **0**.
- **⚠️ Ràng buộc vận hành mới (ghi trong code + §C.3 + hồ sơ R01): kẹp PHẢI ĐÓNG (open=0)
  khi ở trong khe trạm 44 mm.** Má bóng tiếp tuyến bóng ở open=0 nên kẹp trượt qua bóng
  mà không cần mở; mở kẹp trong khe làm góc má/armPart văng ngoài 44 mm và va vách trạm
  (đo ở pickup grip=0,3: góc má xuyên 2,7 mm; góc armPart 0,69 mm bản gốc / 3,56 mm bản
  nới rộng). Sim đổi theo: tiếp cận pickup ở `targetGrip 0` (cũ 0,85); giữ bóng ở open=0
  (cũ 0,05); nhả vẫn 0,85. Audit §4 pickup grip 0,3→0,0.
- **Khe trạm lệch +0,5 mm** so với trục tay (vách X 146..148,5 / 192,5..196, tâm 171 so với
  tay X=170; làn 2 X 148..192) — khiếm khuyết mô hình có sẵn, KHÔNG dời (ngoài phạm vi
  kẹp, nhỏ). Kẹp đóng rộng 41,7 mm vừa khe: hở 0,65 mm trái / 1,65 mm phải.
- **⚠️ N-P0-06 VẪN MỞ (tàn dư):** ở open=0, thân servo S3 (3,00 mm → xuyên 17 mm),
  bích servo (2,00 → 18 mm), yoke (5,50 → 14,5 mm), má cờ (5,20 → 14,8 mm), thân ngón
  (13,90 → 6,1 mm) vẫn nằm trong khối bóng Ø40. Chỉ sửa má KHÔNG đủ — cần thiết kế lại
  C12 (đội ý tưởng, gate V-C4): dời má cờ ra khỏi khối bóng hoặc lên trên xích đạo, nâng
  servo+yoke lên trên đỉnh bóng, nới trục quay. KHÔNG đổi điểm kẹp/góc thả (sẽ làm mất
  hiệu lực các tư thế pickup/R1/R2/R3 đã kiểm chứng). Số đo chi tiết trong
  `/tmp/bot3-l04/after_fix2.txt` §2. (Lưu ý: báo cáo Lệnh 03 ghi má xuyên 7,59 mm là SAI
  — quên offset −6 z của nhóm ngón; số đúng là 5,37 mm.)

### 11.3. Va chạm R1 (N-P0-05) — `src/three/geometryBuilders.ts`, `thingbotSpecs.ts`

- **(a) Vát lõm mặt dưới ống Đoạn 3 — XONG:** ống chia 2 đoạn đùn — đoạn gần (tube-local
  z 0..−105, đủ tiết diện 32×26) + đoạn xa (z −105..−180, dài 75 mm, đáy nâng 6 mm:
  ngoài y −7..13, lỗ trong y −4,8..10,8, giữ thành đáy 2,2 mm). Vùng vát phủ cả 3 giao
  ở R1 (con lăn Y=15, dầm trước Y 4..24, stFront Y 36,8..40,3). Tính tay: đáy ống ở giao
  con lăn Z=64,3 → 69,5 mm, hở 1,5 mm trên đỉnh con lăn (Z=68) — hết chạm con lăn.
  **Lưu ý chế tạo (ghi trong code):** đoạn vát không còn tỳ lên thành trong ống Đoạn 2
  (hở 6,5 mm) — hồ sơ cần thêm dẫn hướng/miếng chêm (đội ý tưởng).
- **(b) Rãnh thẳng hàng qua stFront + dầm trước — CHỈ THAM SỐ GATE, chưa áp dụng:**
  `SPEC_C.r1ClearanceSlot` (status "CHỜ V-C1/V-C4 — chưa chốt, chưa cắt"): stFront
  X 149..191, Z 73..92; dầm trước X 152..188, Z 72..82. Không có CSG trong codebase nên
  không đổi mesh. Vát lõm KHÔNG sửa được stFront (đáy vát 84,7 < đỉnh tấm 92) hay dầm
  trước (dầm Z 72..82 nằm trong thân ống) — 2 chỗ này bắt buộc chờ V-C1/V-C4.
- **Kiểm chứng (audit §4):** tổng va chạm 41 → **40** cặp; R1 8 → **7** cặp — cặp
  c03↔c11 (con lăn ↔ ống Đoạn 3) đã HẾT. Còn lại ở R1: c01↔c03, c01↔c11 (dầm trước),
  c04↔c05, c05↔c06, c06↔c10 (stFront ↔ ống Đoạn 2), c06↔c11 (stFront ↔ ống Đoạn 3),
  c11↔c12. Pickup về 5 cặp như baseline (cặp c06↔c12 là stFront có từ trước, X 164..176).

### 11.4. Tốc độ băng + định nghĩa độ dài (N-P1-10/16/17) — `thingbotSpecs.ts`, `geometryBuilders.ts`, `CadViewport.tsx`

- **Chốt tốc độ 35 mm/s** (giá trị sim; 441,71 mm / 35 = ~12,6 s/vòng). `SPEC_C.beltSpeedMmPerSec`
  200→35. Số 200 mm/s (→2,2 s/vòng) và brief "~0,2 m/s — nhịp ~13 s/vòng" đều SAI
  (0,2 m/s × 13 s = 2,6 m ≠ đường bóng ~0,51 m).
- **Đường bóng (đo từ hình học thật):** con lăn→trạm **441,71 mm** (25 mm sàn phẳng
  Y 15→40 + √(90²+60²)=108,17 mm dốc + 80 mm làn 1 + π×25=78,54 mm cua U + 150 mm làn 2);
  đống→trạm **511,71 mm**. Dốc thực **33,7°** (ΔY=90, ΔZ=60) — giả định 30° đã sinh ra
  số sai 453,5 mm. Tấm dốc vật lý vẫn ~30° (Y 25→130, Z 0→60) — đường tâm bóng dốc hơn
  vì tâm bóng bắt đầu ở Z=20 (trên sàn) — 2 số khác nhau, không mâu thuẫn; nhãn "Dốc 30°"
  của module C04 giữ nguyên (là nhãn tấm dốc, không phải đường bóng).
- **`uTurnProposedPathLengthMm`:** 419,5 → **441,71**; trường mới `beltPathRollerToStationMm`
  441,71, `beltPathPileToStationMm` 511,71, `beltClosedLoopLengthMm` **946,3** (ước tính:
  2×441,71 + π×20 cho 2 nửa vòng puli Ø20 — CHỜ V-C3 xác nhận đường về/bố trí puli).
  `uTurnProposedRadius`/`uTurnProposedCenterY` bỏ "CHỜ QUYẾT" → "ĐÃ CHỐT R=25 (02/12/2026)".
- **Tham số hóa lại theo độ dài cung `sampleBallTrackSpec`:** s mới — đống −203,17, con lăn
  −133,17, sàn phẳng −133,17..−108,17 (25 mm), dốc −108,17..0 (108,17 mm, 33,7°), làn 1
  0..80, cua U 80..158,54, làn 2 ..308,54. Hằng mới `BALL_PATH_SLOPE_LEN_MM` (108,17),
  `BALL_PATH_ROLLER_S` (−133,17), `BALL_PATH_PILE_S` (−203,17), `BALL_PATH_STATION_S`
  (308,54). `RACETRACK_TOTAL_BELT_MM` (308,54, làn 1→trạm) không đổi.
- **Kiểm chứng (measure §3):** đống→con lăn 70,00 mm / 70,00 đơn vị s; con lăn→làn 1
  133,14 / 133,17; tổng 511,52 / 441,52 mm (sai số lấy mẫu 0,19 mm so với 511,71/441,71);
  |dp/ds| = 1,000 trên dốc và làn 1 (cũ 1,536 trên dốc — sai tỉ lệ 1,48×). Nhịp:
  con lăn→trạm 12,6 s, đống→trạm 14,6 s ở 35 mm/s.
- **Đồng bộ:** SUB_PARTS C05-1/2/3 "CHỜ QUYẾT"→**"CHỐT"** (R=25 chốt 02/12/2026; đường
  441,71 mm; tốc độ 35 mm/s); C05 module spec (tên, fabrication, portRef, dung sai khớp,
  specRef, notes); sheet `sheet_c05_u` → CHỐT; SUB_PARTS_56 nay **42 CHỐT · 14 CHƯA ĐO ·
  0 CHỜ QUYẾT**; BOM b11 "đai 450 mm" → "đai vòng kín ~946 mm (LỆNH 04: 2×441,71 + π×20,
  ước tính chờ V-C3; số cũ 'đai 450 mm' không rõ là đại lượng nào — 441,71 mm là đường
  bóng, không phải chu vi đai)". Sim: `sMm` đống −160 → `BALL_PATH_PILE_S`; kiểm tra
  vào đống `sMm < −100` → `sMm < BALL_PATH_PILE_S + 60` (= −143,17); 3 chuỗi "453,5 mm"
  → "441,71 mm", "~13 s/vòng" → "~12,6 s/vòng". Cửa cảm biến s∈[−2,26], `GATE_OPEN_S`=295,
  `STATION_S`=308,54 không đổi (tọa độ làn 1).
- **§C.5 timeline không đổi:** timeline tính theo nhiệm vụ (180 s), tốc độ 35 mm/s vốn đã
  là giá trị sim — nhịp 12,6 s/vòng thay ~13 s/vòng nằm trong làm tròn của timeline.

### 11.5. Các P1 khác trong code

- **(a) N-P1-09 TCS 2 lần đọc — `CadViewport.tsx`:** `SimBallRt` thêm `ambiguous: boolean`
  (bóng 5, cam — bóng màu phai mô hình, xác định 1/8). Lần đọc 1 lưu mẫu độc lập (đúng với
  bóng thường và bóng mơ hồ); lần đọc 2 lấy mẫu độc lập thứ hai (sai với bóng mơ hồ) —
  2 lần đồng ý → ghi FIFO màu thật; khác nhau → "unknown" + còi dài, về khu chữa cháy,
  không tính điểm. Kiểm tra đơn vị `/tmp/bot3-l04/tcs_check.ts` (sao chép đúng logic
  component): **6/6 PASS** — bóng thường: 1 lần đọc sau 3 mm, FIFO cam sau 6 mm; bóng mơ
  hồ: lần 1 đúng, lần 2 sai → "unknown", FIFO ghi "unknown", còi kêu. Hệ quả chạy thật:
  điểm sim tối đa thành **90/95** (bóng cam mơ hồ mất 5đ; chuỗi xanh R1/R2/R3 nguyên).
  4 bóng đọc trước (reads: 2) giữ `readColor = b.color`.
- **(b) N-P1-11 còi kẹt thật — `CadViewport.tsx`:** `jamSeconds` chỉ tích lũy khi bóng đầu
  không di chuyển trong lúc băng chạy VÀ cổng S4 đang lệnh mở (`beltRunning && gateOpenNow
  && leader.state ∈ {belt, waiting} && !leader.movedThisTick && leader.sMm < STATION_S`).
  Trường mới `movedThisTick` đặt trong vòng di chuyển. Chờ S4 bình thường lúc gắp/thả
  không còn kêu còi. Lưu ý: trong mô hình hiện tại bóng luôn tiến khi băng chạy nên còi
  nay là bộ phát hiện bất thường của mô hình, không phải trạng thái thường xuyên; kẹt vật
  lý thật chưa được mô hình hóa.
- **(c) N-P1-14 đai M3 xuyên mép sàn — `geometryBuilders.ts:509–513`:** rãnh đai + rãnh
  dốc của tấm sàn C01 `yMin` 40,5→40 (khớp mép sàn Y=40).
- **(d) N-P1-13:** xem §11.1 (chuỗi stale đã sửa).
- **(e) N-P1-08:** code mép sau đã sửa ở §11.1; **nắp hộp số S2 về Y≤258 là việc của đội
  ý tưởng** (không tự đổi hình học hộp số khi chưa có quyết định) — ghi chú này.

### 11.6. P2 trong code

- **N-P2-03 (số sai trong BUILD_NOTES §10) — ĐÃ SỬA:** spline S2 197→**184,5** (197 là
  giá trị bước 1, servo X còn 174; sau khi dời X về 161,5 → 184,5 — đã chú thích §10.2);
  hở mép vách 1,46→**0,84 mm** (đo mesh thật Lệnh 04; §10.2 + bảng §10); bích S2
  261,2→**271** (§10.7 H — răng Z48 giữ Y≈261,2, bích tới 271).
- **N-P2-05 (fifoQueue "unknown"→"orange"):** kiểu `SimulationStatus.fifoQueue` mở rộng
  thêm "unknown"; `CadViewport` truyền `f.color` thẳng (không map); `App.tsx` chấm FIFO
  "unknown" màu xám (#94a3b8) + tiêu đề "Bóng không rõ (TCS đọc 2 lần khác nhau — về
  Chữa cháy, không tính điểm)".
- **N-P2-06 (fireCount 5 vs 3 mesh cam):** thêm 2 mesh bóng cam ở hàng 2 Y=−110
  ((−60,−110) và (0,−110)) — nay **5 mesh** khớp `fireCount` tối đa 5. Vùng chữa cháy
  X −120..60, Y −140..0.
- **N-P2-07 (trừu tượng sim):** tham số hóa lại theo độ dài cung (§11.4) sửa sai tỉ lệ
  dốc 1,48× và thừa 26,8 mm đống→con lăn; lấy bóng từ đống nay có hoạt ảnh — trạng thái
  "fetch" mới: bóng lăn trên sàn theo đường thẳng từ điểm đống tới đầu đường (120, −55)
  ở 35 mm/s (trường mới `fetchFrom`, `fetchT`). Trừu tượng còn lại (đã ghi chú): robot
  lái tới đống chưa được mô hình — fetch chỉ là lăn thẳng trên sàn. Thả bóng: không cần
  hoạt ảnh rơi vì tay đặt bóng ĐÚNG vị trí cuối (điểm kẹp = tâm đích của bóng); chỉ cột
  cờ có rơi thật (49,6 mm trong 0,9 s, đã có hoạt ảnh).
- **N-P2-08 (app BOM 12 vs README 11) — BÁO ĐỘNG GIẢ, đã đối chiếu:** `BOM_ITEMS` có
  12 món (b01–b12) và `docs/che-tao/bom/BOM-gia-that.md` cũng 12 món, đã đối chiếu 12/12
  (dòng 10 file đó). Số "11" là số món thuộc nhóm "Mua sẵn" trong README §6, không phải
  tổng BOM. Không sửa gì.

### 11.7. Đồng bộ hồ sơ (Lệnh 04)

- **`docs/concepts_3_mau.md` (bản COPY của repo — master KHÔNG sửa):** header → Lệnh 04 +
  441,71 mm / 35 mm/s / khóa L≤433 @+11° / L≤283 @−35°; §C.2 (b) "dốc ~30° (tấm dốc;
  đường tâm bóng 33,7°)", (c) "35 mm/s (~12,6 s/vòng)"; §C.3 "Dốc vào" + "Băng tải
  racetrack" (441,71 / 511,71 / đai ~946 mm chờ V-C3); bảng R01 §C.3 (cất 278/281,
  cờ 495,5/498,5 biên 1,5 mm, khóa 496,8/499,8 — số cũ 260/450 và ~477 đều SAI) +
  **ngưỡng V-29 sửa: lỗ >206 mm (worst) / >209 mm (danh nghĩa) thì phải tính lại**
  (số cũ ">227 mm" SAI); R-C2, R-C8 (441,71 mm, 35 mm/s, ~12,6 s/vòng), V-C2 (35 mm/s);
  R-C4 (biên cờ 1,5 mm — dưới quy tắc 5 mm, chấp nhận có điều kiện; lỗ 220 mm cho dài
  worst ~514 mm, VƯỢT ~14 mm) và V-29 (dài vươn 495,5 mm; lỗ >206 mm thì tính lại);
  §7.3 Mẫu C thêm khóa L-theo-góc + ràng buộc kẹp đóng trong khe + rãnh R1 gate
  CHỜ V-C1/V-C4. §C.5 không đổi (xem §11.4).
- **`docs/che-tao/r01/R01-moi-tu-the.md`:** bảng §1 toàn bộ theo mesh thật (cất 278/259,
  pickup 204,6/−30° (57,8/107,7), R1 308,2/−30,7° (−29,9/52,5), R2 319,8/−15°
  (−73,9/127,2), R3 356,4/−8,6° (−117,4/156,7), cờ 495,5/498,5, khóa 433 → 496,8/499,8);
  ghi chú hiệu chỉnh +11 mm tay đã BỎ (code đã sửa); biên góc R1 2,2°→**4,3°**; ngưỡng
  V-29 195–214 mm / >237 mm → **≤206 mm (worst)**; cua U 419,5→441,71 mm; bảng L_max §2
  toàn bộ theo hàm code; kiểm chứng không-khóa L=460 @+11° worst 507→**527 mm**;
  bảng mô-men §4: R1/R2/R3/trạm chờ/khóa cập nhật theo tỉ lệ L·cosθ (R1 2,17/2,52/2,72;
  R2 2,52/2,92/3,17; R3 2,87/3,33/3,60; khóa 3,43/3,99/4,31 — vẫn VƯỢT ở cờ 80 g);
  §5 M4 35 mm/s, S1 khóa ≤433/≤283, S3 rộng 41,7 mm + kẹp đóng trong khe.
- **`docs/che-tao/README.md`:** dòng C05-1 (419,5/450 mm → 441,71 mm / đai ~946 mm,
  35 mm/s) + dòng "Mua sẵn" (§ đai băng tải).
- **Đính chính §10 (Lệnh 03):** các hàng bảng §10 ghi "cờ 487,6 / khóa 495,4" (hiệu chỉnh
  +11 mm tay theo công thức cũ) nay đã cũ — số đúng Lệnh 04 là cờ 495,5 / khóa 496,8
  (xem §11.1). §10.10 "Cấm cắt... tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2)"
  vẫn giữ.

### 11.8. Việc còn tắc + gate đo thật (giữ tham số, không bịa)

- **N-P0-06 TÀN DƯ — thiết kế lại C12 (đội ý tưởng, gate V-C4):** servo S3, yoke, má cờ,
  thân ngón còn trong khối bóng Ø40 (xuyên 6,1–18 mm, §11.2). Kẹp chỉ còn cờ 40đ nếu
  không sửa — đây là P0 nặng nhất còn lại.
- **N-P0-05 TÀN DƯ — rãnh stFront + dầm trước (gate V-C1/V-C4):** 7 cặp va chạm còn ở R1
  (§11.3); rãnh chỉ là tham số, chưa cắt. Cần biết tường thấp còn giữ được bóng chờ
  không + vai trò kết cấu dầm trước khi chốt.
- **N-P1-08:** nắp hộp số S2 về Y≤258 — đội ý tưởng.
- **P0 cũ còn mở (từ trước Lệnh 04):** P0-01 (preview chưa chạy thật — chờ ông chủ deploy
  lại Vercel), P0-02 (DXF/SVG), P0-03 (STL 37/56), P0-05 (video), P0-10 (4 gate
  V-29/V-1/V-C1/V-C2), P0-12 (pickup), P0-13 (place).
- **Các số vẫn giữ tham số "chưa đo":** V-29 (lỗ cờ — ngưỡng mới ≤206 mm worst),
  V-9 (stall MG996R/SG90 → S2 4:1 hay 5:1), V-1 (mạch ThingBot), V-C1 (hút gầm),
  V-C2 (đọc màu 20 bóng), V-C3 (cua U 20 bóng + chu vi đai kín ~946 mm), V-C4 (rãnh V
  kẹp), V-C9/V-10/V-C3, V-C6 (võng đầu tay), V-30 (cắm cờ 5/5), V-C8/M-m (cân thật).
- **Cấm cắt laser / in 3D loạt** tới khi đo xong 4 gate P0 (V-29, V-1, V-C1, V-C2).

### 11.9. Kiểm chứng cuối Lệnh 04 (chạy thật, 02/12/2026)

- `npx tsc --noEmit`: **0 lỗi**. (1 lỗi gặp trong phiên: C05-1 status "OK" không phải
  `PartStatus` — sửa thành "CHỐT".)
- `npx vite build`: **pass** (built 1,19 s lần chạy cuối; chỉ cảnh báo chunk-size có từ trước).
- `scripts/audit_cad.ts` (tsx, output `/tmp/bot3-l04/audit_final.txt`): **§1 MAX DIM ERR = 0,5 mm**;
  tổng khối lượng **1909 g** (cũ 1911 g — má mỏng bớt 2 g); **§3 R01 khớp mesh**
  (cất 278,0 / cờ 495,5 / pickup 278,0 / fire 278,0 / R1 322,5 / R2 369,1 / R3 413,1;
  `liveR01` khớp mesh mọi tư thế, chỉ dư cao R3 −1,5 mm); **§4 tổng 40 cặp** (cũ 41;
  cặp con lăn–ống Đoạn 3 ở R1 đã hết; pickup về 5 cặp như baseline).
- Quét import/export: `sampleBallPathWorld` export tại `geometryBuilders.ts:476`,
  `R01_POSE_AUDIT` export tại `thingbotSpecs.ts:1600`; không còn "453,5"/"419,5" trong
  `src/` (chỉ còn nhắc lịch sử trong comment); 0 lần `status: "CHỜ QUYẾT"` trong file;
  `beltSpeedMmPerSec`/`uTurnProposedPathLengthMm` chỉ định nghĩa trong SPEC_C (không
  component nào đọc); `gripperWidthMm` = 41,7.
- node_modules có sẵn (tsx/tsc/vite đều chạy thật).

### 11.10. File đổi / tạo ở Lệnh 04 (code + hồ sơ)

| File | Thay đổi chính |
|---|---|
| `src/data/thingbotSpecs.ts` | `getMaxSafeArmLengthMm` + `computeLiveR01` viết lại (mép sau 271, mặt trước góc má kẹp/servo S3, giới hạn sàn theo kẹp/bóng, khóa cứng 433/283, công thức cao theo mesh); `s2RearmostY: 271`; `r1ClearanceSlot` gate; `L_MAX_INTERLOCK_TABLE` (366→283, 440→433); hàng lock R01_POSE_AUDIT L=433; `R01_POSE_AUDIT` comment; belt (tốc độ 35, đường 441,71/511,71, đai kín 946,3); `gripperWidthMm` 41,7; C12 spec (rộng 42); C12-3; C05-1/2/3 → CHỐT; C05 module spec; sheet_c05_u → CHỐT; SUB_PARTS counts (42/14/0); BOM b11; POSE_PRESETS stale strings; pickup pose (gripperOpen 0, mô tả) |
| `src/three/geometryBuilders.ts` | Má bóng dời ra local 7,6 + mỏng 2,5 mm; comment armPart (giữ 5,2 mm, bản nới rộng đã hoàn); ống Đoạn 3 vát lõm 2 đoạn; rãnh đai sàn yMin 40; `sampleBallTrackSpec` tham số hóa lại theo độ dài cung + hằng `BALL_PATH_*`; 2 mesh bóng cam thêm (5 mesh) |
| `src/components/CadViewport.tsx` | Đổi dấu hàm kẹp; import `BALL_PATH_PILE_S`; fifoQueue "unknown" truyền thẳng; `SimBallRt` thêm `ambiguous`, `fetchFrom`, `fetchT`, `movedThisTick` + trạng thái "fetch"; giữ bóng open=0 (intake/pickup/place); tiếp cận pickup đóng (targetGrip 0); TCS 2 lần đọc; còi kẹt thật; kiểm tra vào đống −143,17; "453,5"→"441,71 mm", "~12,6 s/vòng" |
| `src/App.tsx` | Chấm FIFO "unknown" xám + tiêu đề |
| `scripts/audit_cad.ts` | `isEffectivelyVisible()` + dùng ở §1/§3/§4; hệ số hàm 0,48 + đổi dấu; §4 pickup grip 0,3→0,0 |
| `docs/concepts_3_mau.md` | Cập nhật Lệnh 04 (xem §11.7); master `research_notes/` KHÔNG sửa |
| `docs/che-tao/r01/R01-moi-tu-the.md` | Đồng bộ toàn bộ theo mesh thật Lệnh 04 (xem §11.7) |
| `docs/che-tao/README.md` | Dòng C05-1 + dòng "Mua sẵn" (441,71 mm / đai ~946 mm) |
| `docs/BUILD_NOTES_BOT3.md` | Sửa N-P2-03 trong §10 (spline 184,5; hở vách 0,84 mm; bích 271) + thêm §11 này. (Lưu ý: lần ghi §11 đầu bằng `muse.write` append đã ghi đè mất §§1–10 — đã khôi phục từ `/tmp/bot3-l03-backup/`, làm lại 4 sửa §10, nối §11 bằng `cat >>`; kiểm chứng file cuối 808 dòng, §§1–11 đầy đủ, diff với backup chỉ gồm các thay đổi có chủ đích.) |
| `/tmp/bot3-l04/` (tạm, ngoài repo) | `measure.ts` (cập nhật: dấu hàm, s đống/con lăn, phát hiện má 2,5 mm), `tcs_check.ts` (mới, 6/6 PASS), `probe_r1.ts`, `probe_pickup.ts`, `interlock.ts` (chạy bảng L_max từ code); output `baseline.txt`, `after_fix.txt`, `after_fix2.txt`, `audit_baseline.txt`, `audit_after*.txt` |
