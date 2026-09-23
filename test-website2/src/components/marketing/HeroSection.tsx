import React from 'react';
import { useOperations } from '../../context/OperationalContext';
import { InteractiveHeroDemo } from './InteractiveHeroDemo';
import { ArrowRight, ShieldCheck, Terminal, Compass } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentMode, setActiveTab } = useOperations();

  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Copy Area */}
      <div className="text-center max-w-3xl mx-auto">
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141d2e] border border-[#22314a] text-slate-300 text-xs font-mono mb-6 max-w-full overflow-hidden">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0" />
          <span className="truncate">Spatial Operations Platform</span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-400 hidden sm:inline">European Freight Corridor Active</span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
          See your entire operation.{' '}
          <span className="text-slate-400 block sm:inline">Change what happens next.</span>
        </h1>

        {/* Supporting Copy (Concrete, no filler buzzwords) */}
        <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto px-2">
          VECTOR unifies real-time fleet telemetry, shipment routing, hub capacity, and incident mitigation into a single operational view.
        </p>

        {/* Action Buttons */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => {
              setActiveTab('overview');
              setCurrentMode('app');
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-sm shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Enter live workspace</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setActiveTab('network');
              setCurrentMode('app');
            }}
            className="w-full sm:w-auto px-5 py-3 rounded-lg bg-[#121826] hover:bg-[#182133] text-slate-200 font-medium text-sm border border-[#222e46] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-blue-400" />
            <span>Open network map</span>
          </button>
        </div>

        {/* Operational Trust Signals */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            SOC 2 Type II
          </span>
          <span className="text-slate-700">•</span>
          <span>Sub-second GPS telemetry</span>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <span className="hidden sm:inline">Deterministic replay</span>
        </div>
      </div>

      {/* Embedded Real Interactive Product Demo (Section 11) */}
      <InteractiveHeroDemo />
    </section>
  );
};
