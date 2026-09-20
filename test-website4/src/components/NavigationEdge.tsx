"use client";

import React from "react";

interface NavigationEdgeProps {
  currentChapterIndex: number;
  onReserveClick: () => void;
}

const CHAPTER_NAMES = [
  "ARRIVAL",
  "FORM",
  "LIGHT ENGINE",
  "MATERIAL",
  "SPACE",
  "CONTROL",
  "FINALE",
];

export default function NavigationEdge({
  currentChapterIndex,
  onReserveClick,
}: NavigationEdgeProps) {
  const chapterNumber = String(currentChapterIndex + 1).padStart(2, "0");
  const chapterName = CHAPTER_NAMES[currentChapterIndex] || "ARRIVAL";

  return (
    <header className="fixed inset-0 pointer-events-none z-30 select-none p-6 md:p-10 flex flex-col justify-between">
      {/* Top Edge */}
      <div className="flex items-center justify-between w-full">
        {/* Brand Anchor */}
        <div className="pointer-events-auto flex items-baseline gap-3">
          <span className="font-display font-bold tracking-[0.25em] text-sm md:text-base text-bone">
            MORPH
          </span>
          <span className="text-bone/40 font-mono text-xs tracking-widest">
            / 01
          </span>
        </div>

        {/* Edition & Quick CTA */}
        <div className="pointer-events-auto flex items-center gap-6 text-xs font-mono tracking-widest">
          <div className="hidden sm:flex items-center gap-2 text-bone/60">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-emitter animate-pulse" />
            <span>500 NUMBERED ALLOCATIONS</span>
          </div>
          <button
            onClick={onReserveClick}
            className="group relative px-3 py-1.5 border border-bone/20 hover:border-bone text-bone transition-colors duration-300 uppercase tracking-widest text-[11px]"
            aria-label="Jump to Reserve section"
          >
            <span className="relative z-10">RESERVE 01</span>
            <div className="absolute inset-0 bg-bone/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      {/* Bottom Edge */}
      <div className="flex items-end justify-between w-full">
        {/* Active Chapter Status */}
        <div className="pointer-events-auto flex items-center gap-4 text-xs font-mono tracking-widest">
          <span className="text-bone/40 font-mono">{chapterNumber} / 07</span>
          <span className="w-8 h-[1px] bg-bone/20" />
          <span className="text-bone font-medium tracking-[0.2em]">
            {chapterName}
          </span>
        </div>

        {/* Geographical Coordinate & Studio Stamp */}
        <div className="hidden md:flex flex-col items-end text-right font-mono text-[11px] text-bone/40 tracking-widest leading-relaxed">
          <span>ATELIER MILANO</span>
          <span>45° 28&apos; N · 9° 11&apos; E</span>
        </div>
      </div>
    </header>
  );
}
