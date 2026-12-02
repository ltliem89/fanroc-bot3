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

> **Lưu ý Lệnh 05 (agent hồ sơ):** các số R01 trong §9 này là số Lệnh 03 (cờ 487,6 /
> khóa 495,4, biên 1,6 mm) — đã cũ; số hiện hành là Lệnh 05 trong §12.4 (cờ 493,5/496,5,
> khóa 494,8/497,8, biên worst 3,5/2,2 mm) và `docs/che-tao/r01/R01-moi-tu-the.md`.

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
- **LỆNH 05 — lỗ cờ sâu 45 mm theo luật:** sâu lỗ 30→45 mm (`summitUpperGeo` depth 45,
  `summitLower` thu xuống Z=115) nên quãng rơi nay **64,6 mm (19,6 mm tới miệng lỗ + 45 mm
  trong lỗ) trong 1,0 s**, vị trí planted mới (0,−88,4,−430,6) — xem §12.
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
  (lần 2 khi bóng đi thêm 6 mm), 2 lần khác nhau → "không rõ" + còi, đưa về Chữa Cháy —
  **LỆNH 05 sửa:** bóng "không rõ" KHÔNG mất điểm — lái xác minh bằng mắt 5 s rồi đặt theo
  màu thật + vị trí thật (luật V4, B.4.1/BẢNG 6; sim tối đa vẫn 95đ, xem §11.5(a) + §12);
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
| `src/three/geometryBuilders.ts` | S1 → (23,34,−64); S2 → (161,5, 172,98, 251) + giá đỡ 36 mm + trục nối 31 mm + pinion (214,5, 172,98, 241) + lỗ trụ (241, 172,98); ổ bi 606ZZ dạng vành; bích MG996R 52→40 mm; má kẹp z −19; `gripperBallMesh` (0,0,−12); gờ R2/R3 −56/−102,5; comment `sensorY`, `plantedFlag` (rơi 49,6 mm — Lệnh 05: 64,6 mm, xem §12); `PILE_SPOTS` dời ra sàn trống |
| `src/components/CadViewport.tsx` | Viết lại mô phỏng theo sự kiện (F); cờ runtime = điểm kẹp + rơi 49,6 mm (C) — Lệnh 05: 64,6 mm trong 1,0 s (xem §12); `simCommand` prop |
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

  **LỆNH 05 cập nhật bảng này (xem §12):** cờ **493,5 / 496,5** (biên worst 3,5 mm),
  khóa **494,8 / 497,8** (biên worst 2,2 mm), R1 mới **354,7/−26,3° → 386,1 / 389,1**,
  R2 **373,8 / 376,8**, R3 **415,0 / 418,0** (mesh; live R1/R2/R3 376,4/368,2/411,7 —
  mesh còn mang cờ, live không tính cờ theo timeline).

  Dư cao R3: mesh 249,5 mm, công thức cho 248 mm (−1,5 mm, không đáng kể so với giới
  hạn 850 mm — ghi chú trong code).
- **Bảng L_max theo góc (từ hàm `getMaxSafeArmLengthMm`, đã chạy bằng tsx):**
  −35°→283,0; −30°→324,6; −25°→383,9; −20°→460,0 (hành trình); −15°→452,2; −10°→443,1;
  −5°→435,6; 0°→431,0; +5°→429,8; +10°→432,2; +10,3°→432,5; +11°→433,0 (khóa cứng);
  +15°→433,0 (khóa cứng).
- **⚠️ Phát hiện mới (Lệnh 04, ĐÃ SỬA ở Lệnh 05):** biên dài worst ở tư thế cờ chỉ 1,5 mm nên **V-29 đo lỗ
  xa hơn ~206 mm (worst) / ~209 mm (danh nghĩa) thì tư thế cờ FAIL R01** theo công thức cũ — số cũ trong
  hồ sơ (">227 mm mới phải tính lại", "lỗ trong khoảng 195–214 mm") là SAI theo công thức cũ.
  **LỆNH 05 — ngưỡng toàn hệ đúng là ~204,7 mm** (công thức V-29 tham số hóa: L_cờ = 431 − max(0, lỗ −
  204,5); trần khóa = 433 − max(0, lỗ − 204,7); 206,10 mm chỉ là ngưỡng RIÊNG tư thế cắm cờ, KHÔNG
  dùng làm ngưỡng hệ — xem §12). Đã sửa trong hồ sơ R01 + concepts §C.3. Lệnh 03 đo baseline R3 415,6 mm là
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
  2 lần đồng ý → ghi FIFO màu thật; khác nhau → "unknown" + còi dài, về khu chữa cháy.
  Kiểm tra đơn vị `/tmp/bot3-l04/tcs_check.ts` (sao chép đúng logic
  component): **6/6 PASS** — bóng thường: 1 lần đọc sau 3 mm, FIFO cam sau 6 mm; bóng mơ
  hồ: lần 1 đúng, lần 2 sai → "unknown", FIFO ghi "unknown", còi kêu.
  **LỆNH 05 — SỬA LUẬT (N-P1-20):** "không tính điểm" là SAI LUẬT — luật V4 không có khái
  niệm bóng "không rõ"; điểm tính theo **màu thật + vị trí thật sau 5 s ổn định** (B.4.1,
  BẢNG 6). Dòng chấm `CadViewport.tsx:778` (`b.color === "orange"`) là ĐÚNG LUẬT — KHÔNG
  sửa. Chỉ sửa ghi chú + thêm luật sim: mỗi bóng "không rõ" tốn **5 s xác minh bằng mắt**
  (FIFO dừng, `verifyHoldS`, timeline mất 5 s/bóng). Hệ quả chạy thật: điểm sim tối đa
  vẫn **95đ** (không phải 90đ như ghi cũ — bóng cam mơ hồ vẫn +5đ theo màu thật).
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
  "unknown" màu xám (#94a3b8) + tiêu đề "Bóng chưa rõ — lái xác minh bằng mắt (tính điểm
  theo màu thật + vị trí thật)" — **LỆNH 05 sửa tiêu đề cũ** ("...về Chữa cháy, không tính
  điểm" là SAI LUẬT, xem §11.5(a) + §12).
- **N-P2-06 (fireCount 5 vs 3 mesh cam):** thêm 2 mesh bóng cam ở hàng 2 Y=−110
  ((−60,−110) và (0,−110)) — nay **5 mesh** khớp `fireCount` tối đa 5. Vùng chữa cháy
  X −120..60, Y −140..0.
- **N-P2-07 (trừu tượng sim):** tham số hóa lại theo độ dài cung (§11.4) sửa sai tỉ lệ
  dốc 1,48× và thừa 26,8 mm đống→con lăn; lấy bóng từ đống nay có hoạt ảnh — trạng thái
  "fetch" mới: bóng lăn trên sàn theo đường thẳng từ điểm đống tới đầu đường (120, −55)
  ở 35 mm/s (trường mới `fetchFrom`, `fetchT`). Trừu tượng còn lại (đã ghi chú): robot
  lái tới đống chưa được mô hình — fetch chỉ là lăn thẳng trên sàn. Thả bóng: không cần
  hoạt ảnh rơi vì tay đặt bóng ĐÚNG vị trí cuối (điểm kẹp = tâm đích của bóng); chỉ cột
  cờ có rơi thật (**64,6 mm trong 1,0 s** — Lệnh 05, lỗ sâu 45 mm; Lệnh 04 ghi 49,6 mm
  trong 0,9 s với lỗ 30 mm — xem §12).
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
  **LỆNH 05 sửa lại: ngưỡng toàn hệ đúng là 204,7 mm** (206,10 chỉ là ngưỡng riêng tư
  thế cắm cờ); R01 mới cờ 493,5/496,5 (biên worst 3,5 mm), khóa 494,8/497,8 (biên worst
  2,2 mm) — xem §12.
  §7.3 Mẫu C thêm khóa L-theo-góc + ràng buộc kẹp đóng trong khe + rãnh R1 gate
  CHỜ V-C1/V-C4. §C.5 không đổi (xem §11.4).
- **`docs/che-tao/r01/R01-moi-tu-the.md`:** bảng §1 toàn bộ theo mesh thật (cất 278/259,
  pickup 204,6/−30° (57,8/107,7), R1 308,2/−30,7° (−29,9/52,5), R2 319,8/−15°
  (−73,9/127,2), R3 356,4/−8,6° (−117,4/156,7), cờ 495,5/498,5, khóa 433 → 496,8/499,8);
  ghi chú hiệu chỉnh +11 mm tay đã BỎ (code đã sửa); biên góc R1 2,2°→**4,3°**; ngưỡng
  V-29 195–214 mm / >237 mm → **≤206 mm (worst)** — **LỆNH 05 sửa lại: ≤204,7 mm (ngưỡng
  toàn hệ); R1 mới 354,7/−26,3°, biên góc 4,7° tới −31°; R01 cờ 493,5/496,5, khóa
  494,8/497,8** (xem §12); cua U 419,5→441,71 mm; bảng L_max §2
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
- **Các số vẫn giữ tham số "chưa đo":** V-29 (lỗ cờ — ngưỡng toàn hệ **204,7 mm**,
  Lệnh 05 sửa từ ≤206 mm worst của Lệnh 04),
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
| `docs/BUILD_NOTES_BOT3.md` | Sửa N-P2-03 trong §10 (spline 184,5; hở vách 0,84 mm; bích 271) + thêm §11 này. (Lưu ý: lần ghi §11 đầu bằng `muse.write` append đã ghi đè mất §§1–10 — đã khôi phục từ `/tmp/bot3-l03-backup/`, làm lại 4 sửa §10, nối §11 bằng `cat >>`; kiểm chứng file cuối 812 dòng, §§1–11 đầy đủ, diff với backup chỉ gồm các thay đổi có chủ đích.) |
| `/tmp/bot3-l04/` (tạm, ngoài repo) | `measure.ts` (cập nhật: dấu hàm, s đống/con lăn, phát hiện má 2,5 mm), `tcs_check.ts` (mới, 6/6 PASS), `probe_r1.ts`, `probe_pickup.ts`, `interlock.ts` (chạy bảng L_max từ code); output `baseline.txt`, `after_fix.txt`, `after_fix2.txt`, `audit_baseline.txt`, `audit_after*.txt` |

---

## 12. Lệnh 05 — Thiết kế lại C12 (Phương án D) + R1-a + V-29 + bóng "không rõ" (02/12/2026)

Nghiên cứu: `~/workspace/research_notes/fanroc-robot-design/vong2-bot3/nghien-cuu-lenh05.md` +
kiểm chứng độc lập Lệnh 04 (`kiem-chung-doc-lap-lenh04.md`). Mọi số dưới đây đo từ mesh/code
thật bằng script độc lập `/tmp/bot3-l05/measure_l05.ts` (khoảng cách tam giác chính xác,
không AABB, không raycast 1 hướng) — output `measure_l05_run12.txt`; audit
`scripts/audit_cad.ts` (output `/tmp/bot3-l05/audit_l05_final2.txt`).

### 12.1. C12 Phương án D — 1 hàm động cong + 1 hàm cố định V-block

- **Bỏ hẳn bánh răng đồng bộ hàm.** Hàm động quay quanh pin thép Ø4 tại gripper-local
  (20, 0, +10); boss r=3,5 cao 20 (y −1..19) quanh pin; S3 dời lên trên ống tay tại
  (0, 40, −12), tay đòn S3→đuôi ngón từ (0,45,1) tới (19,17,18).
- **Lệch so với nghiên cứu (ghi rõ lý do):**
  - S3 tại (0,40,−12) thay vì (0,40,−5): vị trí nghiên cứu va cổ hạ C11-2 (thân servo
    chồng cổ hạ một vùng 4×4,5×12 mm). Dời −7 mm theo z để hở cổ; thân servo đo lại
    29,0 mm (nghiên cứu 29,61 ở vị trí cũ), bích 25,3 mm — vẫn hở >4 mm.
  - Thanh ngón **3 mm, tâm x=±23,0** thay vì 5,2 mm tâm 24,1: khe trạm 44 mm đo từ code
    là X 148,5..192,5 (vách trái X 146..148,5; vách phải X 192,5..196). Thanh 5,2 mm
    (ngoài ±26,7) lấn vách 4,2 mm ở tư thế gắp; thanh 3 mm (ngoài ±24,5) vẫn lấn 2 mm
    → **kèm nới khe trạm 44→50 mm** (stLeft X 142,5..145; stRight X 195..198,5; khe là
    chi tiết robot, nới lên 50 mm vẫn giữ được bóng Ø40). Thanh 3 mm cho cùng biên
    bóng +1,50 (mặt trong x=±21,5). Thanh chéo trục→thanh tính lại +3,98 (thay vì
    +4,32 của bản 5,2 mm).
- **Rãnh V bóng 90° bằng 2 má cao su nghiêng ±45°/hàm** (mặt trong cách tâm bóng 19,5 mm =
  chồng lấn đàn hồi 0,5 mm, **CHƯA ĐO — gate V-C4**; chi tiết CỨNG phải ≥20,0).
  Má cờ Ø10 dời lên y=+20..+25 (trên đỉnh bóng) — má cờ cũ (y ±8) nằm TRONG khối bóng
  (xuyên 14,8 mm, Lệnh 04) nên không thể gắp bóng; mặt trong cách trục cờ 4,5 mm
  (chồng lấn đàn hồi 0,5 mm, CHƯA ĐO).
- **Phát hiện từ đo độc lập — má V quá ngắn:** helper má thật dài theo local-z chỉ
  4,5 mm (bóng) / 4,0 mm (cờ), điểm tiếp xúc bóng ở local-z +8,68 (ngoài mặt má) nên
  má chỉ chạm bóng ở MÉP (20,53 mm thay vì 19,5 mm). **Đã sửa: má dài 14 mm** (bóng
  Box(2,h,14), cờ Box(2,5,14)) + tâm má bóng dời +3 mm theo local-z. Đo lại: má V
  bóng 19,50 mm đúng thiết kế; má V cờ → trục cờ 4,50 mm đúng thiết kế.
- **Đuôi ngón là vây TRÊN ống Đoạn 3 (y +14..+20)** — khi mở, đuôi quét ngoài ống, không
  xuyên thành ống (ống y ±13). Giá S3: 2 tấm ngang y 26..29 (hở 1 mm trên tay cờ y≤25)
  + dải sau; servo đặt trên giá. Không làm giá đỡ cổ tay riêng — cụm cố định "nổi"
  tại gốc kẹp như yoke cũ; bắt bu-lông vào cổ hạ C11-2 là chi tiết xưởng.
- **Số đo M1 (C12 → tâm bóng, open=0 và open=1):** chi tiết CỨNG nhỏ nhất **20,02 mm**
  (gờ ngang, tiếp tuyến — biên chỉ +0,02 mm, đúng thiết kế nghiên cứu nhưng gần như
  bằng 0; cần lưu ý khi in thử); má V bóng 19,50 mm; má V cờ 4,50 mm. **0 mm xuyên.**

### 12.2. Giá đỡ pin — sửa sau đo M5 (boss xuyên tấm đứng, tấm pin chạm tường làn)

- Phát hiện: tấm đứng giá pin (x 22,5..24, z 7..13) **XUYÊN boss ngón r=4 tới 1,5 mm**
  (lỗi đặt tấm theo pin Ø4 mà quên boss lớn hơn pin); tấm đứng chạm tường làn 0,00 mm,
  tấm dưới chạm 0,07 mm ở tư thế gắp. Audit (chỉ quét cặp module khác nhau) không phát
  hiện vì đây là va chạm TRONG cùng module c12.
- Đã sửa: boss r=4 cao 27 → **r=3,5 cao 20** (y −1..19); tấm đứng **LUỒN DƯỚI boss**
  (Box 1,5×27×3,5 tại (22,25,7,5,3,75) → x 21,5..23, y −6..21, z 2..5,5; đáy boss
  z=6,5, hở 1,0 mm); tấm trên Box(7,5,9) tại (20,5,23,5,8,5) → z 4..13; tấm dưới
  Box(5,3,7) tại (19,5,−5,5,7,5) → x 17..22, y −7..−4, z 4..11 (mép ngoài spec X=192);
  pin rút ngắn 28→**24** (y −3..21) để hở tay cổng S4 đóng.
- **Số đo M5 cuối (tư thế gắp, cổng ĐÓNG):** pin vs tường làn 3,39 mm / vs cổng 0,80 mm;
  boss vs tường làn 2,98 mm / vs cổng 1,06 mm; tấm đứng vs tường làn 4,93 mm / vs cổng
  >5 mm; tấm dưới vs tường làn 1,74 mm / vs cổng 0,25 mm; thanh chéo vs tường làn
  3,10 mm / vs cổng 0,17 mm. M5 cổng MỞ: min 4,92 mm.
- **Còn hở hẹp (khe DƯƠNG, không chạm, nhưng dưới ngưỡng audit 0,45 mm):** thanh chéo
  vs tay cổng đóng **0,17 mm**, tấm dưới vs tay cổng đóng **0,25 mm** — audit vẫn báo
  c06↔c12 ở Pickup. Pin/boss đã qua ngưỡng (0,80/1,06 mm). Cần quyết vòng sau: kéo
  chi tiết sau kẹp lùi thêm ~0,3 mm theo spec Y, hoặc thiết kế lại tay cổng S4
  (chi tiết có từ trước, ngoài phạm vi Lệnh 05).

### 12.3. R1 theo R1-a — rãnh dầm cắt thật vào mesh + lùi xe 55 mm

- Dầm trước thành 3 hộp (rãnh cắt thật): trái X 10,5..150; giữa-thấp X 150..190,
  Z 77..82 (rãnh sâu 5 mm); phải X 190..229,5. **Rãnh nới 36→40 mm** vì ống Đoạn 3
  đo mesh rộng **38 mm** (X 151..189), không phải 32 mm như nghiên cứu giả định.
- Vát đoạn 3: sâu 6→**7 mm** (s3NotchOuterShape y −7→−6, lỗ trong y −4,8→−3,8, giữ
  thành đáy 2,2 mm); số đáy Z=69,5 cũ là SAI (đáy thật tại Y=15 là Z=71,2).
  **KHÔNG cắt rãnh stFront** (chỉ còn tham số dự phòng R1-b).
- Tư thế R1 mới: **L=354,7, nghiêng −26,3°** (lùi xe 55 mm khi đặt R1 — ghi vạch dấu
  lùi xe vào sim/timeline + hồ sơ); biên 4,7° tới giới hạn vận hành −31°.
- **Số đo M3:** min **1,00 mm** (khe bên ống–dầm) + 3,81 mm (khe đáy ống–đáy rãnh
  Z=77); ống 38 mm lọt hẳn trong rãnh; stFront và con lăn đều ≥5 mm.
- **Số đo M4 (gắp 204,6, −30°, grip=0):** ngón cong vs vách khe trạm 50 mm min
  **0,50 mm** (thanh cố định trái vs vách trái) — đúng thiết kế 49 mm trong khe
  50 mm, trên ngưỡng audit 0,45 mm chỉ 0,05 mm. Thanh chéo hàm động dời x 1,5→0,5
  (góc xa nhất 23,59, hở 1,41 mm; biên với bóng sau dời còn +3,49 mm).

### 12.4. V-29 tham số hóa + lỗ cờ 45 mm

- Công thức (`thingbotSpecs.ts`): L_cờ = 431 − max(0, lỗ − 204,5); bản đúng R-C4:
  427,5 − max(0, lỗ − 204,5); trần khóa Lmax(+11°) = 433 − max(0, lỗ − 204,7).
  **Ngưỡng toàn hệ 204,7 mm** — 206,10 mm chỉ là ngưỡng RIÊNG tư thế cắm cờ, KHÔNG
  dùng làm ngưỡng hệ (số cũ ">227 mm", "195–214 mm", ">237 mm" đều SAI).
  Mặc định an toàn khi chưa đo: giữ L=431, lỗ mặc định 204,5.
- **Lỗ cờ sâu 30→45 mm theo luật:** `summitUpperGeo` depth 45, `summitLower` thu
  xuống Z=115 (tâm Y=57,5); miệng lỗ vẫn Z=160; `fallingFlagGroup` Y 215→200;
  quãng rơi cờ 49,6 mm → **64,6 mm** (19,6 trên miệng + 45 trong lỗ), thời gian rơi
  0,9 s → **1,0 s**; vị trí planted mới (0,−88,4,−430,6).
- **R01 sau khi đo lại (số hạng đế cờ + góc má V bổ sung vào công thức):**
  điểm trước nhất thật là **góc xa-dưới má V bóng** (gripper-local (−14,27,−7,−28,14)
  → arm-local (y=−32, z=−(L+28,14))), sau đó là mép đế cờ Ø30 (arm-local
  y=−111,31, z=−(L+11,56)). Công thức nay khớp mesh trong 0,2 mm.
  **R01 cuối: cờ 493,5 nominal / 496,5 worst (biên worst 3,5 mm); khóa 494,8 / 497,8
  (biên worst 2,2 mm); `r01Pass=true` cả hai.** Chiều cao mesh: cờ 319,6 mm,
  khóa 325,4 mm. (Số Lệnh 04 cờ 495,5/498,5, khóa 496,8/499,8 đã cũ.)
- **Ngưỡng S2 (N-P1-19):** giới hạn vận hành **−31°** (`armTiltMinDeg` −35→−31);
  −35° chỉ còn giới hạn cơ khí (L≤283). R1 mới −26,3° còn biên 4,7° tới −31°.
  Rãnh R1 không cần tính đường quét tới −35°.
- **S2 giữ 4:1:** quy tắc quyết ghi vào code (`s2KeepFourToOne`): giữ 4:1 khi và chỉ
  khi 0,4·stall ≥ 4,90·m_tay + 0,87 (cờ 80 g). **Lưu ý sai số số học trong nghiên
  cứu:** công thức cho tay 456 g ra stall ≥ **7,76 kg·cm** (4,90×0,456+0,87=3,1044;
  /0,4=7,76), trong khi nghiên cứu ghi 8,05 (tương ứng tay ~480 g) — lấy công thức
  làm chuẩn; 8,05 là ngưỡng an toàn hơn. Giữ 4:1 (stall danh nghĩa 9,4).

### 12.5. Bóng "không rõ" (N-P1-20) — sửa luật, giữ code chấm

- Luật V4 không có khái niệm bóng "không rõ"; điểm tính theo **màu thật + vị trí
  thật sau 5 s ổn định** (B.4.1, BẢNG 6). Dòng chấm `CadViewport.tsx:778` là ĐÚNG
  LUẬT — KHÔNG sửa. Phương án 0đ là TRÁI LUẬT — cấm làm.
- Đã sửa: 3 ghi chú sai (comment dòng 421, comment cảm biến, `buzzerNote` →
  "lái xác minh bằng mắt 5 s rồi đặt theo màu thật + vị trí thật") + tiêu đề App
  "unknown" → "Bóng chưa rõ — lái xác minh bằng mắt (tính điểm theo màu thật +
  vị trí thật)" + §11.5(a), §10.6, N-P2-05 trong BUILD_NOTES này.
- Thêm luật sim: mỗi bóng "không rõ" tốn **5 s xác minh bằng mắt** (`verifyHoldS`,
  FIFO dừng, timeline mất 5 s/bóng; đồng hồ trận vẫn chạy nên đúng 5 s trận).
  Sim tối đa vẫn **95đ** (không phải 90đ như §11.5(a) cũ ghi).

### 12.6. Phương pháp đo audit (N-P2-09) + tốc độ (N-P2-10)

- `scripts/audit_cad.ts`: `meshPairPenetrates` viết lại — khoảng cách **tam giác–tam
  giác chính xác** (Ericson: 6 khoảng cách đỉnh–tam giác + 9 cạnh–cạnh) + giao tam
  giác (Möller–Trumbore) + điểm-trong-mesh ĐA HƯỚNG (6 tia ±X/±Y/±Z, đa số ≥4/6)
  tại tối đa 16 tâm tam giác của mesh nhỏ hơn. AABB chỉ để loại nhanh; KHÔNG dùng
  raycast 1 hướng + đếm chẵn/lẻ (phương pháp cũ báo giả c01↔c03, tổng sai 40 thay
  vì 33). Lưới ô 16 mm; cache tam giác theo thế hệ (`triCacheGen`).
- 2 chuỗi "~0,2 m/s" cũ đã sửa theo tốc độ chốt **35 mm/s** (`PORT_BUDGET` M4,
  gate V-C2 — "~12,6 s/vòng, đường bóng 441,71 mm").
- `applyRobotState`: thêm tham số `gateOpen` (cổng S4, `rotation.z = gateOpen × 0,95`)
  + cấu hình cực trị cơ khí (283, −35°, grip=0, `countsTowardVerdict: false`).
  **Cổng ở Pickup: ĐÓNG (gate=0)** — sim chỉ mở cổng khi `simPhase==="intake"` và
  trạm trống; lúc gắp cổng đóng. (Bản audit giữa phiên để gate=1 ở Pickup là SAI
  mô hình — đã trả về 0; cặp c06↔c12 lúc đó là chạm thật, xem §12.2.)

### 12.7. Cổng S4 — phát hiện mới (lỗi có từ trước, chờ quyết vòng sau)

- Khi cổng MỞ (lúc intake, bóng vào trạm), tay cổng (dài 44 mm, pivot (204,85,88))
  xoay 0,95 rad thì đầu tự do hạ xuống Z≈50,5–52, **quét trúng sàn khung C01
  (Z 46..56) và khung băng C05 (Z 57..60)** — 2 cặp c01↔c06, c05↔c06. Ở 0,6 rad
  bóng sẽ xuyên tay ~9,45 mm nên cổng PHẢI mở ~0,95 rad bóng mới qua được
  (hở ~1,0 mm), nhưng ở góc đó tay lại quét trúng sàn/khung. Audit cũ không bao
  giờ mở cổng nên không lộ. Cách sửa (rút ngắn tay cổng, dời pivot lên, hoặc xẻ
  rãnh sàn) là quyết định thiết kế thuộc Lệnh 06/hội đồng — KHÔNG tự đổi trong
  Lệnh 05 (ảnh hưởng animation sim và đường bóng qua cổng).
- Khi cổng ĐÓNG (lúc gắp), tay cổng ở Z 85..91, Y 83..87 — các chi tiết sau kẹp
  (pin/boss/thanh chéo/tấm dưới) tới Y≈83,3 nên chạm gần (xem §12.2).

### 12.8. Kiểm chứng cuối Lệnh 05 (chạy thật, 02/12/2026)

- `npx tsc --noEmit`: **0 lỗi**.
- `npx vite build`: **pass** (built 1,43 s; chỉ cảnh báo chunk-size có từ trước).
- Đo độc lập `/tmp/bot3-l05/measure_l05.ts` (run12): M1 CỨNG 20,02 mm / má V 19,50 mm
  (open=0 và open=1); M2 R01 cờ 493,5 / khóa 494,8 (khớp công thức, PASS); M3 R1
  min 1,00 mm; M4 gắp 0,50 mm; M5 cổng đóng min 0,17 mm (thanh chéo) / 0,25 mm
  (tấm dưới), cổng mở min 4,92 mm.
- `scripts/audit_cad.ts` (output `/tmp/bot3-l05/audit_l05_final2.txt`): **§1 tổng khối
  lượng 1914 g, MAX DIM ERR 7,3 mm**; **§3 R01 mọi tư thế PASS** (cất 278, cờ 493,5,
  pickup 278, fire 278, r1 mesh 386,1 vs live 376,4, r2 373,8 vs 368,2, r3 415,0 vs
  411,7 — chênh do mesh R1/R2/R3 còn mang cờ trong kẹp; liveR01 không tính cờ ở các
  tư thế này là đúng timeline thật: cờ đã cắm trước khi đặt R1/R2/R3; tất cả <500 mm);
  **§4 tổng 53 cặp vận hành** (cũ 54 trước khi sửa giá pin; pickup 10 cặp) +
  **EXTREME-MECH (−35°) 13 cặp** (ghi nhận, không tính verdict). Các cặp còn lại đa
  số là chồng lắp gắn kết có từ trước (kẹp gắn trên ống Đoạn 3, con lăn trong khung,
  các đoạn tay lồng nhau) và chồng lấn đàn hồi 0,5 mm có chủ ý ở má V (c12↔c13 là cờ
  nằm trong rãnh V) — cần hội đồng phân loại P0/P1/P2. Tổng 53 bao gồm cả các cấu
  hình explode (25%/50%/75%) vốn là trạng thái trình diễn tách module, không phải
  tư thế vận hành.
- **Chưa xong / chờ quyết:** (1) khe cổng đóng 0,17/0,25 mm (§12.2) + tay cổng mở
  quét trúng sàn/khung (§12.7) — chờ hội đồng/Lệnh 06; (2) V-C4 đo thật má cao su
  0,5 mm + rãnh V; (3) V-29 đo lỗ thật (mặc định 204,5 mm); (4) V-9 + V-C8 (stall,
  cân tay) trước khi quyết S2 4:1/5:1; (5) STL: 12 file thật/56 — c11-1 thiếu vát
  lõm, c12-1 má cũ — phải xuất lại sau thiết kế mới, KHÔNG in 2 file cũ;
  (6) P0 cũ còn mở: P0-01, P0-02, P0-05, P0-10 (4 gate), P0-12, P0-13.

### 12.9. File đổi / tạo ở Lệnh 05 (code + hồ sơ)

| File | Thay đổi chính |
|---|---|
| `src/three/geometryBuilders.ts` | C12 Phương án D mới (hàm động cong + hàm cố định V-block, pin Ø4 (20,0,10), boss r=3,5, S3 (0,40,−12) + giá S3, má V bóng/cờ dài 14 mm, tay cờ y+20..+25, đuôi ngón vây trên ống, giá đỡ pin luồn dưới boss, tay đòn S3→đuôi ngón); dầm trước 3 hộp (rãnh 40 mm); vát đoạn 3 sâu 7 mm; khe trạm nới 50 mm; lỗ cờ sâu 45 mm (`summitUpperGeo` depth 45, `summitLower` Z=115, `fallingFlagGroup` Y=200) |
| `src/data/thingbotSpecs.ts` | `r1ClearanceSlot` R1-a (rãnh dầm 40 mm, stFront chỉ dự phòng); `s2KeepFourToOne` + quy tắc quyết S2; `armTiltMinDeg` −35→−31; gripper spec Phương án D (Lf=23, rộng phủ bì 49 mm); `flagHoleCadDepthMm` 30→45; V-29 helpers (`V29_SYSTEM_THRESHOLD_MM`=204,7, `flagLengthForHoleMm`, `flagLengthRC4ForHoleMm`, `lockMaxLengthForHoleMm`); `getMaxSafeArmLengthMm` + `computeLiveR01` (số hạng đế cờ + góc má V, truyền `flagHoleDistanceMm`); `POSE_PRESETS` (flag/r1/pickup); `PORT_BUDGET` M4 + gate V-C2 (35 mm/s); gate V-29/V-9/V-C4 mới; C12 module + SUB_PARTS C12-1..4 + STL + assembly step 9 + C13-2 (sâu 45 mm) + S1/S2 port role; `TIMELINE_180S` (lùi xe 55 mm R1, 5 s xác minh bóng "không rõ") |
| `src/components/CadViewport.tsx` | Xoay hàm chỉ `jawMoving.rotation.y = −jawAngle`; bóng "không rõ": `verifyHoldS` 5 s (FIFO dừng, đồng hồ trận vẫn chạy) + sửa 3 ghi chú sai; rơi cờ 64,6 mm / 1,0 s, planted (0,−88,4,−430,6); phaseDetail R1 "xe đã lùi 55 mm (vạch dấu)" |
| `src/App.tsx` | Tiêu đề "unknown" → "Bóng chưa rõ — lái xác minh bằng mắt (tính điểm theo màu thật + vị trí thật)" |
| `scripts/audit_cad.ts` | `meshPairPenetrates` đo tam giác chính xác (Ericson + Möller–Trumbore + điểm-trong-mesh đa hướng); `applyRobotState` thêm `gateOpen` + `triCacheGen`; cấu hình cực trị cơ khí (283, −35°) không tính verdict; Pickup gate=0 (cổng đóng lúc gắp, đúng sim) |
| `docs/BUILD_NOTES_BOT3.md` | Sửa §10.3/§10.6/§10.11 (rơi cờ 64,6 mm), §11.1 V-29 (ngưỡng hệ 204,7 mm), §11.5(a)/N-P2-05/N-P2-07 (bóng "không rõ", rơi cờ), §11.7/§11.8 (ngưỡng V-29, R01 mới) + thêm §12 này (nối bằng `cat >>`) |
| `docs/concepts_3_mau.md` | Cập nhật Lệnh 05 (ngưỡng V-29 204,7 mm; R01 cờ 493,5/496,5, khóa 494,8/497,8; R1 354,7/−26,3°); master `research_notes/` KHÔNG sửa |
| `docs/che-tao/r01/R01-moi-tu-the.md` | Đồng bộ tư thế R1 mới + R01 mới theo mesh thật Lệnh 05 |
| `/tmp/bot3-l05/` (tạm, ngoài repo) | `measure_l05.ts` (M1–M5, đo tam giác chính xác), `diag_frontmost.ts`, output `measure_l05_run1..12.txt`, `audit_l05.txt`, `audit_l05_final.txt`, `audit_l05_final2.txt` |

### 12.10. Hồ sơ chế tạo Lệnh 05 (agent hồ sơ, 02/12/2026 — KHÔNG push git)

**STL xuất lại (đã đo thật bằng `/tmp/verify_stl.py`):**
- `c11-1_ong-doan-3.stl` — sinh mới từ `gen_stl_bot3.py l05` (hàm `tube_c11_1_l05`;
  script cũ không có hàm sinh c11-1, chỉ có ống trơn). Bbox **180,00 × 32,00 × 26,00 mm**,
  132 facets, thể tích **40.232,7 mm³** (khớp lý thuyết tay: 235,84×105 + 205,04×75 +
  bậc ~91,5). Vát lõm đáy sâu 7 mm: đáy ngoài đoạn xa Z=−6,0, lỗ trong Z=−3,8.
  File cũ (180×32×26, 32 facets, 42.451,2 mm³) đã sao lưu `/tmp/c11-1_old.stl` —
  **KHÔNG in file cũ**.
- `c12-1_cum-kep.stl` — sinh mới từ `gen_stl_bot3.py l05` (hàm `gripper_c12_1_l05`;
  hàm cũ `gripper_c12_1` vẫn vẽ hình học Lệnh 03 — yoke + 2 ngón đối xứng + bánh răng
  đồng bộ — nên không dùng được). Bbox **53,70 × 36,00 × 43,00 mm**, 264 facets,
  thể tích **10.138,0 mm³** (chỉ PETG: V-block cố định + giá S3 + giá pin + hàm động
  cong; đã loại 8 má cao su C12-2, pin thép Ø4×24 + tay đòn (BOM b12), servo S3 (b07)).
  File cũ (42×40×44, 336 facets, 28.231,7 mm³) đã sao lưu `/tmp/c12-1_old.stl` —
  **KHÔNG in file cũ**.
- Lưu ý: `PETG_STL_LIST` trong code vẫn ghi c12-1 "54 × 61 × 61 mm (ƯỚC)" — số đo STL
  thật (53,7×36×43, chỉ PETG) là chuẩn; ước tính code gồm cả servo/pin/tay đòn, cần
  agent code sửa sau (hồ sơ không sửa `src/`).

**Độ phủ (đếm lại file thật trên đĩa, 02/12/2026):** STL 12 file, laser 14 file
(7 DXF + 7 SVG), BOM 12 món (b01–b12), tổng phần đã có giá **1.337.000₫** (b03 cắt
laser + b08 mạch ThingBot vẫn chưa có giá — tổng tuyệt đối chưa chốt). Độ phủ
**37/56** (14 laser + 12 STL + 11 mảnh mua sẵn) — không đổi so với Lệnh 04.

**4 STL thiếu (lý do đã cập nhật theo Phương án D):** C04-5 chờ V-10 (gá GY-31);
C06-4 chờ V-9 (gá S4); **C12-2 không còn là file riêng** — rãnh V nay nằm trong
V-block/hàm động của file c12-1 mới (8 má cao su, cắt từ tấm cao su, không in 3D);
**C12-3 yoke cũ ĐÃ BỎ** (nay là "chiều rộng toàn cụm kẹp" 49 mm, CHỐT).

**Docs đã đồng bộ (hồ sơ Lệnh 05):**
- `docs/che-tao/README.md` — đầu mục Lệnh 05; CG-1/CG-4/CG-8 (biên 3,5/2,2 mm,
  V-29 204,7 mm, lỗ 45 mm); §3.1 C12-2/C12-3/C12-4 (S3 (0,40,−12)); §3.2 V-29
  (≤204,7 mm, sâu 45 mm) + V-9 (công thức S2, 7,76 kg·cm); §4; §5.1 (c11-1/c12-1
  đã xuất lại); §5.2 (C12-2/C12-3 lý do mới); §6 #7/#8/#16/#17; §7 mục 6; §8
  (C12 + R1-a đã xong, V-29 204,7 mm, 2 vấn đề S4 chờ quyết).
- `docs/che-tao/laser/README-laser.md` — C06-2 khe trạm 50 mm; sheet_c01_3 rãnh R1-a
  (X 150..190, rộng 40 mm, sâu 5 mm, Z 77..82, chờ V-C4 mới cắt; KHÔNG cắt rãnh stFront).
- `docs/che-tao/lap-trinh-tu-lap.md` — Bước 1 (rãnh R1-a), Bước 4 (không cắt stFront
  + 2 vấn đề S4), Bước 5/6 (S2 vận hành −31°…+15°, công thức stall), Bước 8 (vát 7 mm,
  STL c11-1 mới, đính chính đáy Z=71,2 mm), **Bước 9 viết lại toàn bộ theo Phương án D**,
  Bước 10 (lỗ cờ sâu 45 mm).
- `docs/che-tao/bom/KHOI-LUONG.md` — §1 C12 (bánh răng đồng bộ đã bỏ, 54 g vẫn là
  ước tính chưa cân); §5 quy tắc quyết S2 theo công thức + đính chính 8,05 sai số học.
- `docs/che-tao/bom/BOM-gia-that.md` — ghi chú đồng bộ Lệnh 05 (12/12 khớp, tổng
  1.337.000₫ không đổi; b12 đã có trục Ø4 cho pin hàm động).
- `docs/che-tao/r01/R01-moi-tu-the.md` — §4 hệ quả S2 theo công thức; §5 hàng S4
  thêm 2 vấn đề cổng chờ quyết.
- `docs/concepts_3_mau.md` (bản copy trong repo; master `research_notes/` KHÔNG sửa)
  — S2 −31°…+15° (vận hành), Kẹp S3 Phương án D, R1 (tâm bóng (−83, 25), L=354,7,
  −26,3°), thả cam −20°…−31°, timeline R1 mới, công thức S2 + đính chính 7,76 ở §C.6,
  vấn đề cổng S4 mở ở §7.3, khe trạm 50 mm ở §C.3 (e).
- §9 đã thêm lưu ý: số R01 trong §9 là số Lệnh 03 (đã cũ); §11.10 sửa "file cuối
  808 dòng" → 812 dòng (số dòng thật cuối Lệnh 04).

**2 vấn đề cổng S4 — CHỜ QUYẾT Lệnh 06/hội đồng, đã ghi vào hồ sơ (README §8 mục 6,
R01 §5, lap-trinh Bước 4, concepts §7.3):** (a) lúc gắp (cổng ĐÓNG) thanh chéo/tấm
dưới sau kẹp chỉ hở tay cổng 0,17/0,25 mm (dưới ngưỡng audit 0,45 mm); (b) khi cổng
MỞ (lúc intake) tay cổng 44 mm xoay 0,95 rad quét trúng sàn C01 + khung băng C05.

**Chưa xong:** 4 STL thiếu vẫn thiếu (chờ V-9/V-10/V-C4); mọi gate đo thật vẫn CHƯA ĐO;
`PETG_STL_LIST` trong code vẫn ghi kích thước ước tính c12-1 (cần agent code sửa).

**Kiểm chứng grep cuối phiên (02/12/2026, toàn `docs/`):** 0 số cũ còn dùng live trong
`docs/che-tao/` — `446,7` chỉ còn trong lịch sử có chú thích (`lenh-cai-tien-02/03/04`,
`VERIFICATION_BOT3`, `BUILD_NOTES §9`, `R01-moi-tu-the.md` "đã bỏ"); `206,10` chỉ còn
trong `lenh-cai-tien-05.md` ("KHÔNG dùng làm ngưỡng hệ"); `~0,2 m/s` chỉ còn trong
lệnh cũ + chú thích SAI; lỗ cờ 30 mm: 0 hit trong `docs/che-tao/`; `stall <9,4` chỉ
còn trong lịch sử Lệnh 03 (`BUILD_NOTES §9/§10`, `VERIFICATION_BOT3`) và chú thích
"quy tắc cũ" trong `che-tao/`; `308,2/−30,7°` chỉ còn trong lịch sử Lệnh 03/04 +
`R01` "số cũ Lệnh 04"; `−35°…+15°` chỉ còn trong `lenh-cai-tien-01/05` (lệnh cũ);
khe trạm 44 mm chỉ còn trong lệnh cũ + `BUILD_NOTES §10/§12.2` có chú thích nới
44→50 mm. 1 chỗ sót thật đã sửa trong phiên này: `R01-moi-tu-the.md` dòng 37 (biên
0,2 mm / 499,8 Lệnh 04) nay chú thích rõ "ĐÃ CŨ — số đúng Lệnh 05: khóa 2,2 mm,
cờ 3,5 mm". Tên repo trong docs: 0 hit `fanroc-bot1`/`fanroc-bot2`.

## 13. Lệnh 06 — Cổng S4 trượt + cam, S3 +15X, đệm kẹp 15 mm, FIRE mới, bảng L mới (02/12/2026; KHÔNG push git)

**Lệnh:** `docs/lenh-cai-tien-06.md` (287 dòng). **Nghiên cứu:** `research_notes/.../vong2-bot3/nghien-cuu-lenh06.md`
(429 dòng) + `sat_lenh06_bot3.py` (chạy lại, exit 0). **Baseline kiểm chứng Lệnh 05:**
CHƯA ĐẠT 12 P0 / 36 P1 / 26 P2, điểm thật 0đ/95đ (thu bị chặn N-P0-09 + cờ bị chặn
N-P0-08 + thả bị chặn N-P0-10/N-P0-11; trần sau Lệnh 06 nếu sửa hết P0: 95đ/215đ).
**Chỉ xây dựng — KHÔNG chấm verdict** (đội kiểm chứng độc lập chấm sau). **KHÔNG cắt laser /
in 3D hàng loạt** tới khi V-29 + bench V-C4 đạt — chỉ chuẩn bị 1 bộ thử sau khi cổng qua.

### 13.1. Kiểm tra danh tính — PASS 5/5 (kiểm trực tiếp trên code local, 02/12/2026)
1. `index.html:6` title "ThingBot CAD 3D — Mẫu C: Hút gầm + Tay thò thụt" ✓
2. `SPEC_C` / `MODEL_C_MODULES` 14 module C01–C14 tại `thingbotSpecs.ts:663` ✓
3. Cơ chế hút gầm + racetrack + tay 3 đoạn (C03 con lăn Ø44, C05 băng racetrack, C09/C10/C11 tay 3 đoạn) ✓
4. `SUB_PARTS_56` = 56 mục tại `thingbotSpecs.ts:1015` ✓ (nay 57 mục sau khi thêm C11-3 — xem §13.3)
5. Repo `ltliem89/fanroc-bot3` (không có `.git` local nên không đối chiếu được remote — tên theo hồ sơ Lệnh 05 đã kiểm chứng) ✓

### 13.2. Code đã sửa — XONG (`npx tsc --noEmit` 0 lỗi, `npx vite build` pass sau mỗi đợt)
- **`src/data/thingbotSpecs.ts`:** `GRIPPER_OFFSET_MM = 27` + `GRIPPER_SPACER_MM = 15` (export mới);
  `SPEC_C.gripperOffsetMm: 27`, `gripperSpacerMm: 15`, `gripperPoleCenterAheadMm: 12→27`,
  `gripperTipAheadOfWristMm: 23→38`; `r1ClearanceSlot.note` sửa (Đoạn 3 = 32 mm, X 154..186,
  hở 4 mm/bên; Đoạn 2 38 mm hở 1 mm/bên).
  V-29: `flagLengthForHoleMm` → đổi tên `flagMaxLengthForHoleMm` (416 − max(0, lỗ−204,5));
  `flagLengthRC4ForHoleMm` 427,5→412,5; `lockMaxLengthForHoleMm` 433→418; comment làm rõ
  LIMIT vs PLACEMENT COMMAND (N-P2-17).
  `getMaxSafeArmLengthMm` viết lại thành `getMaxSafeArmLengthDetailMm` (trả `{maxL, limitingFactor}`)
  + wrapper cũ: góc servo **TRÊN y=+26 khi θ<0, DƯỚI y=+4 khi θ≥0** (N-P1-21); hằng số z kẹp +15
  (hàm −(L+38), má V −(L+43,14), servo −(L+38), đế cờ −(L+26,56)); sàn bóng 12→27, kẹp 23→38;
  khóa +11° 433→418; khóa sàn −35° 283→268,5.
  `L_MAX_INTERLOCK_TABLE`: thêm +10,3°, lấy limitingFactor từ hàm detail. **Số Lmax thật
  (đo tsx 02/12/2026, khung L mới):** −35°→268,5; −30°→309,6; −25°→368,9; −20°→443,1;
  −15°→432,2; −10°→425,5; −5°→422,4; 0°→417,8; +5°→416,8; +10°→419,3; +10,3°→419,5;
  +11°→418,0 (khóa); +15°→418,0. (Số 458,1/447,3/440,5 trong lệnh §1.6 là khung cũ, trừ 15 mm đệm.)
  `checkFlagReleaseInterlock`: 430→415 mm; thêm `ROLLER_INTERLOCK_MIN_TILT_DEG = −27`,
  `ROLLER_INTERLOCK_MAX_L_MM = 200`, `rollerInterlockAllowsArm()` / `clampRollerInterlock()`
  (cấm L>200 & θ<−27° khi kẹp bóng; tư thế (283,−31°) loại khỏi envelope).
  `POSE_PRESETS` bảng L mới: pickup **187,4/−30°** (tip 72,7/116,3), R1 **339,7/−26,3°**
  (−69,5/59,5), R2 **304,8/−15°** (−59,4/131,1), R3 **341,4/−8,6°** (−102,6/159,0),
  cờ **416/+10,3°** (−174,3/284,4; tâm cờ −205,3/264,6 không đổi), FIRE **337,5/−26,5°**
  (−67,0/59,4; bóng Y=−80, Z=25, đáy Z=5). Stowed giữ 185/0°. Khóa (418/+11°) tip
  (−175,3/289,8).
  `computeLiveR01`: hằng số +15; `v29ExtraMm` kích hoạt theo `hasFlagInGripper` (thay L≥420 —
  cờ/khóa nay 416/418 < 420 nên điều kiện cũ không bao giờ kích hoạt); `flagTopZ` 21,8→36,8;
  góc servo theo dấu θ.
  `buildAllPosesR01Table` posLock 433→418; docblock R01 cập nhật số live (cất 292×278,0×259,
  worst 295×281,0×262; cờ 292×493,5×320, worst 295×496,5×323; khóa 292×494,8×325, worst
  295×497,8×328).
  `SUB_PARTS_56`: C06-2 rãnh 50→51,5 mm (tường phải dời +1,5 mm); C06-3/C06-4 cổng trượt +
  gá S4 trái (xem §13.4); C06-1 giữ nguyên; C11-1 ghi thêm đệm; **thêm C11-3** (tấm đệm
  32×26×15, lỗ 20×14) → **57 mục** (tên export giữ `SUB_PARTS_56` để không phá import, đã ghi
  chú lý do); C12-1 gờ ±19,85 + má V cờ z=−16,09; C12-4 S3 (15,40,−12) + tay đòn
  (15,45,1)→(19,17,18); BOM b12 "Đủ 56 mảnh"→"Đủ 57 mảnh". `MODEL_C_MODULES`: C06 tên mới +
  dimensionsMm **{52,111,110}** (đo audit vòng 4; cũ {70,79,36}), thicknessMm "rãnh trạm
  51,5 mm", massNote ghi audit đo mesh 38 g (spec 64 g giữ nguyên ước tính, chờ cân CG-3);
  C11 tên (C11-1..3) + length 185→200; C12 dimensionsMm **{48,68,62}** (đo audit 02/12/2026;
  cũ {54,61,61} vẫn ghi ƯỚC — đã sửa). `PETG_STL_LIST`: stl_c11_1 "200,0×32,0×26,0 mm
  (đo bbox STL Lệnh 06)"; stl_c12_1 "68,4×36×43 mm (đo bbox STL Lệnh 06; S3 dời +15X →
  X tới 41,7)"; stl_c06_3 "106,5×45,0×110,0 mm (đo bbox STL Lệnh 06; tấm 43×28×3, notch
  X 186..192 × Z 81..100)". `ASSEMBLY_STAGES` bước 8 (thêm tấm đệm C11-3 + 4 vít M3) và
  bước 9 (S3 (15,40,−12), tay đòn mới, cảnh báo giá S3). `VERIFICATION_GATES`: V-29 criteria
  431→416, 433→418; V-C4 bổ sung bench cổng trượt T1..T5 + giữ cờ 5/5 + waypoint 10 lần;
  V-C6 R3 341,4 / cờ 416. `SCORING_TABLE`: cờ 416, R1 339,7, R2 304,8, R3 341,4, FIRE 337,5.
  `PORT_BUDGET` S1: ≤418 @+11°, ≤268,5 @−35°.
- **`src/three/geometryBuilders.ts`:** C11-3: 4 hộp khung đệm 32×26×15, lỗ 20×14, tại
  tube-local z −185..−200 (tâm −192,5). C12: `gripperGroup.position.z` = −(L+15) qua spacer;
  S3 (0,40,−12)→(15,40,−12); s3PlateL x −16,35→−1,35; s3PlateR 16,35→31,35; s3PlateBack
  x 0→15; tay đòn linkDir (4,−28,17), dài 33,0, giữa (17,31,9,5); 4 má V cờ −4,09 theo z
  (cố định −15,91/−16,27; động −25,91/−26,27); máng đỡ má V cờ dời theo (fFlagArm z −12→
  −16,09; flagArm fg z −22→−26,09); gờ kẹp mặt trong +1,5 (fLedge Box 5,75→4,25 tại
  x −21,975; gờ động fg x 1,975); comment thanh chéo "23,98 (+3,98)"→**"23,48 (+3,48)"**
  (N-P1-24); comment Đoạn 3 "38 mm, X 151..189"→**32 mm, X 154..186** (N-P1-26); comment
  N-P2-15 đính chính va S3 cũ là xuyên kiểu cạnh–mặt (edgePenDepth 12,00/12,13 mm), không
  phải thân chồng 4×4,5×12 mm; comment N-P2-13 (báo giả — toWorld (204,88,85) theo
  (worldX,worldY,worldZ) = spec (X=204,Y=85,Z=88), không hoán vị).
  `flagGroup` tự đúng qua `gripperPoleCenterAheadMm` = 27; bóng trong kẹp gripper-local
  (0,0,−12) không đổi. C06-1/C06-2: tường trạm phải stRight dời +1,5 mm (X 195..198,25 →
  **196,5..199,75**, tâm 198,25); đế phải stBaseRight dời +1,5 mm (X 195..199 →
  **196,5..200,5**, tâm 198,5); khe trạm nay 51,5 mm. C06 cổng trượt: xem §13.4.
- **`src/components/CadViewport.tsx`:** Máy trạng thái waypoint (`wpQueue` + `wpQueueFor` +
  helper `nextWaypoint`): pha "place" build queue [W1 (185,−30°) → W2 (185,0°) → đích], bỏ
  qua waypoint đã tới trong dung sai 3 mm/1,5°; pha "pickup" build [W1 → pickup]; reset trong
  `resetSim` và khi đặt xong. **Thứ tự đúng: THU L TRƯỚC rồi mới nghiêng** — đề xuất cũ
  "nghiêng lên trước rồi mới thu L" là SAI (−10,37 mm), KHÔNG làm theo. Pha "intake"/"done"
  về (185,0°) trực tiếp (đường W3→W2 đã quét sạch). `gripperGroup.position.z =
  −(curArmL + SPEC_C.gripperSpacerMm)` (thêm +15). Cổng: `gatePivot.rotation.x =
  curGateOpen * π`; `gatePanel.position.y = 80 + 45*curGateOpen` (bỏ `rotation.z` cũ).
  Liên động con lăn: `targetL = clampRollerInterlock(targetL, targetTilt, ballInGripper !== "none")`
  áp MỌI TICK sau khối `clampSafeArmLength` (import `clampRollerInterlock`). Text: cờ L=416,
  S3 mở khi L≥415; pickup L=187,4; FIRE mới (L=337,5, −26,5°, bóng Y=−80, Z=25, đáy Z=5);
  R1 L=339,7.
- **`src/components/BottomControlDock.tsx:282`:** title nhả cờ L=431→416, L≥415.
- **`scripts/audit_cad.ts`:** `applyRobotState` — `gripperGroup.position.z = −(clampedL +
  gripperSpacerMm)`, cổng `gatePivot.rotation.x = gateOpen*π` + `gatePanel.position.y =
  80 + 45*gateOpen`, comment M5 cập nhật (tay cổng cũ đã bỏ); `scanConfigs` — Pickup
  187,4/−30°, R1 339,7/−26,3°, **thêm R2 304,8/−15° và FIRE 337,5/−26,5°**, R3 341,4/−8,6°,
  Flag 416/+10,3°, **thêm "Gate OPEN (tấm trượt nâng 45 mm, cam 180°)" gate=1**;
  EXTREME-MECH (283,−35°) giữ nguyên, không tính verdict.

### 13.3. Hồ sơ đã đồng bộ (phần code/spec + tài liệu, 02/12/2026)
- `SUB_PARTS_56` / `MODEL_C_MODULES` / `PETG_STL_LIST` trong `thingbotSpecs.ts`: xem §13.2
  (C06 {52,111,110}, C12 {48,68,62}, stl_c11_1 200,0×32,0×26,0, stl_c12_1 68,4×36×43,
  stl_c06_3 106,5×45,0×110,0 — đều là số đo thật từ audit/STL, không còn "(ƯỚC)" ở c12-1).
- `docs/che-tao/r01/R01-moi-tu-the.md`: bảng 8 tư thế L mới (gắp 187,4, FIRE 337,5, R1 339,7,
  R2 304,8, R3 341,4, cờ 416, khóa 418; R01 dài KHÔNG đổi); bảng L_max khung mới + limitingFactor
  (probe `computeLiveR01`/`getMaxSafeArmLengthDetailMm` Lệnh 06); liên động nhả cờ L≥415;
  §4 mô-men tính trực tiếp bằng `computeLiveR01` (Cất 1,67/1,93/2,09; gắp 1,46/1,69/1,83;
  FIRE 2,57/2,98/3,22; R1 2,59/3,00/3,25; R2 2,52/2,92/3,16; R3 2,87/3,32/3,60;
  cờ 3,43/3,98/4,30; khóa 3,44/3,99/4,31; xấu nhất ngang L=460: 3,50/4,06/4,39);
  §5 bảng cổng S4 mới; công thức V-29 416/418 (lỗ 220 mm → L_cờ 400,5 mm, dài worst 481,2 mm);
  kiểm chứng liên động tính lại (không khóa, L=460 ở +11°: dài 536,0/worst 539,0 FAIL;
  ở −35°: đầu tay Z=−53,9, bóng chìm tới Z≈−110 mm — số cũ −47,3 mm là đo mesh Lệnh 03,
  hình học cũ d=12, đã bỏ). **Đính chính trong đợt đồng bộ:** bảng Lệnh 05 ghi nhầm đầu tay
  R1 là tâm bóng (−82,8/24,9) — đầu tay thật (−69,5/59,5), tâm bóng (−82,6/25,0), đáy bóng Z=5.
- `docs/che-tao/README.md`: thêm dòng "Cập nhật Lệnh 06"; L cờ 416 (dòng 32, 72, 78), công thức
  V-29 416/418 (dòng 118), R1 339,7 (dòng 78, 143, 234), độ phủ **38/57** (thêm C11-3, hình học
  trong file c11-1_l06 — không có file riêng), STL 13 mục; §5.2 C06-4 ghi chú gá servo trái
  trong file c06-3_l06 (không phải gá chữ U như định nghĩa, SG90 vẫn CHƯA ĐO V-9); §8 mục 1–2
  cập nhật STL Lệnh 06. Dòng 7 (đoạn "Cập nhật Lệnh 03") giữ nguyên 431 — đó là lịch sử Lệnh 03,
  không sửa lịch sử. Câu "lỗ 214 mm → cờ VƯỢT 7,8/9,1 mm worst" (§8 mục 5) là số theo L=431
  Lệnh 05 — **chưa tính lại theo L=416**, cần tính lại ở vòng sau.
- `docs/che-tao/stl/DANH-MUC-PETG.md`: §1 c06-3/c11-1/c12-1 theo số STL mới + đoạn "Kiểm lại
  Lệnh 06" (bbox/facet/thể tích + ghi chú winding `cylinder_y` cũ); §2 c11-1/c06-3 mới/c12-1
  (S3 +15X, thanh chéo +3,48 đính chính N-P1-24, `PETG_STL_LIST` đã sửa ƯỚC, 2 vấn đề cổng S4
  ĐÃ XỬ LÝ); §3b độ phủ 38/57 (14 laser + 13 STL + 11 BOM).
- `docs/concepts_3_mau.md` (bản copy trong repo): §C.3 toàn bảng L mới (gắp 187,4, R1 339,7,
  R2 304,8, R3 341,4, cờ 416, FIRE 300–340 / −26°…−30° — tư thế chốt 337,5/−26,5°);
  các chỗ L cờ 431→416 (dòng 257, 259, 301, 330, 374, 386), bảng điểm R1/R2/R3 (332–334),
  R-C3/R-C4/R-C6, liên động §7 (L≤418 @+11°, L≤268,5 @−35°). Bản master trong
  `research_notes/` chỉ sửa hàng FIRE §C.3 (các hàng khác của master vẫn là số trước Lệnh 05
  — cờ 442, R3 347… — chưa đồng bộ từ trước, không thuộc phạm vi Lệnh 06).

### 13.4. Thiết kế cổng S4 — 4 vòng audit, thiết kế cuối cùng đã chốt trong code
Thiết kế theo đúng số lệnh (cổng phải: trục cam (196,85,121), tấm Y 83,5..86,5, thanh ngang
trên Z 142..147) **được audit chứng minh là không làm việc được** — 3 nhóm xung đột mới
(không có ở Lệnh 05, vì cổng cũ thấp Z≤92). Đã sửa qua 4 vòng audit (xem §13.5 về số va chạm):
- **(a) Thanh ngang vs ống tay**: thanh ngang trên (X 145,5..194,5, Y 88..94, Z 142..147) bị
  ống tay Đoạn 1/2/3 quét xuyên tới ~5 mm ở pickup/R1/FIRE (tâm ống tại Y≈91 ở Z≈127–139,
  nửa cao ống 16–19 mm). **Đã BỎ thanh ngang trên**; thay bằng 2 chân bắt sàn (xem dưới).
  Thanh ngang dưới thử ở vòng 2 (X 146..194, Z 56..60) bị băng dưới C05 (X 150..190, Y 66..210,
  Z 57..60) cắt 3 mm → **cũng BỎ**.
- **(b) Cam/trục/trụ ray phải vs puli đồng bộ 2:1 Đoạn 1**: puli trước C09-3 (r=5, dày 4,
  arm-local (25,0,−168) → spec X 193..197) quét cung tròn bán kính 168 quanh trục tay
  (170,235,210). Tâm cam phải (196,85,121) cách trục tay 174,4 mm — chỉ cách cung puli
  6,4 mm → puli lọt sâu vào đĩa cam (xuyên tới 19,5 mm ở R1, 19,0 mm ở FIRE, 9,4 mm ở
  pickup; trục S4 vs puli ~0,8 mm ở pickup — đã xác minh bằng tính tay độc lập 02/12/2026);
  trụ ray phải (X 192..194) cũng bị puli quét (1 mm theo X). Cam Ø45 KHÔNG thể đặt ở phía
  phải ở bất kỳ độ cao nào làm việc được (vùng cấm là vành khuyên bán kính 140,5..195,5
  quanh trục tay trong góc quét θ∈[−31°,+11°]; pinion dự phòng module 1,0/30 răng tại cùng
  trục cũng va puli). **Đã dời cụm S4 + cam + trục sang PHÍA TRÁI cổng**: trục cam spec
  **(140, 66, 121)**; servo tâm **(127, 71, 121)**, `rotation.z=−π/2` (bánh răng local
  (0,13,−5) → +13X/−5Y → rơi đúng (140,66,121), đồng trục với cam nên KHÔNG cần trục nối
  riêng); vỏ servo X 116..138, Y 60..82, Z 115..127; tai bắt vít dọc X 131..133, Z 106..136;
  gá: trụ đứng Box(3,55,24) tâm (91,5, 71, 83,5) + tấm đỡ Box(38,5,4,24) tâm (110,75, 72, 113)
  dừng ở X=130 (hở tai servo 1 mm; thân servo ngồi trên tấm X 116..130, thò 8 mm).
  KHÔNG dời puli (cơ cấu đồng bộ 2:1 đã kiểm chứng Lệnh 05 — dời puli là thay đổi cơ cấu tay,
  rủi ro hơn). Trục cam dời Y 85→66 ở vòng 4 để né nắp Mica Làn 1 (X 94..147, Y 90..210,
  Z 108,5..113,5): đĩa cam Y≤88,5 hở nắp 1,5 mm; tấm đỡ Y≤84 hở nắp 6 mm; servo Y≤82 hở nắp 8 mm.
- **(c) Tấm trượt vs vách ngăn Làn 1/2 + pin/boss (E1)**: vách ngăn C05-4 (X 146,0..148,5,
  Y 85..210, Z 60..108). **Tấm dời về Y 81..84** (trước vách làn Y≥85; hở bóng trạm 1 mm,
  hở bóng chờ 2 mm; mép trái hở vách ngăn 0,5 mm) + **khoét notch góc trên-phải
  X 186..192 × Z 81..100** cho pin/boss + gá dưới pin đi qua ở pickup (pin X 188..192,
  boss X 186,5..193,5, gá dưới pin X 187..192, Z 83,1..89,2). Tấm gồm 2 hộp: chính
  Box(37,28,3) X 149..186, Z 60..88 + dải dưới-phải Box(6,21,3) X 186..192, Z 60..81.
  **Đỉnh tấm hạ 100→88** (Đoạn 3 chạm đáy tấm ở Z=90,3 tại pickup — tấm cũ Z 60..100 xuyên
  9,7 mm; đây là va CÓ SẴN từ audit Lệnh 05, tấm cũ cũng chạm); tấm 28 mm vẫn chặn bóng Ø40
  (đỉnh 88 cao hơn tâm bóng 80 là 8 mm; bóng lăn trên băng Z=60 không thể đội qua).
  Đóng Z 60..88, mở Z 105..133 (nâng 45 mm, đáy mở hở đỉnh bóng +5,0 mm).
- **Trụ ray**: 2 trụ Box(2,62,3) X **145,5..147,5 / 194..196**, Y 81..84, Z 56..118 — đặt
  NGOÀI ống Đoạn 1 (X 148..192, rộng 44 mm), DƯỚI puli đồng bộ (đáy puli Z≥118,5 ở θ=−31°),
  NGOÀI boss kẹp (X≤193,5 ở pickup): trụ trái hở ống 0,5 mm, hở tường trạm trái 0,5 mm;
  trụ phải hở boss 0,5 mm, hở ống 2 mm, hở puli 0,5 mm theo Z, hở tường trạm phải
  (đã dời +1,5 mm) 0,5 mm; đỉnh trụ Z=118 vẫn giữ tấm mở (đáy 105) 13 mm. Tấm có độ rơ
  ngang 1,5 mm trái + 2 mm phải (trụ không ôm sát mép tấm do ống/puli/boss chiếm chỗ) —
  vẫn chặn bóng Ø40 (khe lớn nhất 6,5 mm). Hai trụ đứng trên sàn qua 2 **chân bắt sàn**
  Box(4,5,3,8) Z 56..59 (trái X 145,5..150, phải X 192..196,5, Y 78..86). Hai trụ là
  công-xôn 62 mm chỉ giằng ở chân — kiểm độ cứng ở bench T2 (cân nhắc trụ dày 4 mm).

### 13.5. Hai phát hiện quan trọng (ghi vào hồ sơ + báo cáo cuối, không tự ý đổi lệnh)
- **13.5.1. Sai lệch 5 mm trong ánh xạ cổ hạ của nghiên cứu §5** (đệm 15 mm vẫn đúng và an toàn):
  nghiên cứu ghi cổ hạ C11-2 ở arm-local z −(L+0,5)..−(L+5,0), suy ra đệm 10 mm vẫn chìm
  −3,00 mm, cần đệm 15 mm (d=27) mới hở +2,0 mm. Nhưng code thật: `armStage3Group.position.z =
  −(L−185)`, cổ hạ tube-local z −180,5..−185 → arm-local **−(L−4,5)..−L**, mặt trước cổ hạ ở
  đúng −L (không phải −(L+5)). Bằng chứng: kiểm chứng Lệnh 05 đo bóng vs cổ ống **−8,00 mm
  hằng số ở d=12** — khớp mặt cổ ở −L (12−20=−8), không khớp −(L+5) (sẽ là −13). Suy ra theo
  hình học code: d=27 → hở cổ hạ **+7,0 mm** (không phải +2,0), hở mặt miệng ống −(L−5)
  **+2,0 mm** (hai số trong nghiên cứu bị hoán đổi); d=22 (đệm 10 mm) → hở cổ hạ +2,0 mm.
  Kết luận: **xây theo đúng lệnh (đệm 15 mm, d=27)** — an toàn theo cả hai cách ánh xạ
  (≥1,5 mm), không tự ý đổi sang 10 mm. Ghi rõ mâu thuẫn để hội đồng quyết; nếu hội đồng
  xác nhận ánh xạ code là đúng thì spacer có thể rút về 10 mm ở vòng sau (kéo theo toàn bộ
  bảng L +5 mm).
- **13.5.2. Tiếp xúc cam–tấm cổng trượt chưa khớp hình học**: cam ở TRÁI tấm nên KHÔNG tì trực
  tiếp lên mép tấm được (cần tay đòn follower ngang từ cam qua tấm); đáy cam quét Z 76..121,
  không tì trực tiếp được lên mép tấm (Z=88 khi đóng → 133 khi mở) — tiếp xúc trực tiếp chỉ
  khớp nếu trục ở Z≈145. Chi tiết truyền động cam→tấm CHƯA CHỐT, phải quyết ở bench T2
  (tay đòn follower hoặc dời trục). Dự phòng thanh răng–pinion (module 1,0, 30 răng, S4 quay
  172°) CHỈ khi cam không qua bench — không làm song song; pinion phải đặt ở trục trái mới
  (trục phải cũ cũng va puli). Gá S4 thực tế kẹp thân servo (tai bắt vít dọc X 131..133 không
  bắt được vào tấm ngang) — quyết ở bench T2.
- **⚠️ Cảnh báo giá S3 (kiểm lại ở bench / CAD review):** tấm giá phải S3 (X 21..41,7) sau khi
  dời +15X **không còn chồng lên thành ống Đoạn 3** (X ±16) — kiểm lại mép vít ≥3 mm ở bench
  V-C4 / CAD review trước khi chốt in.

### 13.6. Kiểm tra đã chạy (02/12/2026)
- `npx tsc --noEmit`: **0 lỗi** (chạy lại sau mỗi đợt sửa lớn, lần cuối sau khi sửa PETG list).
- `npx vite build`: **pass** (built ~1,7 s; chỉ cảnh báo chunk >500 kB có sẵn).
- Probe tsx `/tmp/bot3-l06-probe.ts` (import từ `thingbotSpecs.ts`): R01 live khớp mesh — R1 386,1 /
  R2 373,8 / R3 415,0 / cờ 493,5 (worst 496,5) / khóa 494,8 (worst 497,8) / FIRE 383,6 (worst 386,6);
  cất 278/281 **KHÔNG đổi** (con lăn −7 vẫn là điểm trước nhất ở θ=0°); (432,−15°) worst 499,7 PASS,
  không bị kẹp; (435,−15°) bị kẹp về maxL 432,2 (liên động cũ cho qua → worst 502,6 FAIL — lỗi an
  toàn đã sửa); `checkFlagReleaseInterlock(416,10,3)` allowed, (414,10,3) blocked; roller
  (283,−31,ball) = false, (339,7,−26,3,ball) = true, (339,7,−28,ball) = false;
  `flagMaxLengthForHoleMm(204,5/206/210)` = 416/414,5/410,5; `lockMaxLengthForHoleMm(204,5)` = 418.
- Probe Lmax/limitingFactor + live R01 + mô-men (`/tmp/bot3-l06-lmax.ts`, `/tmp/bot3-l06-torque.ts`,
  `/tmp/bot3-l06-verify.ts` — chạy trong repo bằng import tuyệt đối; probe đầu ở `/tmp` lỗi
  `MODULE_NOT_FOUND` do import tương đối, đã sửa): bảng Lmax §13.2, live R01 cờ/khóa/R1/pickup/FIRE,
  mô-men §13.3, kiểm chứng không-khóa (L=460 ở +11°: 536,0/539,0; ở −35°: tip Z=−53,9).
- Script SAT Python `sat_lenh06_bot3.py`: **exit 0** (136 dòng output tại `/tmp/bot3-l06-sat.txt`).
- `npx tsx scripts/audit_cad.ts` — 4 vòng, output tại `/tmp/bot3-l06-audit.txt` (vòng 1),
  `/tmp/bot3-l06-audit2.txt` (vòng 2), `/tmp/bot3-l06-audit3.txt` (vòng 3),
  `/tmp/bot3-l06-audit4.txt` (vòng 4, mới nhất):
  - **Vòng 4 (02/12/2026): §1** — C11 đo 200×32×43 khớp spec err=0,0; **C06 đo 52×111×110**
    (spec mới {52,111,110} khớp); **C12 đo 48×68×62** (spec mới {48,68,62} khớp); các module
    khác err ≤0,5. **§2** explode 25/50/75/100% minZ=0,0 PASS. **§3 R01: 7/7 tư thế PASS, live
    khớp mesh** (stowed 292×278×259; flag 292×493,5×320; pickup 292×278×246; fire 292×383,6×246;
    R1 292×386,1×246; R2 292×373,8×246; R3 292×415,0×249,5 vs live 248 — lệch 1,5 mm, trong
    ghi chú cũ "R3 lệch do chi tiết chưa mô hình"); flag planting X=170,0, Y=−205,3 (lệch 0,8 mm
    tâm lỗ CAD — đã biết), Z=179,6. **§4 collision: 62 va chạm ở cấu hình vận hành + 12 ở
    EXTREME-MECH** (không tính verdict). Audit là triangle-test thật, ngưỡng 0,45 mm — mọi cặp
    báo đều xuyên thật >0,45 mm, chỉ in cặp mesh đầu tiên mỗi cặp module.
  - **Tiến trình va chạm vận hành: 81 (Lệnh 05 baseline / audit vòng 1) → 75 (vòng 2, sau dời
    cam sang trái + tấm Y 81..84) → 71 (vòng 3, sau hạ đỉnh tấm 88 + trụ ray X 145,5..147,5/
    192,5..194,5 + chân bắt sàn thay thanh ngang) → 62 (vòng 4, sau dời cam Y→66 + tường phải
    +1,5 mm + trụ phải 194..196 + dải tấm 6 mm).** Vòng 4 còn **0 cặp liên quan cổng mới**
    (c06↔c09/c10/c11/c12 và c05↔c06 đều biến mất).
  - **62 va chạm còn lại đều là cặp CÓ SẴN từ trước** (đội kiểm chứng độc lập phán xét, không tự
    sửa): c01↔c03 10x, c04↔c05 8x, c04↔c06 8x (đế trạm trái vs tường dốc C04), c07↔c08 9x,
    c09↔c10 5x, c11↔c12 8x, c12↔c13 3x, **c05↔c09 1x** (vách ngăn Làn 1/2 X 146..148,5 vs ống
    Đoạn 1 X 148..192 — graze 0,5 mm ở Pickup, ĐÃ CÓ trong audit Lệnh 05, do ống rộng 44 mm
    vừa khít khe 44 mm giữa vách ngăn 148,5 và vách phải 192,5, lệch tâm 0,5 mm), và các
    artifact explode (c01↔c04/c05/c06/c07/c14, c03↔c04, c05↔c07). EXTREME-MECH 12 gồm
    c06↔c10/c11 (tấm vs Đoạn 2/3 ở (283,−35°)) — tư thế không tới được (L=283 > Lmax 268,5
    ở −35°, bị kẹp; liên động con lăn cấm khi kẹp bóng) — chỉ ghi nhận.
  - **E1 (SAT lại với cổng trượt mới):** pin/boss + gá dưới pin đi qua notch X 186..192 ×
    Z 81..100 ở pickup — 0 va chạm cổng mới ở cấu hình vận hành (vòng 4).

### 13.7. Xuất lại STL — XONG 02/12/2026
Script `docs/che-tao/stl/gen_stl_bot3.py` (322 dòng): thêm helper `cylinder_x` (trục X, cho đĩa
cam) + 3 hàm Lệnh 06 + nhánh `l06`; giữ nguyên hàm Lệnh 05 làm lịch sử (KHÔNG in file cũ).
Chạy `python3 gen_stl_bot3.py l06` trong `docs/che-tao/stl/`:
- `c11-1_ong-doan-3_l06.stl`: **180 facets**, bbox **X −110..90 (200,0) × Y 32,0 × Z 26,0**,
  thể tích có dấu **+48512,7 mm³** (ống Lệnh 05 180 mm + tấm đệm C11-3 32×26×15, lỗ 20×14,
  ở X −110..−95, cách đầu ống 5 mm — đúng vị trí cổ hạ C11-2 không có trong file này;
  L05: 132 facets, 180,0×32,0×26,0).
- `c12-1_cum-kep_l06.stl`: **264 facets**, bbox **X −26,7..41,7 (68,4) × Y 36,0 × Z 43,0**,
  thể tích **+11520,3 mm³** (Phương án D + S3 +15X → X tới 41,7; gờ 4,25 mm; má đỡ cờ
  z −16,09; L05: 264 facets, 53,7×36×43).
- `c06-3_bo-cong-truot-s4_l06.stl`: **224 facets**, bbox **X 0..106,5 × Y −15,5..29,5 (45,0)
  × Z 0..110,0**, thể tích **+16842,7 mm³** (tấm notch + 2 trụ ray + 2 chân bắt sàn + đĩa
  cam Ø45×3 + gá servo trái; hệ STL: X = spec X−90, Y = spec Y−59, Z = spec Z−56; đĩa cam ở
  vị trí ĐÓNG, tâm lệch +22,5 mm theo +Z so với trục S4; đĩa đặc, KHÔNG khoan lỗ trục —
  khoan lỗ Ø5 tại điểm lệch tâm 22,5 mm (trên mép đĩa) khi lắp).
- Kiểm tra bằng script `/tmp/verify_stl.py` (tự viết 02/12/2026, đọc vertices tính bbox) —
  số trên là đo thật từ file STL.
- **Lỗi winding phát hiện khi viết `cylinder_x` (02/12/2026):** `cylinder_y` cũ có winding
  NGƯỢC (thể tích có dấu −1539,1 so với lý thuyết +1570,8 cho trụ r=5 h=20) — boss trong file
  `c12-1_cum-kep.stl` Lệnh 05 trên đĩa bị ngược hướng (đa số slicer tự sửa, nhưng là lỗi thật).
  **Đã sửa cả `cylinder_y` và `cylinder_x` mới** (đảo thứ tự tam giác; kiểm lại: cylinder_y
  +1539,1, cylinder_x +1560,7, box +1000,0 đúng lý thuyết). File Lệnh 05 trên đĩa KHÔNG xuất
  lại trong nhiệm vụ này — nếu xuất lại Lệnh 05 thì file mới sẽ đúng; ghi chú trong code +
  `DANH-MUC-PETG.md` §1.

### 13.8. Việc còn lại / còn tắc (ghi rõ, không bịa số)
- Các gate đo thật giữ nguyên "chưa đo — phải đo thật": V-29 (lỗ cờ 4 núi, ngưỡng toàn hệ
  204,7 mm), V-1, V-C1, V-C2, V-C4 (bench T1..T5 + gắp 10/10 + giữ cờ 5/5 + đường thả
  W0→W3 10 lần + khe stFront ở W0 ≥1,5 mm), V-9/V-C8 (quyết S2 4:1/5:1). P0-01: ông chủ
  deploy lại Vercel (app "Untitled") — không phải việc của đội xây.
- S2 chưa quyết (chờ V-9 + V-C8); nếu stall < 7,76 kg·cm → đổi 5:1 (để Lệnh 07). Quy tắc
  `0,4·stall ≥ 4,90·m_tay + 0,87`, tay 456 g → stall ≥ 7,76 kg·cm (số 8,05 cũ là sai số học).
- Biên mỏng cần đo thật, không làm tròn lên: pickup W0 +1,52 mm; FIRE ống +2,97 mm; R1 góc
  con lăn biên 0,7°; FIRE góc con lăn biên 0,8°; (432,−15°) R01 biên 0,3 mm.
- Tiếp xúc cam–tấm CHƯA CHỐT (cần tay đòn follower, bench T2); gá S4 thực tế kẹp thân servo
  (tai bắt vít dọc không bắt được vào tấm ngang, bench T2); độ cứng 2 trụ ray công-xôn 62 mm
  (bench T2, cân nhắc trụ dày 4 mm); tấm trượt có độ rơ ngang 1,5 mm trái + 2 mm phải.
- Câu "lỗ 214 mm → cờ VƯỢT 7,8/9,1 mm worst" trong `che-tao/README.md` §8 mục 5 là số theo
  L=431 Lệnh 05 — chưa tính lại theo L=416 trong đợt này.
- Bản master `research_notes/.../concepts_3_mau.md` các hàng §C.3 khác (cờ 442, R3 347…)
  vẫn là số trước Lệnh 05 — chỉ hàng FIRE được sửa ở Lệnh 06; đồng bộ toàn master thuộc
  vòng sau nếu hội đồng yêu cầu.
- Sửa nhỏ đã đóng/kiểm tra lại khi tiện, không chặn: N-P1-18 (giũa góc mép vát C01 ~1 mm,
  sliver thật <1 mm); N-P1-20 / N-P2-10 / N-P2-11 (đã đóng ở Lệnh 05); N-P2-16 (ghi nhận
  c07↔c08 khe 0,10 mm).

**Kiểm chứng grep cuối phiên (02/12/2026, toàn `docs/` — chỉ file .md/.csv, không tính tọa độ
đỉnh trong file .stl):** 0 số cũ còn dùng live trong `docs/che-tao/` và `docs/concepts_3_mau.md`
— `431`/`433`/`354,7`/`319,8`/`356,4`/`204,6` chỉ còn trong lịch sử có chú thích (lệnh cũ, đoạn
"Lệnh 05" trong `R01-moi-tu-the.md`/`README.md`/`concepts_3_mau.md`/`BOM-gia-that.md`, và câu
"lỗ 214 mm" chưa tính lại nêu trên); `446,7` chỉ còn trong lịch sử có chú thích; `56 mảnh` chỉ
còn trong lịch sử Lệnh 02/03/05 (`BUILD_NOTES §2/§3/§9`, `README.md` dòng 7/11/20) và tên
export `SUB_PARTS_56` (giữ nguyên có chú thích); `185–250` (tầm FIRE cũ) 0 hit trong `docs/`
sau đồng bộ (trừ chính câu này và `lenh-cai-tien-06.md` dòng 73 ghi "tầm FIRE cũ … không còn
đúng"). **Trong đợt đồng bộ này phát hiện thêm 3 chỗ sót ngoài danh sách ban đầu và đã sửa:**
`che-tao/laser/README-laser.md` (R1 354,7→339,7 + đính chính ống Đoạn 3 38→32 mm N-P1-26),
`che-tao/lap-trinh-tu-lap.md` (R1 354,7→339,7 ×2 + 2 vấn đề cổng S4 ĐÃ XỬ LÝ Lệnh 06),
`che-tao/bom/BOM.csv` + `BOM-gia-that.md` (b12 "Đủ 56 mảnh"→"Đủ 57 mảnh" + dòng đồng bộ
Lệnh 06, PETG +~26,5 cm³ thể tích đặc, tổng 1.337.000₫ không đổi), `che-tao/bom/KHOI-LUONG.md`
(ghi chú Lệnh 06 ở C06/C11/C12, tổng 2.384 g giữ nguyên chờ cân V-C8).
