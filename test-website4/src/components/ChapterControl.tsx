"use client";

import React from "react";
import LightingController from "./LightingController";
import { MorphControlsState } from "./MorphCanvas";

interface ChapterControlProps {
  isActive: boolean;
  state: MorphControlsState;
  onChange: (next: Partial<MorphControlsState>) => void;
}

export default function ChapterControl({
  isActive,
  state,
  onChange,
}: ChapterControlProps) {
  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <div className="max-w-3xl flex flex-col gap-6">
        <div className="text-xs font-mono tracking-[0.25em] text-bone/40">
          05 // THE TACTILE CALIBRATION
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-bone tracking-tight uppercase leading-[0.9]">
          MINIMAL CONTROL.
          <br />
          DIRECT REACTION.
        </h2>

        <p className="font-body text-xs md:text-sm text-aluminium font-light max-w-lg leading-relaxed">
          Manipulate the physical light simulation in real time. Adjust the
          optoelectronic emitter temperature and luminous flux to observe the
          kinetic blade articulation and specular reflections.
        </p>

        {/* Minimal Control UI */}
        <div className="pt-4 border-t border-bone/15 pointer-events-auto">
          <LightingController state={state} onChange={onChange} />
        </div>
      </div>
    </section>
  );
}
