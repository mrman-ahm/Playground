// src/components/EditorialManifesto.tsx
import React from 'react';

export const EditorialManifesto: React.FC = () => {
  return (
    <section
      id="manifesto"
      className="relative bg-[#f8f7f4] text-[#09090b] py-40 border-b border-hairline-light overflow-hidden"
    >
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Top Architectural Registry Line */}
        <div className="flex justify-between items-baseline border-b border-[#09090b]/15 pb-4 mb-24 font-mono text-[11px] tracking-[0.25em] text-[#55565e]">
          <span>06 // ARCHITECTURAL MANIFESTO</span>
          <span className="hidden md:inline">FOUNDATIONAL PRINCIPLE</span>
          <span>PARIS, FW26</span>
        </div>

        {/* Master Asymmetrical Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Stark Minimal Typographic Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="font-mono text-xs tracking-[0.3em] text-[#7a7a85] mb-8 uppercase">
              // AXIOM 01
            </div>

            <h2 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl xl:text-8xl tracking-tight leading-[0.92] text-[#09090b] mb-12">
              STRUCTURE<br />
              DOES NOT<br />
              DECORATE<br />
              THE BODY.<br />
              <span className="font-serif italic font-normal text-3xl sm:text-5xl md:text-6xl text-[#3e4048]">
                It negotiates with it.
              </span>
            </h2>

            <div className="max-w-xl border-l-2 border-[#09090b] pl-6 space-y-4 font-sans text-sm sm:text-base text-[#404048] leading-relaxed">
              <p>
                We reject garments conceived as decorative wraps or transient styling gestures. Every seam is cut along structural load vectors to resist gravitational shear.
              </p>
              <p className="font-mono text-xs text-[#6e707a]">
                THE HUMAN SKELETON IS THE PRIMARY LOAD-BEARING PIER. CLOTHING IS ITS CANTILEVERED CANOPY.
              </p>
            </div>
          </div>

          {/* Right Column: High-Tension Isolated Photographic Monolith in Gallery Space */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden bg-[#e8e6df] shadow-2xl border border-[#09090b]/10 group">
              <img
                src="/images/manifesto-stair.jpg"
                alt="Architectural fashion silhouette on brutalist staircase"
                className="w-full h-full object-cover grayscale contrast-130 brightness-95 group-hover:scale-[1.02] transition-transform duration-1000 ease-out"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 font-mono text-[9px] tracking-widest text-[#09090b] bg-[#f8f7f4]/90 px-2.5 py-1 border border-[#09090b]/10">
                PROPORTION 1:1.618
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[9px] tracking-widest text-[#09090b] bg-[#f8f7f4]/90 px-2.5 py-1 border border-[#09090b]/10">
                CANTILEVER ANGLE: 14.5°
              </div>
            </div>
          </div>
        </div>

        {/* Footer Coordinate Grid */}
        <div className="mt-28 pt-6 border-t border-[#09090b]/15 flex flex-col sm:flex-row justify-between items-baseline font-mono text-[10px] tracking-widest text-[#60606a]">
          <div>TENSION: 420 KPA // COMPRESSION: STABLE</div>
          <div>LITH ARCHITECTURAL ATELIER // ALL RIGHTS RESERVED</div>
        </div>
      </div>
    </section>
  );
};
