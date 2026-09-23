"use client";

import React, { useState } from "react";
import { MorphControlsState } from "./MorphCanvas";

interface LightingControllerProps {
  state: MorphControlsState;
  onChange: (next: Partial<MorphControlsState>) => void;
}

const KELVIN_PRESETS = [
  { temp: 2700, label: "2700K", desc: "TUNGSTEN EMBER" },
  { temp: 3200, label: "3200K", desc: "STUDIO HALOGEN" },
  { temp: 4500, label: "4500K", desc: "SOLAR NOON" },
  { temp: 6500, label: "6500K", desc: "ARCTIC SKY" },
];

export default function LightingController({
  state,
  onChange,
}: LightingControllerProps) {
  const [activeTab, setActiveTab] = useState<"flux" | "temp" | "aperture">("temp");
  const deliveredLumens = Math.round(state.intensity * 1850);

  return (
    <div className="w-full max-w-2xl flex flex-col gap-6 font-mono select-none">
      {/* Upper Tactical Instrument Readout */}
      <div className="flex flex-wrap items-baseline justify-between border-b border-bone/20 pb-3 gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-[11px] text-bone/40 tracking-widest uppercase">
            CALIBRATION CONSOLE
          </span>
          <span className="text-xs text-amber-emitter tracking-widest font-bold">
            {state.temperature}K · {deliveredLumens} LM · {state.beamAngle}°
          </span>
        </div>
        <div className="flex gap-1 text-[10px] tracking-widest">
          {(["temp", "flux", "aperture"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 uppercase transition-colors border cursor-pointer ${
                activeTab === tab
                  ? "border-bone text-bone bg-bone/15 font-bold"
                  : "border-transparent text-bone/40 hover:text-bone"
              }`}
            >
              {tab === "temp" ? "TEMP" : tab === "flux" ? "FLUX" : "APERTURE"}
            </button>
          ))}
        </div>
      </div>

      {/* Main Mode Channel */}
      {activeTab === "temp" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-baseline text-xs">
            <span className="text-bone/60 tracking-widest">
              CORRELATED COLOR TEMPERATURE
            </span>
            <span className="text-bone font-bold text-sm tracking-wider">
              {state.temperature} KELVIN
            </span>
          </div>

          {/* Precision Spectrum Track */}
          <div className="relative py-2">
            <input
              type="range"
              min="2700"
              max="6500"
              step="50"
              value={state.temperature}
              onChange={(e) =>
                onChange({ temperature: parseInt(e.target.value, 10) })
              }
              className="w-full h-1 bg-gradient-to-r from-[#F4B266] via-[#FAF6EE] to-[#B0C4DE] rounded-none appearance-none cursor-pointer accent-bone focus:outline-none"
              aria-label="Color Temperature"
            />
          </div>

          {/* Quick Presets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {KELVIN_PRESETS.map((p) => {
              const active = Math.abs(state.temperature - p.temp) < 100;
              return (
                <button
                  key={p.temp}
                  onClick={() => onChange({ temperature: p.temp })}
                  className={`flex flex-col p-2.5 border transition-all text-left cursor-pointer ${
                    active
                      ? "border-bone bg-bone/10 text-bone shadow-[0_0_15px_rgba(233,229,220,0.1)]"
                      : "border-bone/15 text-bone/50 hover:border-bone/40 hover:text-bone"
                  }`}
                >
                  <span className="text-xs font-bold text-bone">{p.label}</span>
                  <span className="text-[9px] text-bone/40 tracking-wider mt-0.5">
                    {p.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "flux" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-baseline text-xs">
            <span className="text-bone/60 tracking-widest">
              LUMINOUS FLUX EMISSION
            </span>
            <span className="text-bone font-bold text-sm tracking-wider">
              {Math.round(state.intensity * 100)}% · {deliveredLumens} LM
            </span>
          </div>

          <div className="relative py-2">
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.01"
              value={state.intensity}
              onChange={(e) =>
                onChange({ intensity: parseFloat(e.target.value) })
              }
              className="w-full h-1 bg-bone/20 appearance-none cursor-pointer accent-bone focus:outline-none"
              aria-label="Luminous Intensity"
            />
          </div>

          <div className="flex justify-between text-[10px] text-bone/40 tracking-wider">
            <span>STANDBY (185 LM)</span>
            <span>HALF RATED (925 LM)</span>
            <span>MAX FLUX (1,850 LM)</span>
          </div>
        </div>
      )}

      {activeTab === "aperture" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-baseline text-xs">
            <span className="text-bone/60 tracking-widest">
              BLADE LOUVER APERTURE
            </span>
            <span className="text-bone font-bold text-sm tracking-wider">
              {state.beamAngle}° CONE SPREAD
            </span>
          </div>

          <div className="relative py-2">
            <input
              type="range"
              min="15"
              max="180"
              step="1"
              value={state.beamAngle}
              onChange={(e) =>
                onChange({ beamAngle: parseInt(e.target.value, 10) })
              }
              className="w-full h-1 bg-bone/20 appearance-none cursor-pointer accent-bone focus:outline-none"
              aria-label="Blade Louver Aperture"
            />
          </div>

          <div className="flex justify-between text-[10px] text-bone/40 tracking-wider">
            <span>15° (COLLIMATED BEAM)</span>
            <span>90° (ARCHITECTURAL WASH)</span>
            <span>180° (OMNIDIRECTIONAL)</span>
          </div>
        </div>
      )}

      {/* Architectural Cavity Environment Selector */}
      <div className="flex flex-col gap-2 pt-2 border-t border-bone/10">
        <span className="text-[10px] text-bone/50 tracking-widest uppercase">
          ARCHITECTURAL CAVITY
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] tracking-widest uppercase">
          {(["studio", "concrete", "cedar", "gallery"] as const).map((env) => {
            const active = state.environment === env;
            return (
              <button
                key={env}
                onClick={() => onChange({ environment: env })}
                className={`py-2 px-3 border transition-all text-left cursor-pointer ${
                  active
                    ? "border-bone text-bone bg-bone/10 font-bold"
                    : "border-bone/15 text-bone/40 hover:border-bone/40 hover:text-bone"
                }`}
              >
                {env}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
