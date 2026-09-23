"use client";

import React from "react";

interface ChapterProps {
  opacity: number;
}

export default function ChapterArrival({ opacity }: ChapterProps) {
  if (opacity <= 0.01) return null;

  return (
    <section
      style={{ opacity }}
      className="absolute inset-0 w-full h-full flex flex-col justify-end px-6 md:px-16 pb-28 sm:pb-32 transition-opacity duration-300 select-none pointer-events-none"
    >
      <div className="max-w-6xl w-full flex flex-col gap-6">
        {/* Monumental Headline — No Eyebrow */}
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
            A programmable kinetic light sculpture carved from 6063 aerospace billet.
            Engineered at the threshold of physical mechanism and architectural
            radiance.
          </p>
          <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-bone/50">
            <span>SCROLL TO STUDY SILHOUETTE</span>
            <span className="w-4 h-4 border border-bone/30 rounded-full flex items-center justify-center animate-bounce">
              <span className="w-1 h-1 bg-bone rounded-full" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
