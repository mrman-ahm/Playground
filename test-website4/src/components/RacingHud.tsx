'use client';

import React from 'react';

export interface HudData {
  speedKmh: number;
  rpm: number;
  gear: number;
  isDrifting: boolean;
  driftScore: number;
  brakeHeat: number;
  cameraMode: 'chase' | 'cockpit' | 'bumper';
  isMuted: boolean;
}

interface RacingHudProps {
  data: HudData;
  onToggleCamera: () => void;
  onToggleMute: () => void;
  onResetCar: () => void;
  loadingProgress: number | null; // 0-100 or null when fully ready
}

export const RacingHud: React.FC<RacingHudProps> = ({
  data,
  onToggleCamera,
  onToggleMute,
  onResetCar,
  loadingProgress,
}) => {
  // If loading asset
  if (loadingProgress !== null) {
    return (
      <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md text-white select-none">
        <div className="w-80 max-w-full px-6 text-center space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-mono font-bold">
            PORSCHE MOTORSPORT VIRTUAL SIMULATOR
          </div>
          <h1 className="text-2xl font-black italic tracking-wider text-white">
            992 GT3 R • MIDNIGHT WET CIRCUIT
          </h1>
          <div className="relative w-full h-2 bg-neutral-800 rounded-full overflow-hidden border border-neutral-700">
            <div
              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-150 rounded-full"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-mono text-neutral-400">
            <span>CALIBRATING SHADERS & MODELS</span>
            <span>{loadingProgress}%</span>
          </div>
          <p className="text-[11px] text-neutral-500 pt-2 font-mono">
            Optimized for 60 FPS • Volumetric Cones • PBR Reflections
          </p>
        </div>
      </div>
    );
  }

  // Shift LEDs: 15 LEDs total (5 green, 5 yellow, 5 red)
  const rpm = Math.max(0, Math.min(9200, data.rpm));
  const rpmRatio = Math.max(0, (rpm - 2000) / (9000 - 2000));
  const activeLeds = Math.floor(rpmRatio * 15);
  const isRedline = rpm >= 8800;

  // Gear label
  const gearLabel = data.gear === -1 ? 'R' : data.gear === 0 ? 'N' : `${data.gear}`;

  // Brake temperature in approximate Celsius (20°C to 850°C)
  const brakeTempC = Math.round(20 + data.brakeHeat * 830);

  return (
    <div className="pointer-events-none absolute inset-0 z-40 flex flex-col justify-between p-4 sm:p-6 select-none font-sans text-white">
      {/* TOP BAR: Shift Lights & Controls */}
      <div className="flex flex-col items-center w-full space-y-2">
        {/* GT3 Sequential Shift LED Bar */}
        <div
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-neutral-800/80 shadow-2xl transition-all ${
            isRedline ? 'ring-2 ring-cyan-400 animate-pulse' : ''
          }`}
        >
          {Array.from({ length: 15 }).map((_, i) => {
            const active = i < activeLeds;
            let color = 'bg-neutral-800/80';
            if (active) {
              if (i < 5) color = 'bg-emerald-400 shadow-[0_0_8px_#34d399]';
              else if (i < 10) color = 'bg-amber-400 shadow-[0_0_8px_#fbbf24]';
              else color = 'bg-rose-500 shadow-[0_0_10px_#f43f5e]';
              if (isRedline) color = 'bg-cyan-300 shadow-[0_0_12px_#67e8f9]';
            }
            return (
              <div
                key={i}
                className={`w-3 sm:w-4 h-2.5 rounded-sm transition-all duration-75 ${color}`}
              />
            );
          })}
        </div>

        {/* Action Controls & Camera / Mute Badges */}
        <div className="pointer-events-auto flex items-center space-x-3 text-xs font-mono">
          <button
            onClick={onToggleCamera}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/80 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/60 transition shadow-lg active:scale-95"
            title="Switch Camera (Key: C)"
          >
            <span className="text-neutral-400">[C]</span>
            <span className="uppercase font-semibold tracking-wider text-[11px]">
              CAM: {data.cameraMode}
            </span>
          </button>

          <button
            onClick={onToggleMute}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition shadow-lg active:scale-95 ${
              data.isMuted
                ? 'bg-rose-950/50 border-rose-700 text-rose-300'
                : 'bg-neutral-900/80 border-neutral-700/60 text-neutral-200 hover:bg-neutral-800'
            }`}
            title="Toggle Sound (Key: M)"
          >
            <span className="text-neutral-400">[M]</span>
            <span className="uppercase font-semibold tracking-wider text-[11px]">
              {data.isMuted ? 'AUDIO: OFF' : 'AUDIO: ON'}
            </span>
          </button>

          <button
            onClick={onResetCar}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-900/80 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/60 transition shadow-lg active:scale-95"
            title="Reset to Grid (Key: R)"
          >
            <span className="text-neutral-400">[R]</span>
            <span className="uppercase font-semibold tracking-wider text-[11px]">RESET</span>
          </button>
        </div>
      </div>

      {/* CENTER POPUP: Drift Score Combo */}
      <div className="flex flex-col items-center justify-center pointer-events-none transition-all duration-200">
        {data.isDrifting && (
          <div className="animate-bounce flex flex-col items-center bg-black/70 backdrop-blur-md px-6 py-2 rounded-2xl border border-amber-500/60 shadow-[0_0_30px_rgba(245,158,11,0.35)]">
            <div className="text-[10px] uppercase font-mono tracking-[0.3em] text-amber-400 font-bold">
              DRIFT ANGLE LOCKED
            </div>
            <div className="text-3xl sm:text-4xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400">
              +{data.driftScore} <span className="text-xl">PTS</span>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM TELEMETRY DASHBOARD */}
      <div className="flex justify-between items-end w-full">
        {/* LEFT: Controls Guide & Thermal Brake Gauges */}
        <div className="space-y-3 bg-black/60 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-neutral-800/80 shadow-2xl max-w-[240px]">
          {/* Brake Rotor Temperature */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-neutral-400">
              <span>CARBON ROTORS</span>
              <span className={data.brakeHeat > 0.65 ? 'text-orange-400 font-bold' : 'text-neutral-300'}>
                {brakeTempC}°C
              </span>
            </div>
            <div className="relative w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className={`absolute top-0 left-0 bottom-0 rounded-full transition-all duration-100 ${
                  data.brakeHeat > 0.65
                    ? 'bg-gradient-to-r from-orange-500 to-rose-500 shadow-[0_0_8px_#f97316]'
                    : 'bg-emerald-400'
                }`}
                style={{ width: `${Math.min(100, data.brakeHeat * 100)}%` }}
              />
            </div>
          </div>

          {/* Quick Keys */}
          <div className="hidden sm:grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] font-mono text-neutral-400 border-t border-neutral-800 pt-2">
            <div><span className="text-white font-bold">W / ↑</span> Throttle</div>
            <div><span className="text-white font-bold">S / ↓</span> Brake/Rev</div>
            <div><span className="text-white font-bold">A / D</span> Steer</div>
            <div><span className="text-amber-400 font-bold">SPACE</span> Drift</div>
          </div>
        </div>

        {/* RIGHT: Digital Speedometer & Tachometer */}
        <div className="flex items-center space-x-4 bg-black/60 backdrop-blur-md p-3.5 sm:p-5 rounded-2xl border border-neutral-800/80 shadow-2xl">
          {/* Gear Box */}
          <div className="flex flex-col items-center justify-center w-14 h-16 sm:w-16 sm:h-20 bg-neutral-900/90 rounded-xl border border-neutral-700/80">
            <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono">GEAR</span>
            <span
              className={`text-3xl sm:text-4xl font-black italic tracking-tight ${
                data.gear === -1
                  ? 'text-amber-400'
                  : isRedline
                  ? 'text-cyan-400'
                  : 'text-white'
              }`}
            >
              {gearLabel}
            </span>
          </div>

          {/* Speed & RPM Counter */}
          <div className="flex flex-col text-right">
            <div className="flex items-baseline justify-end space-x-1">
              <span className="text-4xl sm:text-5xl font-black italic tracking-tighter text-white font-mono">
                {Math.round(data.speedKmh)}
              </span>
              <span className="text-xs uppercase font-bold text-neutral-400 font-mono tracking-wider">
                KM/H
              </span>
            </div>

            <div className="text-xs font-mono text-neutral-400 flex items-center justify-end space-x-1.5">
              <span>RPM:</span>
              <span className={`font-bold ${isRedline ? 'text-rose-400' : 'text-neutral-200'}`}>
                {rpm.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
