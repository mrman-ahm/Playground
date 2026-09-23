// src/components/Hero.tsx
import React from 'react';
import { ArrowDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Hero: React.FC = () => {
  const { playMechanicalSound } = useStore();

  const handleScrollDown = () => {
    playMechanicalSound('click');
    const el = document.getElementById('the-object');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 max-w-[1880px] mx-auto border-b border-hairline overflow-hidden">
      {/* Structural Calibration Grid Watermarks */}
      <div className="absolute top-28 left-6 sm:left-10 font-mono text-[10px] tracking-widest text-concrete/60 select-none flex space-x-12">
        <span>LOC: 48.8566° N, 2.3522° E</span>
        <span className="hidden md:inline">SYSTEM: CANTILEVER-FW26</span>
        <span className="hidden lg:inline">AXIAL LOAD: ACTIVE</span>
      </div>

      <div className="absolute top-28 right-6 sm:right-10 font-mono text-[10px] tracking-widest text-concrete/60 select-none">
        REF: 001 // PARIS
      </div>

      {/* Center Narrative Composition: Asymmetrical Editorial Tension */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-12 pb-8">
        {/* Left Column: Monolithic Typographic Mass */}
        <div className="lg:col-span-7 flex flex-col justify-end z-10">
          <div className="font-mono text-xs tracking-[0.3em] text-concrete mb-4">
            AUTUMN—WINTER 2026
          </div>
          
          <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl xl:text-9xl tracking-[-0.04em] leading-[0.88] text-bone mb-6">
            LOAD<br />
            <span className="text-concrete hover:text-bone transition-colors duration-500">BEARING</span>
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-concrete-light max-w-xl leading-relaxed mb-8">
            Treating clothing like architecture around the human body. Seams as structural joints; shoulders as cantilevers.
          </p>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-widest text-concrete border-t border-hairline pt-4">
            <div>
              <span className="text-bone">MASS:</span> 840 GSM
            </div>
            <div className="h-3 w-[1px] bg-hairline" />
            <div>
              <span className="text-bone">FRAME:</span> 2.2MM CALFSKIN
            </div>
            <div className="h-3 w-[1px] bg-hairline" />
            <div>
              <span className="text-bone">JOINT:</span> TITANIUM ALLOY
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Campaign Anchor Crop */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[3/4] max-h-[640px] w-full overflow-hidden bg-iron border border-hairline group">
            <img
              src="/images/hero-monolith.jpg"
              alt="LITH FW26 Architectural Silhouette against brutalist concrete"
              className="w-full h-full object-cover grayscale contrast-125 brightness-90 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="eager"
            />
            {/* Architectural Overlay Indices */}
            <div className="absolute inset-0 bg-gradient-to-t from-soot/80 via-transparent to-transparent pointer-events-none" />
            
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-bone/90 bg-soot/80 backdrop-blur-sm px-2.5 py-1 border border-hairline">
              FIG 01.1 // SILHOUETTE CANTILEVER
            </div>

            <div className="absolute bottom-4 right-4 text-right font-mono text-[10px] tracking-wider text-concrete bg-soot/80 backdrop-blur-sm p-3 border border-hairline">
              <div className="text-bone">PRIMARY DATUM</div>
              <div>OVERCOAT SHELL / GRAPHITE</div>
              <div>STRESS FACTOR 1.48</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Horizon of Hero: Navigation Prompt & Coordinates */}
      <div className="flex items-center justify-between pt-6 border-t border-hairline font-mono text-[11px] tracking-widest text-concrete">
        <div className="flex items-center space-x-6">
          <span className="text-bone">01 // PROLOGUE</span>
          <span className="hidden sm:inline">GRAVITATIONAL RESISTANCE</span>
        </div>

        <button
          type="button"
          onClick={handleScrollDown}
          className="flex items-center space-x-3 text-bone hover:text-white transition-colors cursor-pointer group"
          aria-label="Engage interactive 3D centerpiece"
        >
          <span className="tracking-[0.2em] text-[10px]">SCROLL TO ENGAGE</span>
          <div className="p-2 border border-hairline group-hover:border-bone transition-colors">
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </div>
        </button>
      </div>
    </section>
  );
};
