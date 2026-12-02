/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { Ruler, Sparkles, Wrench } from "lucide-react";
import { AiEngineerDrawer } from "./components/AiEngineerDrawer";
import { AssemblyGuideDrawer } from "./components/AssemblyGuideDrawer";
import { BottomControlDock } from "./components/BottomControlDock";
import { CadViewport, SimulationStatus } from "./components/CadViewport";
import { SpecsAndCalibrationDrawer } from "./components/SpecsAndCalibrationDrawer";
import {
  CameraPresetId,
  clampSafeArmLength,
  computeLiveR01,
  KinematicsState,
  MODEL_C_MODULES,
  POSE_PRESETS,
  PosePresetId,
} from "./data/thingbotSpecs";

type ActiveDrawer = "none" | "specs" | "assembly" | "ai";

export default function App() {
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>("iso");
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const [simPlaying, setSimPlaying] = useState(false);
  const [simStatus, setSimStatus] = useState<SimulationStatus | null>(null);
  // LỆNH 03 (F): lệnh PS2 cho mô phỏng theo sự kiện — bộ đếm tăng mỗi lần bấm nút ở BottomControlDock.
  const [simCommand, setSimCommand] = useState({ resyncQueue: 0, releaseFlag: 0 });

  const [showArena, setShowArena] = useState(true);
  const [showR01Box, setShowR01Box] = useState(false);
  const [showDimensions, setShowDimensions] = useState(false);
  const [xRayMode, setXRayMode] = useState(false);

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [isolatedModuleId, setIsolatedModuleId] = useState<string | null>(null);
  const [activeAssemblyStage, setActiveAssemblyStage] = useState<number | null>(
    null
  );
  const [activeDrawer, setActiveDrawer] = useState<ActiveDrawer>("none");

  const [flagHoleDistanceMm, setFlagHoleDistanceMm] = useState(204.5); // Danh nghĩa CAD TiFa (CHỜ ĐO V-29)

  const [kinematics, setKinematics] = useState<KinematicsState>({
    armLengthMm: 185,
    armTiltDeg: 0,
    gripperOpen: 0,
    gateOpen: 0,
    hasFlagInGripper: true,
    hasBallInGripper: "none",
    activePose: "stowed",
  });

  const selectedModule = useMemo(
    () => MODEL_C_MODULES.find((m) => m.id === selectedModuleId) ?? null,
    [selectedModuleId]
  );

  const r01Report = useMemo(
    () =>
      computeLiveR01(
        simPlaying && simStatus ? simStatus.liveL : kinematics.armLengthMm,
        simPlaying && simStatus ? simStatus.liveTilt : kinematics.armTiltDeg,
        flagHoleDistanceMm
      ),
    [kinematics.armLengthMm, kinematics.armTiltDeg, flagHoleDistanceMm, simPlaying, simStatus]
  );

  const handleSelectCameraPreset = useCallback((preset: CameraPresetId) => {
    setCameraPreset(preset);
    setCameraTrigger((n) => n + 1);
  }, []);

  const handleSelectPose = useCallback((poseId: PosePresetId) => {
    const preset = POSE_PRESETS.find((p) => p.id === poseId);
    if (!preset) return;
    setSimPlaying(false);
    setExplodeFactor(0);
    setKinematics({
      armLengthMm: preset.armLengthMm,
      armTiltDeg: preset.armTiltDeg,
      gripperOpen: preset.gripperOpen,
      gateOpen: preset.gateOpen,
      hasFlagInGripper: preset.hasFlagInGripper,
      hasBallInGripper: preset.hasBallInGripper,
      activePose: preset.id,
    });
    if (poseId === "r1" || poseId === "r2" || poseId === "r3" || poseId === "flag") {
      setShowArena(true);
    }
  }, []);

  const handleToggleSim = useCallback(() => {
    setSimPlaying((prev) => {
      const next = !prev;
      if (next) {
        setExplodeFactor(0);
        setShowArena(true);
        setActiveAssemblyStage(null);
        setIsolatedModuleId(null);
      }
      return next;
    });
  }, []);

  // Keyboard shortcuts: Space (Explode/Assemble), H (Hide/Show Dock), Esc (Clear/Close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        setSimPlaying(false);
        setExplodeFactor((v) => (v >= 0.15 ? 0 : 1));
      } else if (e.key === "h" || e.key === "H") {
        setDockCollapsed((v) => !v);
      } else if (e.key === "Escape") {
        setActiveDrawer("none");
        setIsolatedModuleId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#e6ecf3] select-none">
      {/* Full-bleed isolated 3D CAD WebGL Viewport */}
      <div className="absolute inset-0">
        <CadViewport
          explodeFactor={explodeFactor}
          cameraPreset={cameraPreset}
          cameraTrigger={cameraTrigger}
          kinematics={kinematics}
          simPlaying={simPlaying}
          simCommand={simCommand}
          showArena={showArena}
          showR01Box={showR01Box}
          showDimensions={showDimensions}
          showGuideLines={explodeFactor > 0.05}
          xRayMode={xRayMode}
          selectedModuleId={selectedModuleId}
          isolatedModuleId={isolatedModuleId}
          activeAssemblyStage={activeAssemblyStage}
          onSelectModule={(id) => {
            setSelectedModuleId(id);
            if (!id) setIsolatedModuleId(null);
          }}
          onSimStatusChange={setSimStatus}
        />
      </div>

      {/* Minimal Top Bar — Clean unboxed metadata + 3 utility drawer buttons */}
      <header className="fixed top-0 inset-x-0 z-20 pointer-events-none flex items-center justify-between gap-4 px-5 py-3">
        <div className="pointer-events-auto flex flex-col min-w-0 bg-white/92 px-3.5 py-2 rounded-xl border border-slate-300/80 shadow-xs">
          <h1 className="text-sm font-bold tracking-tight text-slate-950 whitespace-nowrap truncate">
            ThingBot CAD 3D — Mẫu C (Hút gầm · Racetrack · Tay thò thụt 3 đoạn)
          </h1>
          <div className="flex items-center gap-2 text-[11px] text-slate-600 mt-0.5 whitespace-nowrap overflow-hidden">
            <span className="font-mono-tabular">
              {r01Report.widthNominalMm}×{r01Report.lengthNominalMm}×
              {r01Report.heightNominalMm} mm
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono-tabular">
              L={simPlaying && simStatus ? simStatus.liveL : kinematics.armLengthMm} mm · S2=
              {(simPlaying && simStatus ? simStatus.liveTilt : kinematics.armTiltDeg) > 0
                ? `+${simPlaying && simStatus ? simStatus.liveTilt : kinematics.armTiltDeg}°`
                : `${simPlaying && simStatus ? simStatus.liveTilt : kinematics.armTiltDeg}°`}
            </span>
            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
              ·
            </span>
            <span
              className={`font-semibold hidden sm:inline ${
                r01Report.r01Pass ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {r01Report.r01Pass
                ? r01Report.isStowedPose
                  ? "Đạt R01 ≤300×300×850"
                  : "Đạt R01 mở rộng ≤500 mm"
                : "Vượt giới hạn R01"}
            </span>
          </div>
        </div>

        {/* Utility Drawer Triggers */}
        <nav
          aria-label="Công cụ kỹ thuật Mẫu C"
          className="pointer-events-auto flex items-center gap-2 shrink-0"
        >
          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === "specs" ? "none" : "specs")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer ${
              activeDrawer === "specs"
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white/95 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Thông số & R01</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === "assembly" ? "none" : "assembly")
            }
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer ${
              activeDrawer === "assembly"
                ? "bg-slate-900 border-slate-900 text-white"
                : "bg-white/95 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Lắp ráp 7 bước</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveDrawer(activeDrawer === "ai" ? "none" : "ai")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer ${
              activeDrawer === "ai"
                ? "bg-blue-700 border-blue-700 text-white"
                : "bg-white/95 border-slate-300/90 text-slate-800 hover:bg-white hover:border-slate-400"
            }`}
          >
            <Sparkles
              className={`w-3.5 h-3.5 ${
                activeDrawer === "ai" ? "text-white" : "text-blue-600"
              }`}
            />
            <span>Kỹ sư AI</span>
          </button>
        </nav>
      </header>

      {/* Compact Top-Left Simulation Phase Strip (only visible while event-driven sim is running) */}
      {simPlaying && simStatus && (
        <div className="fixed top-[72px] left-5 z-20 max-w-md bg-white/95 border border-slate-300 rounded-xl px-3.5 py-2.5 shadow-sm text-xs space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-bold text-slate-900">{simStatus.phaseLabel}</span>
            <span className="font-mono-tabular text-[11px] font-semibold text-blue-700">
              {simStatus.progressPct}%
            </span>
          </div>
          <p className="text-[11px] text-slate-600 leading-snug">
            {simStatus.phaseDetail}
          </p>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 text-[11px]">
            <span className="text-slate-500">
              Đồng hồ trận (§C.5):{" "}
              <span className="font-mono-tabular font-semibold text-slate-900">
                {String(Math.floor(simStatus.matchClockS / 60)).padStart(2, "0")}:
                {String(simStatus.matchClockS % 60).padStart(2, "0")} / 03:00
              </span>
            </span>
            <span className="text-slate-400">mô phỏng theo sự kiện · băng 35 mm/s</span>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 text-[11px]">
            <span className="text-slate-500">Hàng đợi FIFO (TCS3200):</span>
            <div className="flex items-center gap-1">
              {simStatus.fifoQueue.map((c, idx) => (
                <span
                  key={idx}
                  className="inline-block w-3 h-3 rounded-full border border-slate-300"
                  style={{
                    // LỆNH 04 (N-P2-05): "unknown" hiện xám "không rõ", không gộp vào cam.
                    backgroundColor: c === "orange" ? "#f97316" : c === "green" ? "#10b981" : "#94a3b8",
                  }}
                  title={c === "orange" ? "Bóng cam (Chữa cháy)" : c === "green" ? "Bóng xanh (Rãnh núi)" : "Bóng chưa rõ — lái xác minh bằng mắt (tính điểm theo màu thật + vị trí thật)"}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200 text-[11px]">
            <span className="text-slate-500">
              Đã đặt thật:{" "}
              <span className="font-semibold text-slate-900">{simStatus.placedGreen ?? 0} xanh</span>
              {" · "}
              <span className="font-semibold text-slate-900">{simStatus.placedOrange ?? 0} cam</span>
              {simStatus.flagPlanted ? " · Cờ đã cắm" : " · Cờ chưa cắm"}
              {simStatus.jammed ? " · ⚠ KẸT ở cửa S4" : ""}
            </span>
            <span className="font-mono-tabular font-semibold text-slate-900">
              {simStatus.scorePts ?? 0}đ / 95đ
            </span>
          </div>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock */}
      <BottomControlDock
        collapsed={dockCollapsed}
        onToggleCollapse={() => setDockCollapsed((v) => !v)}
        explodeFactor={explodeFactor}
        onChangeExplode={(v) => {
          setExplodeFactor(v);
          if (v > 0.05) setSimPlaying(false);
        }}
        cameraPreset={cameraPreset}
        onSelectCameraPreset={handleSelectCameraPreset}
        activePose={kinematics.activePose}
        onSelectPose={handleSelectPose}
        simPlaying={simPlaying}
        onToggleSim={handleToggleSim}
        onResyncQueue={() => setSimCommand((c) => ({ ...c, resyncQueue: c.resyncQueue + 1 }))}
        onReleaseFlag={() => setSimCommand((c) => ({ ...c, releaseFlag: c.releaseFlag + 1 }))}
        showArena={showArena}
        onToggleArena={() => setShowArena((v) => !v)}
        showR01Box={showR01Box}
        onToggleR01Box={() => setShowR01Box((v) => !v)}
        showDimensions={showDimensions}
        onToggleDimensions={() => setShowDimensions((v) => !v)}
        xRayMode={xRayMode}
        onToggleXRay={() => setXRayMode((v) => !v)}
        selectedModule={selectedModule}
        isolatedModuleId={isolatedModuleId}
        onToggleIsolate={() => {
          if (!selectedModuleId) return;
          setIsolatedModuleId((prev) =>
            prev === selectedModuleId ? null : selectedModuleId
          );
        }}
        onClearSelection={() => {
          setSelectedModuleId(null);
          setIsolatedModuleId(null);
        }}
        onOpenSpecsForSelected={() => setActiveDrawer("specs")}
        activeAssemblyStage={activeAssemblyStage}
        onExitAssemblyStage={() => setActiveAssemblyStage(null)}
      />

      {/* Slide-over Engineering Drawers */}
      <SpecsAndCalibrationDrawer
        open={activeDrawer === "specs"}
        onClose={() => setActiveDrawer("none")}
        kinematics={kinematics}
        onChangeKinematics={(next) => {
          setSimPlaying(false);
          // Liên động cứng L-theo-góc (§4.2, P0-09): thanh trượt tay không được ra lệnh
          // L vượt bảng L_max theo góc (ví dụ L≤440 khi S2≥+11°, L≤366 khi S2≤-35°).
          const clamped = clampSafeArmLength(next.armLengthMm, next.armTiltDeg);
          setKinematics({ ...next, armLengthMm: clamped.clampedL });
        }}
        onSelectPose={handleSelectPose}
        flagHoleDistanceMm={flagHoleDistanceMm}
        onChangeFlagHoleDistance={setFlagHoleDistanceMm}
        r01Report={r01Report}
        selectedModuleId={selectedModuleId}
        isolatedModuleId={isolatedModuleId}
        onSelectModule={(id) => {
          setSelectedModuleId(id);
          setActiveAssemblyStage(null);
        }}
        onIsolateModule={(id) => {
          setIsolatedModuleId(id);
          if (id) setSelectedModuleId(id);
        }}
      />

      <AssemblyGuideDrawer
        open={activeDrawer === "assembly"}
        onClose={() => setActiveDrawer("none")}
        activeStage={activeAssemblyStage}
        onSelectStage={(stage) => {
          setSimPlaying(false);
          setActiveAssemblyStage(stage);
          setIsolatedModuleId(null);
        }}
        explodeFactor={explodeFactor}
        onChangeExplode={(v) => {
          setSimPlaying(false);
          setExplodeFactor(v);
        }}
      />

      <AiEngineerDrawer
        open={activeDrawer === "ai"}
        onClose={() => setActiveDrawer("none")}
        kinematics={kinematics}
        r01Report={r01Report}
        selectedModule={selectedModule}
      />
    </main>
  );
}
