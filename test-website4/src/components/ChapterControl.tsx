"use client";

import React from "react";
import LightingController from "./LightingController";
import { MorphControlsState } from "./MorphCanvas";

interface ChapterControlProps {
  opacity: number;
  state: MorphControlsState;
  onChange: (next: Partial<MorphControlsState>) => void;
}

export default function ChapterControl({
  opacity,
  state,
  onChange,
}: ChapterControlProps) {
  if (opacity <= 0.01) return null;

  return (
    <section
      style={{ opacity }}
      className="absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-opacity duration-300 select-none pointer-events-none"
    >
      <div className="max-w-3xl flex flex-col gap-6 pointer-events-auto">
        {/* Main Heading — No Eyebrow */}
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-bone tracking-tight uppercase leading-[0.9]">
          MINIMAL CONTROL.
          <br />
          DIRECT REACTION.
        </h2>

        <p className="font-body text-xs md:text-sm text-aluminium font-light max-w-lg leading-relaxed">
          Manipulate the physical light simulation in real time. Adjust the
          optoelectronic emitter temperature, luminous flux, and aperture spread
          to observe the kinetic blade articulation and specular reflections.
        </p>

        {/* Tactical Control Console */}
        <div className="pt-2 border-t border-bone/15">
          <LightingController state={state} onChange={onChange} />
        </div>
      </div>
    </section>
  );
}
