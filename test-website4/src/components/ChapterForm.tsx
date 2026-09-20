"use client";

import React from "react";

interface ChapterProps {
  isActive: boolean;
}

export default function ChapterForm({ isActive }: ChapterProps) {
  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-center px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <div className="w-full flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Left Monumental Statement */}
        <div className="max-w-2xl flex flex-col">
          <div className="text-xs font-mono tracking-[0.25em] text-bone/40 mb-3">
            01 — FORM // MASS & PROPORTION
          </div>
          <h2 className="font-display font-extrabold text-[10vw] md:text-[7vw] leading-[0.85] tracking-tight text-bone uppercase">
            AN OBJECT
            <br />
            AFTER DARK.
          </h2>
          <p className="font-display font-medium text-sm md:text-xl text-aluminium tracking-wide mt-6 max-w-md leading-relaxed">
            LIGHT IS NOT DECORATION.
            <br />
            IT IS AN ARCHITECTURAL SUBSTANCE THAT DEFINES BOUNDARY AND VOID.
          </p>
        </div>

        {/* Right Architectural Datum Column */}
        <div className="flex flex-col gap-6 max-w-xs md:pt-8 font-mono text-xs tracking-widest text-bone/60 border-l border-bone/15 pl-6">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/30 uppercase">GEOMETRY</span>
            <span className="text-bone">CYLINDRICAL MONOLITH</span>
            <span className="text-[11px] text-aluminium">Ø 164 MM × H 480 MM</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/30 uppercase">MASS BALANCE</span>
            <span className="text-bone">74% LOW-CENTER GRAVITY</span>
            <span className="text-[11px] text-aluminium">ZERO TIP-OVER MOMENT</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-bone/30 uppercase">ACOUSTICS</span>
            <span className="text-bone">0.0 DB PASSIVE CHIMNEY</span>
            <span className="text-[11px] text-aluminium">100% FANLESS & SILENT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
