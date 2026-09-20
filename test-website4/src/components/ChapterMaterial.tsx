"use client";

import React from "react";

interface ChapterProps {
  isActive: boolean;
}

export default function ChapterMaterial({ isActive }: ChapterProps) {
  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      {/* Chapter Marker */}
      <div className="text-xs font-mono tracking-[0.25em] text-bone/40 mb-6">
        03 // MATERIAL PURITY & TACTILE SURFACE
      </div>

      {/* Main Material Typographic Statements — No Cards */}
      <div className="w-full flex flex-col gap-8 md:gap-12">
        {/* Row 1: CNC Aluminium */}
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-bone/15 pb-4 md:pb-6 gap-2">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-2xl sm:text-4xl md:text-6xl lg:text-7xl text-bone tracking-tight uppercase">
              CNC ALUMINIUM
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-aluminium tracking-widest mt-1">
              ALLOY 6063-T6 · 5-AXIS BEAD BLASTED · 12µM MATTE HARD ANODIZE
            </span>
          </div>
          <div className="font-mono text-[10px] sm:text-xs text-bone/50 tracking-widest text-left md:text-right">
            MICRO-SURFACE: Ra 0.8 µm
          </div>
        </div>

        {/* Row 2: Borosilicate Glass */}
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-bone/15 pb-4 md:pb-6 gap-2">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-[6.5vw] sm:text-4xl md:text-6xl lg:text-7xl text-bone tracking-tight uppercase">
              BOROSILICATE GLASS
            </span>
            <span className="font-mono text-[10px] sm:text-xs text-aluminium tracking-widest mt-1">
              3.2 MM SMOKED SLEEVE · THERMAL SHOCK RESISTANT TO 300°C
            </span>
          </div>
          <div className="font-mono text-[10px] sm:text-xs text-bone/50 tracking-widest text-left md:text-right">
            OPTICAL PURITY: 99.4%
          </div>
        </div>

        {/* Row 3: Physical Metric Weights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
          <div className="flex flex-col">
            <span className="font-display font-black text-4xl sm:text-6xl text-bone">
              2.8<span className="text-xl text-aluminium font-mono ml-1">KG</span>
            </span>
            <span className="font-mono text-[10px] text-bone/40 tracking-widest mt-1">
              SOLID BILLET MASS
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display font-black text-4xl sm:text-6xl text-bone">
              24<span className="text-xl text-aluminium font-mono ml-1">W</span>
            </span>
            <span className="font-mono text-[10px] text-bone/40 tracking-widest mt-1">
              PEAK ELECTRICAL DRAW
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display font-black text-4xl sm:text-6xl text-bone">
              98.5<span className="text-xl text-amber-emitter font-mono ml-1">CRI</span>
            </span>
            <span className="font-mono text-[10px] text-bone/40 tracking-widest mt-1">
              FULL-SPECTRUM INDEX
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-display font-black text-4xl sm:text-6xl text-bone">
              50<span className="text-xl text-aluminium font-mono ml-1">K HR</span>
            </span>
            <span className="font-mono text-[10px] text-bone/40 tracking-widest mt-1">
              L90 EMITTER LIFESPAN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
