"use client";

import React from "react";

interface ChapterProps {
  isActive: boolean;
}

export default function ChapterArrival({ isActive }: ChapterProps) {
  return (
    <section
      className={`absolute inset-0 w-full h-full flex flex-col justify-end px-6 md:px-16 pb-28 sm:pb-32 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-6 pointer-events-none"
      }`}
    >
      <div className="max-w-6xl w-full flex flex-col gap-4 sm:gap-6">
        {/* Subtle technical datum line */}
        <div className="flex items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono tracking-[0.2em] text-bone/40">
          <span>SPECIMEN // 01</span>
          <span className="w-8 sm:w-12 h-[1px] bg-bone/20" />
          <span>KINETIC MONOLITH</span>
        </div>

        {/* Monumental Headline */}
        <div className="flex flex-col">
          <h1 className="font-display font-extrabold text-[15vw] md:text-[13vw] leading-[0.82] tracking-[-0.04em] text-bone uppercase">
            MORPH
          </h1>
          <p className="font-display font-bold text-[5.8vw] md:text-[3.8vw] tracking-[-0.02em] text-bone/70 uppercase mt-1 sm:mt-2">
            LIGHT, GIVEN FORM.
          </p>
        </div>

        {/* Minimal Editorial Subtext */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pt-6 border-t border-bone/10 gap-6">
          <p className="font-body text-xs md:text-sm text-aluminium max-w-md font-light leading-relaxed">
            A programmable light sculpture carved from 6063 aerospace billet.
            Engineered at the threshold of physical mechanism and architectural
            radiance.
          </p>
          <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-bone/50">
            <span>SCROLL TO EXPLORE SILHOUETTE</span>
            <span className="w-4 h-4 border border-bone/30 rounded-full flex items-center justify-center animate-bounce">
              <span className="w-1 h-1 bg-bone rounded-full" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
