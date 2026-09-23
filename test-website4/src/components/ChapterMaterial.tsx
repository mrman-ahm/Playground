"use client";

import React from "react";

interface ChapterProps {
  opacity: number;
}

export default function ChapterMaterial({ opacity }: ChapterProps) {
  if (opacity <= 0.01) return null;

  return (
    <section
      style={{ opacity }}
      className="absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-opacity duration-300 select-none pointer-events-none"
    >
      <div className="w-full flex flex-col gap-8 md:gap-12">
        {/* Row 1: CNC Aluminium — Extreme Monumental Typography */}
        <div className="flex flex-col md:flex-row justify-between items-baseline border-b border-bone/15 pb-4 md:pb-6 gap-2">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-bone tracking-tight uppercase">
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

        {/* Row 3: Architectural Blueprint Specification Table (Not Hero Cards) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2 font-mono text-xs border-b border-bone/10 pb-6">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/40 uppercase tracking-widest">NET SOLID MASS</span>
            <span className="font-display font-extrabold text-2xl text-bone">2.80 KG</span>
            <span className="text-[10px] text-aluminium">Billet Machined Aluminium</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/40 uppercase tracking-widest">NOMINAL DRAW</span>
            <span className="font-display font-extrabold text-2xl text-bone">24 WATTS</span>
            <span className="text-[10px] text-aluminium">1,850 LM Delivered Flux</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/40 uppercase tracking-widest">COLOR FIDELITY</span>
            <span className="font-display font-extrabold text-2xl text-amber-emitter">98.5 CRI</span>
            <span className="text-[10px] text-aluminium">Dual-Phosphor Linear Core</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/40 uppercase tracking-widest">EMITTER RATING</span>
            <span className="font-display font-extrabold text-2xl text-bone">50,000 HRS</span>
            <span className="text-[10px] text-aluminium">L90 B10 Calibration</span>
          </div>
        </div>
      </div>
    </section>
  );
}
