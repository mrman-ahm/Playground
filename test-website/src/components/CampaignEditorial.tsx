// src/components/CampaignEditorial.tsx
import React from 'react';

export const CampaignEditorial: React.FC = () => {
  return (
    <section id="campaign" className="relative bg-soot text-bone py-32 border-b border-hairline overflow-hidden">
      {/* Editorial Marker Banner */}
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10 mb-20 flex justify-between items-baseline border-b border-hairline pb-4 font-mono text-[11px] tracking-[0.25em] text-concrete">
        <span>03 // CAMPAIGN NARRATIVE</span>
        <span className="hidden sm:inline">PARIS / AUTUMN-WINTER 2026</span>
        <span>LOAD BEARING</span>
      </div>

      {/* COMPOSITION MOMENT A: The Off-Center Columnar Monolith (65% Viewport Dominance) */}
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10 mb-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Metadata Column */}
          <div className="lg:col-span-2 flex flex-col justify-between h-full pt-4">
            <div className="font-mono text-[10px] tracking-widest text-concrete space-y-4">
              <div>
                <span className="text-bone block">LOCATION:</span>
                ESPACE NIEMEYER, PARIS
              </div>
              <div>
                <span className="text-bone block">SILHOUETTE:</span>
                COLUMN 01 / CANTILEVER TRENCH
              </div>
              <div>
                <span className="text-bone block">GRAVITATIONAL AXIS:</span>
                VERTICAL 90° COMPRESSION
              </div>
            </div>

            <div className="hidden lg:block rotate-180 writing-vertical font-mono text-[9px] tracking-[0.4em] text-concrete/40 select-none pt-24">
              LITH — SYSTEM LOAD BEARING — FW26
            </div>
          </div>

          {/* Primary High-Crop Image */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-iron border border-hairline group">
              <img
                src="/images/campaign-monolith.jpg"
                alt="Architectural silhouette with cantilever shoulders"
                className="w-full h-full object-cover grayscale contrast-125 brightness-95 group-hover:scale-[1.015] transition-transform duration-1000 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-soot/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Monolithic Typography intersecting the image boundary */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-bone leading-none">
                  MASS HAS<br />INERTIA
                </div>
                <div className="font-mono text-[10px] text-concrete border border-hairline px-2 py-1 bg-soot/80">
                  FIG. 03-A
                </div>
              </div>
            </div>
          </div>

          {/* Distant Editorial Caption in Asymmetric Emptiness */}
          <div className="lg:col-span-3 flex flex-col justify-end pt-12 lg:pt-36">
            <div className="border-l border-hairline pl-6 space-y-4">
              <p className="font-serif italic text-2xl text-bone leading-snug">
                “The coat does not envelop. It establishes a perimeter.”
              </p>
              <p className="font-sans text-xs text-concrete leading-relaxed">
                Fabricated from dense bonded double-faced wool, this silhouette introduces zero back vents, maintaining a severe architectural column that resists lateral deformation in high-velocity draft.
              </p>
              <div className="font-mono text-[10px] text-concrete-light pt-2">
                PLATE NO. 26-088 // ED. 15
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPOSITION MOMENT B: Paired Contrast (Extreme Macro Seam + Monumental Architecture) */}
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10 mb-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Macro Construction Shot: Left 5 cols */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] overflow-hidden bg-iron border border-hairline">
              <img
                src="/images/macro-seam.jpg"
                alt="Macro saddle stitch and continuous bonded leather seam"
                className="w-full h-full object-cover grayscale contrast-130 brightness-90 hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-bone bg-soot/80 px-2 py-1 border border-hairline">
                DETAIL: DUAL SEAM MARGIN
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-[10px] text-concrete">
                STITCH PITCH: 4.2 PER INCH
              </div>
            </div>
            <div className="mt-4 font-mono text-[11px] text-concrete flex justify-between">
              <span>JOINT 04 // REINFORCED CLAVICLE</span>
              <span>TORQUE: ZERO</span>
            </div>
          </div>

          {/* Negative Space Spine: 2 cols */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center">
            <div className="h-32 w-[1px] bg-hairline mb-4" />
            <div className="font-mono text-[10px] tracking-[0.3em] text-concrete writing-vertical rotate-180">
              STRUCTURAL DISCIPLINE
            </div>
            <div className="h-32 w-[1px] bg-hairline mt-4" />
          </div>

          {/* Full Monumental Silhouette: Right 5 cols */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] overflow-hidden bg-iron border border-hairline">
              <img
                src="/images/runway-monolith.jpg"
                alt="Monumental high-contrast runway look"
                className="w-full h-full object-cover grayscale contrast-125 brightness-95 hover:scale-[1.015] transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-bone bg-soot/80 px-3 py-1.5 border border-hairline">
                LOOK 05 // ASYMMETRIC TENSION
              </div>
            </div>
            <div className="mt-4 font-serif italic text-lg text-concrete-light">
              Anatomy negotiated through rigid perimeter lines.
            </div>
          </div>
        </div>
      </div>

      {/* COMPOSITION MOMENT C: Full-Screen Panoramic Photographic Horizon */}
      <div className="w-full relative h-[60vh] min-h-[480px] overflow-hidden border-y border-hairline bg-iron">
        <img
          src="/images/runway-horizon.jpg"
          alt="Atmospheric architectural runway horizon"
          className="w-full h-full object-cover grayscale contrast-130 brightness-75 object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-soot/90 via-transparent to-soot/90" />
        
        <div className="absolute inset-0 max-w-[1880px] mx-auto px-6 sm:px-10 flex flex-col justify-between py-12 pointer-events-none">
          <div className="font-mono text-[11px] tracking-[0.3em] text-concrete">
            HORIZON 06 // BRUTALIST RUNWAY SEQUENCE
          </div>
          
          <div className="max-w-2xl">
            <h3 className="font-display font-bold text-3xl sm:text-5xl text-bone tracking-tight mb-4">
              CANTILEVER SHOULDERS
            </h3>
            <p className="font-serif italic text-xl text-concrete-light">
              The shoulder box is not an embellishment. It is a structural cantilever bearing 100% of the coat's downward load.
            </p>
          </div>

          <div className="flex justify-between font-mono text-[10px] text-concrete border-t border-hairline/40 pt-3">
            <span>RUNWAY CHOREOGRAPHY: STATIC DISPLACEMENT</span>
            <span>SPEED: 0.8 M/S</span>
          </div>
        </div>
      </div>
    </section>
  );
};
