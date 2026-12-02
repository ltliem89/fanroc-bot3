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

### 5.1. Mô phỏng vẫn là kịch bản-thời-gian, chưa phải vật lý tương tác (P0-16, P0-12, P0-13, P1-10, P1-11)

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

### 5.4. Cua U — đang chờ ông chủ quyết (KHÔNG tự chọn)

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
