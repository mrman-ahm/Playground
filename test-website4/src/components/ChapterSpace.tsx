"use client";

import React from "react";
import { MorphControlsState } from "./MorphCanvas";

interface ChapterSpaceProps {
  isActive: boolean;
  currentEnv: MorphControlsState["environment"];
  onSelectEnv: (env: MorphControlsState["environment"]) => void;
}

const ENV_DESCRIPTIONS: Record<
  MorphControlsState["environment"],
  { title: string; subtitle: string; spec: string }
> = {
  studio: {
    title: "DARK OBSIDIAN VOID",
    subtitle: "Complete absorption of ambient scatter. The sculpture exists purely as a solitary self-contained star.",
    spec: "REFLECTANCE: 4% · ABSORPTION: 96%",
  },
  concrete: {
    title: "BRUTALIST CONCRETE MONOLITH",
    subtitle: "Board-formed architectural surfaces catch raking shadows, revealing grain, aggregate, and formwork seams.",
    spec: "TEXTURE: BOARD-FORMED · TONE: NEUTRAL RAW",
  },
  cedar: {
    title: "WARM CEDAR PAVILION",
    subtitle: "Linear wooden slats drink the 2700K tungsten glow, filling residential interiors with organic warmth.",
    spec: "MATERIAL: JAPANESE HINOKI · RESONANCE: WARM AMBER",
  },
  gallery: {
    title: "GALLERY APERTURE",
    subtitle: "A museum platform where light functions as an autonomous sculptural medium in dialogue with space.",
    spec: "FINISH: MATTE GYPSUM · REFLECTION: DIFFUSE",
  },
};

export default function ChapterSpace({
  isActive,
  currentEnv,
  onSelectEnv,
}: ChapterSpaceProps) {
  const current = ENV_DESCRIPTIONS[currentEnv];

  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <div className="max-w-3xl flex flex-col gap-5">
        <div className="text-xs font-mono tracking-[0.25em] text-bone/40">
          04 // ARCHITECTURAL RESONANCE
        </div>

        <h2 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl text-bone tracking-tight uppercase leading-[0.9]">
          LIGHT TRANSFORMS
          <br />
          SURROUNDING SPACE.
        </h2>

        <p className="font-body text-sm md:text-base text-aluminium font-light max-w-xl leading-relaxed">
          MORPH 01 is not an ambient lamp. It is a spatial instrument that modulates the
          emotional temperature and geometric boundaries of architectural rooms.
        </p>

        {/* Environment Toggles */}
        <div className="flex flex-wrap gap-3 pt-4">
          {(["studio", "concrete", "cedar", "gallery"] as const).map((env) => {
            const active = currentEnv === env;
            return (
              <button
                key={env}
                onClick={() => onSelectEnv(env)}
                className={`py-2 px-4 font-mono text-xs tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                  active
                    ? "border-bone text-bone bg-bone/15 font-bold shadow-[0_0_20px_rgba(233,229,220,0.1)]"
                    : "border-bone/20 text-bone/50 hover:border-bone/50 hover:text-bone"
                }`}
                aria-pressed={active}
              >
                {env}
              </button>
            );
          })}
        </div>

        {/* Active Environment Specification Readout */}
        <div className="border-t border-bone/15 pt-4 flex flex-col gap-1 font-mono text-xs">
          <span className="text-amber-emitter tracking-widest text-[11px]">
            ACTIVE CAVITY: {current.title}
          </span>
          <p className="font-body text-xs text-aluminium font-light leading-relaxed">
            {current.subtitle}
          </p>
          <span className="text-[10px] text-bone/40 tracking-widest mt-1">
            {current.spec}
          </span>
        </div>
      </div>
    </section>
  );
}
