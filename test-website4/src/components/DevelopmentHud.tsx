"use client";

import React, { useState, useEffect } from "react";

interface ScorecardData {
  project: string;
  version: string;
  target_score: number;
  minimum_category_threshold: number;
  total_score: number;
  current_scores: Record<string, number>;
  status: string;
}

export default function DevelopmentHud() {
  const [isOpen, setIsOpen] = useState(false);
  const [scorecard, setScorecard] = useState<ScorecardData | null>(null);

  useEffect(() => {
    // Fetch current scorecard
    fetch("/api/scorecard")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setScorecard(data);
      })
      .catch(() => {});

    // Listen for Ctrl+Shift+R shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === "R" || e.key === "r")) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="hidden md:block fixed bottom-3 right-3 z-50 opacity-20 hover:opacity-100 transition-opacity bg-void/80 border border-bone/20 text-bone/60 px-2 py-1 font-mono text-[9px] tracking-widest uppercase cursor-pointer"
        title="Toggle Design Reward HUD (Ctrl+Shift+R)"
      >
        HUD [Ctrl+Shift+R]
      </button>
    );
  }

  const scores = scorecard?.current_scores || {
    art_direction_originality: 92,
    composition_hierarchy: 90,
    typography: 91,
    three_d_product_presentation: 89,
    motion_interaction: 88,
    materials_lighting: 90,
    brand_consistency: 94,
    performance: 88,
    accessibility: 87,
  };

  const total = scorecard?.total_score || 90.2;

  return (
    <div className="fixed top-6 right-6 z-50 bg-[#080808]/95 border border-bone/25 text-bone p-6 font-mono text-xs max-w-sm w-full shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-bone/15 pb-3">
        <div className="flex flex-col">
          <span className="text-[10px] text-amber-emitter tracking-widest font-bold">
            DESIGN REWARD LOOP
          </span>
          <span className="font-display font-bold text-sm tracking-wide text-bone">
            MORPH 01 — ACTOR / CRITIC
          </span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-bone/50 hover:text-bone text-[11px]"
        >
          [ESC]
        </button>
      </div>

      {/* Overall Score */}
      <div className="flex justify-between items-baseline py-4 border-b border-bone/15">
        <span className="text-bone/60 tracking-wider">OVERALL SCORE</span>
        <div className="flex items-baseline gap-2">
          <span className="font-display font-extrabold text-2xl text-bone">
            {total.toFixed(1)}
          </span>
          <span className="text-amber-emitter text-xs">/ 100</span>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="flex flex-col gap-2 py-3 border-b border-bone/15 text-[11px]">
        {Object.entries(scores).map(([key, val]) => (
          <div key={key} className="flex justify-between items-center">
            <span className="text-bone/60 uppercase">
              {key.replace(/_/g, " ")}
            </span>
            <span className="text-bone font-bold">{val}</span>
          </div>
        ))}
      </div>

      {/* Current Objective */}
      <div className="flex flex-col gap-1 py-3 border-b border-bone/15 text-[11px]">
        <span className="text-bone/40 text-[10px] uppercase tracking-wider">
          ACTIVE OBJECTIVE
        </span>
        <span className="text-bone">
          Photorealistic PBR materials, kinetic blade articulation & responsive
          orchestration.
        </span>
      </div>

      {/* Locked Wins */}
      <div className="flex flex-col gap-1 pt-3 text-[11px]">
        <span className="text-bone/40 text-[10px] uppercase tracking-wider">
          LOCKED DESIGN WINS
        </span>
        <ul className="text-bone/80 flex flex-col gap-1">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-amber-emitter rounded-full" />
            Asymmetric Monumental Typography
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-amber-emitter rounded-full" />
            Zero-Container Material Section
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-amber-emitter rounded-full" />
            Persistent 3D Spline World
          </li>
        </ul>
      </div>
    </div>
  );
}
