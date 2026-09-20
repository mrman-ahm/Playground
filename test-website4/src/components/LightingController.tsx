"use client";

import React from "react";
import { MorphControlsState } from "./MorphCanvas";

interface LightingControllerProps {
  state: MorphControlsState;
  onChange: (next: Partial<MorphControlsState>) => void;
}

export default function LightingController({
  state,
  onChange,
}: LightingControllerProps) {
  const lumenValue = Math.round(state.intensity * 1850);
  const getKelvinDescriptor = (k: number) => {
    if (k < 3000) return "TUNGSTEN EMBER";
    if (k < 4200) return "WARM HALOGEN";
    if (k < 5400) return "SOLAR NOON";
    return "ARCTIC SKY";
  };

  return (
    <div className="w-full max-w-xl flex flex-col gap-8 font-mono text-xs">
      {/* Intensity Slider */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-baseline text-bone/70 tracking-widest text-[11px]">
          <label htmlFor="intensity-slider" className="uppercase font-mono text-bone">
            01 / LUMINOUS FLUX
          </label>
          <span className="text-bone font-medium">
            {Math.round(state.intensity * 100)}% · {lumenValue} LM
          </span>
        </div>
        <div className="relative flex items-center">
          <input
            id="intensity-slider"
            type="range"
            min="0.1"
            max="1"
            step="0.01"
            value={state.intensity}
            onChange={(e) => onChange({ intensity: parseFloat(e.target.value) })}
            className="w-full h-[2px] bg-bone/20 appearance-none cursor-pointer focus:outline-none accent-bone hover:bg-bone/40 transition-colors"
            aria-label="Luminous Intensity Slider"
          />
        </div>
      </div>

      {/* Temperature Slider */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-baseline text-bone/70 tracking-widest text-[11px]">
          <label htmlFor="temp-slider" className="uppercase font-mono text-bone">
            02 / CORRELATED COLOR TEMP
          </label>
          <span className="text-bone font-medium">
            {state.temperature}K · {getKelvinDescriptor(state.temperature)}
          </span>
        </div>
        <div className="relative flex items-center">
          <input
            id="temp-slider"
            type="range"
            min="2700"
            max="6500"
            step="50"
            value={state.temperature}
            onChange={(e) => onChange({ temperature: parseInt(e.target.value, 10) })}
            className="w-full h-[2px] bg-gradient-to-r from-[#F4B266] via-[#FAF6EE] to-[#B0C4DE] appearance-none cursor-pointer focus:outline-none accent-bone"
            aria-label="Color Temperature Slider"
          />
        </div>
        <div className="flex justify-between text-[10px] text-bone/40 tracking-wider">
          <span>2700K (WARM)</span>
          <span>4500K (NEUTRAL)</span>
          <span>6500K (DAYLIGHT)</span>
        </div>
      </div>

      {/* Environment Transformation */}
      <div className="flex flex-col gap-3 pt-2">
        <span className="text-[11px] text-bone/70 tracking-widest uppercase">
          03 / ARCHITECTURAL CAVITY
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] tracking-widest uppercase">
          {(["studio", "concrete", "cedar", "gallery"] as const).map((env) => {
            const active = state.environment === env;
            return (
              <button
                key={env}
                onClick={() => onChange({ environment: env })}
                className={`py-2 px-3 border transition-all duration-300 text-left ${
                  active
                    ? "border-bone text-bone bg-bone/10 font-bold"
                    : "border-bone/15 text-bone/40 hover:border-bone/40 hover:text-bone/80"
                }`}
                aria-pressed={active}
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
