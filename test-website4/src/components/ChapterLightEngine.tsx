"use client";

import React from "react";

interface ChapterProps {
  isActive: boolean;
}

export default function ChapterLightEngine({ isActive }: ChapterProps) {
  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-between px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      {/* Chapter Index Header */}
      <div className="flex items-center justify-between border-b border-bone/10 pb-4">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-bone/50">
          <span>02 // EXPLODED STATE</span>
          <span className="w-8 h-[1px] bg-bone/20" />
          <span className="text-bone">LIGHT ENGINE ARCHITECTURE</span>
        </div>
        <div className="hidden sm:block font-mono text-[11px] text-bone/40 tracking-widest">
          CAD SPEC: M01-REV-C · DUAL-PHOSPHOR
        </div>
      </div>

      {/* Main Spatially Distributed Exploded Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-auto py-6">
        {/* Layer 01 */}
        <div className="flex flex-col gap-2 font-mono border-t border-bone/20 pt-4">
          <span className="text-xs text-bone/40 tracking-widest">01 — DIFFUSION LAYER</span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-bone tracking-tight uppercase">
            BOROSILICATE SLEEVE
          </h3>
          <p className="font-body text-xs text-aluminium leading-relaxed mt-1 font-light">
            Smoked optical cylinder (3.2mm wall). Retracts vertically along ceramic
            guides to expose the internal kinetic mechanism.
          </p>
          <div className="text-[10px] text-bone/50 tracking-widest mt-2">
            REFRACTION: 1.52 · TRANSMISSION: 92%
          </div>
        </div>

        {/* Layer 02 */}
        <div className="flex flex-col gap-2 font-mono border-t border-amber-emitter/40 pt-4 md:-translate-y-4">
          <span className="text-xs text-amber-emitter tracking-widest">02 — OPTICAL CORE</span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-bone tracking-tight uppercase">
            18 KINETIC BLADES
          </h3>
          <p className="font-body text-xs text-aluminium leading-relaxed mt-1 font-light">
            Precision-articulated louvers on independent pivots. Continuously sculpt
            beam geometry from direct optical collimation to 180° diffuse wash.
          </p>
          <div className="text-[10px] text-amber-emitter/90 tracking-widest mt-2">
            DUAL-PHOSPHOR NICHIA · CRI 98.5
          </div>
        </div>

        {/* Layer 03 */}
        <div className="flex flex-col gap-2 font-mono border-t border-bone/20 pt-4">
          <span className="text-xs text-bone/40 tracking-widest">03 — THERMAL BODY</span>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-bone tracking-tight uppercase">
            CONVECTIVE SPINE
          </h3>
          <p className="font-body text-xs text-aluminium leading-relaxed mt-1 font-light">
            Extruded 8-fin aluminium cooling spine. Draws cold air through base louvers
            and expels warm exhaust silently through the crown.
          </p>
          <div className="text-[10px] text-bone/50 tracking-widest mt-2">
            SURFACE AREA: 0.42 M² · DELTA &lt; 8°C
          </div>
        </div>
      </div>

      {/* Engineering Footer Quote */}
      <div className="pt-4 border-t border-bone/10 flex flex-col sm:flex-row justify-between items-start sm:items-end text-xs font-mono text-bone/40">
        <span className="tracking-widest">CNC TOLERANCE: ±0.015 MM ON ALL MATED SURFACES</span>
        <span className="tracking-widest mt-1 sm:mt-0">74 PRECISION COMPONENTS</span>
      </div>
    </section>
  );
}
