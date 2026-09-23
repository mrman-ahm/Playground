// src/components/RunwayArchive.tsx
import React, { useState } from 'react';
import { RUNWAY_LOOKS } from '../data/mockData';
import type { RunwayLook } from '../types';
import { useStore } from '../context/StoreContext';
import { Film, X, Clock } from 'lucide-react';

export const RunwayArchive: React.FC = () => {
  const [inspectedLook, setInspectedLook] = useState<RunwayLook | null>(null);
  const { playMechanicalSound } = useStore();

  const handleInspectLook = (look: RunwayLook) => {
    playMechanicalSound('shutter');
    setInspectedLook(look);
  };

  return (
    <section id="archive" className="relative bg-soot text-bone py-32 border-b border-hairline">
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-hairline pb-8 mb-12 gap-4">
          <div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-concrete mb-1">
              RUNWAY DOCUMENTATION // 08
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-bone">
              FW26 ARCHIVE / CONTACT SHEET
            </h2>
            <p className="font-serif italic text-concrete-light text-base sm:text-lg mt-2">
              Sequential lookbook contact strip captured on 70mm monochrome emulsion.
            </p>
          </div>

          <div className="flex items-center space-x-2 font-mono text-[11px] text-concrete">
            <Film size={14} className="text-bone" />
            <span>FORMAT: 70MM REEL // 8 LOOKS DOCUMENTED</span>
          </div>
        </div>

        {/* Contact Sheet Reel Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {RUNWAY_LOOKS.map((look) => (
            <div
              key={look.lookNumber}
              onClick={() => handleInspectLook(look)}
              className="group relative bg-[#121215] border border-hairline p-4 cursor-pointer hover:border-bone/60 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Contact Sheet Sprocket Header */}
              <div className="flex justify-between items-center font-mono text-[10px] text-concrete border-b border-hairline pb-2 mb-3">
                <span className="text-bone font-bold">LOOK {look.lookNumber}</span>
                <span className="flex items-center space-x-1">
                  <Clock size={10} />
                  <span>{look.timeCode}</span>
                </span>
              </div>

              {/* Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-iron border border-hairline mb-3">
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover grayscale contrast-130 brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-soot/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="font-mono text-[9px] text-bone tracking-widest bg-soot/90 px-2 py-1 border border-hairline">
                    INSPECT FRAME ↗
                  </span>
                </div>
              </div>

              {/* Contact Sheet Specs */}
              <div>
                <h4 className="font-display font-bold text-xs tracking-wider text-bone mb-1 truncate">
                  {look.title}
                </h4>
                <p className="font-mono text-[10px] text-concrete truncate mb-2">
                  {look.pieces}
                </p>
                <div className="font-mono text-[9px] text-concrete/70 border-t border-hairline/50 pt-2 flex justify-between">
                  <span>{look.silhouette}</span>
                  <span className="text-bone">EXP.{look.lookNumber}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-12 flex justify-between items-center font-mono text-[11px] text-concrete border-t border-hairline pt-6">
          <span>PARIS FASHION WEEK — AUTUMN/WINTER 2026</span>
          <span>PRESENTED AT PALAIS D'IÉNA / ROTONDE</span>
        </div>
      </div>

      {/* Look Inspection Modal */}
      {inspectedLook && (
        <div
          className="fixed inset-0 z-50 bg-soot/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setInspectedLook(null)}
        >
          <div
            className="relative bg-soot-deep border border-hairline max-w-4xl w-full p-6 sm:p-10 text-bone flex flex-col md:flex-row gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInspectedLook(null)}
              className="absolute top-4 right-4 p-2 text-concrete hover:text-bone border border-hairline hover:border-bone transition-colors"
              aria-label="Close look preview"
            >
              <X size={16} />
            </button>

            {/* Large Image Frame */}
            <div className="relative aspect-[3/4] md:w-1/2 overflow-hidden bg-iron border border-hairline">
              <img
                src={inspectedLook.image}
                alt={inspectedLook.title}
                className="w-full h-full object-cover grayscale contrast-130 brightness-95"
              />
              <div className="absolute top-3 left-3 font-mono text-[10px] text-bone bg-soot/80 px-2 py-1 border border-hairline">
                FRAME NO. {inspectedLook.lookNumber}
              </div>
            </div>

            {/* Look Documentation Details */}
            <div className="md:w-1/2 flex flex-col justify-between">
              <div>
                <div className="font-mono text-xs text-concrete tracking-widest mb-1">
                  RUNWAY ARCHIVE // TIMECODE {inspectedLook.timeCode}
                </div>
                <h3 className="font-display font-bold text-2xl text-bone mb-4">
                  {inspectedLook.title}
                </h3>
                
                <div className="space-y-4 font-mono text-xs text-concrete border-t border-hairline pt-4 mb-6">
                  <div>
                    <span className="text-bone block mb-1">ENSEMBLE COMPOSITION:</span>
                    <p className="font-sans text-xs text-concrete-light">{inspectedLook.pieces}</p>
                  </div>
                  <div>
                    <span className="text-bone block mb-1">SILHOUETTE BEHAVIOR:</span>
                    <p className="font-sans text-xs text-concrete-light">{inspectedLook.silhouette}</p>
                  </div>
                  <div>
                    <span className="text-bone block mb-1">ATELIER TAILORING CODE:</span>
                    <p className="font-sans text-xs text-concrete-light">CANTILEVER-AXIS-LOOK-{inspectedLook.lookNumber}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => setInspectedLook(null)}
                  className="w-full py-3 bg-bone text-soot font-mono text-xs tracking-widest font-medium hover:bg-white transition-colors"
                >
                  CLOSE FRAME INSPECTION
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
