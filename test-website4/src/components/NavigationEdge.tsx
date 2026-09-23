"use client";

import React from "react";
import { ActiveChamber } from "@/lib/three/CameraSplineRail";
import { MorphControlsState } from "./MorphCanvas";

interface NavigationEdgeProps {
  activeChamber: ActiveChamber;
  controlsState: MorphControlsState;
  onReserveClick: () => void;
}

export default function NavigationEdge({
  activeChamber,
  controlsState,
  onReserveClick,
}: NavigationEdgeProps) {
  const chamberNum = String(activeChamber.index).padStart(2, "0");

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
          <span className="hidden md:inline-block text-[10px] font-mono text-bone/30 tracking-widest ml-4">
            ATELIER MILANO · 45° 28&apos; N 9° 11&apos; E
          </span>
        </div>

        {/* Edition & Quick CTA */}
        <div className="pointer-events-auto flex items-center gap-6 text-xs font-mono tracking-widest">
          <div className="hidden sm:flex items-center gap-2 text-bone/60">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-emitter animate-pulse" />
            <span>500 NUMBERED ALLOCATIONS</span>
          </div>
          <button
            id="reserve-modal-trigger"
            onClick={onReserveClick}
            className="group relative px-4 py-2 border border-bone/30 hover:border-bone text-bone transition-colors duration-300 uppercase tracking-widest text-[11px] bg-canvas/40 backdrop-blur-sm"
            aria-label="Reserve MORPH 01 allocation"
          >
            <span className="relative z-10">RESERVE 01</span>
            <div className="absolute inset-0 bg-bone/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>

      {/* Bottom Edge */}
      <div className="flex items-end justify-between w-full">
        {/* Active Chamber Status */}
        <div className="pointer-events-auto flex items-center gap-4 text-xs font-mono tracking-widest">
          <span className="text-bone/40 font-mono">CHAMBER {chamberNum} / 04</span>
          <span className="w-6 h-[1px] bg-bone/20" />
          <span className="text-bone font-medium tracking-[0.2em]">
            {activeChamber.name}
          </span>
        </div>

        {/* Real-Time Spatial Instrument Readout */}
        <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono tracking-widest text-bone/50">
          <span>
            KELVIN:{" "}
            <strong className="text-bone font-normal">
              {controlsState.temperature}K
            </strong>
          </span>
          <span className="text-bone/20">|</span>
          <span>
            FLUX:{" "}
            <strong className="text-bone font-normal">
              {Math.round(controlsState.intensity * 2400)}LM
            </strong>
          </span>
          <span className="text-bone/20">|</span>
          <span>
            IRIS:{" "}
            <strong className="text-bone font-normal">
              {controlsState.beamAngle}°
            </strong>
          </span>
        </div>

        {/* Spatial Interaction Guide */}
        <div className="flex flex-col items-end text-right font-mono text-[10px] text-bone/40 tracking-widest leading-relaxed">
          <span>DRAG TO ORBIT 360°</span>
          <span>SCROLL TO ADVANCE RAIL</span>
        </div>
      </div>
    </header>
  );
}
