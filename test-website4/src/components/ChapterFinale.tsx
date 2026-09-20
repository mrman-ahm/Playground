"use client";

import React, { useState } from "react";

interface ChapterProps {
  isActive: boolean;
}

export default function ChapterFinale({ isActive }: ChapterProps) {
  const [reserved, setReserved] = useState(false);
  const [collectorEmail, setCollectorEmail] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [serialNumber] = useState("M01-0185");

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (collectorEmail) {
      setReserved(true);
    }
  };

  return (
    <section
      id="reserve-section"
      className={`absolute inset-0 w-full h-full flex flex-col justify-between px-6 md:px-16 pt-24 pb-20 transition-all duration-700 select-none ${
        isActive
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      {/* Top Anchor */}
      <div className="flex items-center justify-between border-b border-bone/10 pb-4">
        <div className="font-mono text-xs tracking-[0.25em] text-bone/40">
          06 // FINAL SPECIMEN ALLOCATION
        </div>
        <div className="font-mono text-xs text-amber-emitter tracking-widest">
          STATUS: RESERVE OPEN FOR 2027 PRODUCTION
        </div>
      </div>

      {/* Center Monumental Block */}
      <div className="max-w-3xl flex flex-col my-auto py-6">
        <span className="font-mono text-xs tracking-[0.3em] text-bone/50 mb-2">
          EDITION 01
        </span>
        <h2 className="font-display font-extrabold text-[12vw] md:text-[9vw] leading-[0.84] tracking-[-0.04em] text-bone uppercase">
          MORPH 01
        </h2>
        <p className="font-display font-bold text-2xl md:text-4xl text-bone/60 tracking-tight uppercase mt-2">
          LIGHT, GIVEN FORM.
        </p>

        {/* Pricing & Reservation Direct Unit */}
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-6 mt-8 pt-6 border-t border-bone/15">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-4xl md:text-5xl text-bone">
              €1,480
            </span>
            <span className="font-mono text-[10px] text-bone/40 tracking-widest mt-1">
              INCL. VAT & CUSTOM FLIGHT CASE
            </span>
          </div>

          <div className="flex flex-col gap-2 pointer-events-auto">
            <button
              id="reserve-modal-trigger"
              onClick={() => setModalOpen(true)}
              className="px-8 py-3.5 bg-bone text-canvas hover:bg-filament transition-all duration-300 font-mono text-xs tracking-[0.25em] uppercase font-bold text-center border border-bone shadow-[0_0_30px_rgba(233,229,220,0.15)] hover:shadow-[0_0_40px_rgba(250,246,238,0.3)] cursor-pointer"
            >
              RESERVE 01
            </button>
            <span className="font-mono text-[10px] text-bone/40 tracking-wider">
              ALLOCATION STRICTLY LIMITED TO 500 PIECES
            </span>
          </div>
        </div>
      </div>

      {/* Reservation Dialog Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6 pointer-events-auto"
        >
          <div className="bg-void border border-bone/20 p-8 max-w-md w-full flex flex-col gap-6 relative shadow-2xl">
            <button
              id="modal-close-trigger"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-bone/50 hover:text-bone font-mono text-xs tracking-widest cursor-pointer"
              aria-label="Close modal"
            >
              [CLOSE]
            </button>

            {!reserved ? (
              <form onSubmit={handleReserve} className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-amber-emitter tracking-widest uppercase">
                    RESERVE ALLOCATION
                  </span>
                  <h3 className="font-display font-bold text-2xl text-bone uppercase">
                    ACQUIRE MORPH 01
                  </h3>
                  <p className="font-body text-xs text-aluminium mt-1 leading-relaxed">
                    Enter your atelier or client correspondence email to secure
                    the next available production sequence.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="collector-email"
                    className="font-mono text-[10px] text-bone/50 tracking-widest uppercase"
                  >
                    COLLECTOR EMAIL
                  </label>
                  <input
                    id="collector-email"
                    type="email"
                    required
                    placeholder="architect@studio.design"
                    value={collectorEmail}
                    onChange={(e) => setCollectorEmail(e.target.value)}
                    className="w-full bg-canvas border border-bone/20 px-4 py-3 text-bone font-mono text-xs focus:outline-none focus:border-bone transition-colors"
                  />
                </div>

                <div className="flex justify-between items-center text-xs font-mono text-bone/60 border-t border-bone/10 pt-4">
                  <span>PRICE: €1,480</span>
                  <span>DEPOSIT: €0 (CONFIRM ONLY)</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-bone text-canvas font-mono text-xs tracking-[0.2em] font-bold uppercase hover:bg-filament transition-colors cursor-pointer"
                >
                  CONFIRM ALLOCATION
                </button>
              </form>
            ) : (
              <div className="flex flex-col gap-4 text-center py-4">
                <span className="font-mono text-xs text-amber-emitter tracking-widest">
                  ALLOCATION CONFIRMED
                </span>
                <h3 className="font-display font-extrabold text-3xl text-bone">
                  {serialNumber}
                </h3>
                <p className="font-body text-xs text-aluminium leading-relaxed">
                  Your allocation has been locked. Confirmation dispatched to{" "}
                  <span className="text-bone font-mono">{collectorEmail}</span>.
                </p>
                <button
                  onClick={() => setModalOpen(false)}
                  className="mt-4 px-6 py-2 border border-bone/30 text-bone font-mono text-xs hover:border-bone transition-colors cursor-pointer"
                >
                  RETURN TO EXHIBITION
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Restrained Architectural Footer */}
      <div className="border-t border-bone/10 pt-4 flex flex-col sm:flex-row justify-between items-baseline gap-4 font-mono text-[11px] text-bone/40 tracking-widest">
        <div>
          <span>MORPH ATELIERS © 2027</span>
          <span className="mx-2">·</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
        <div className="flex gap-6">
          <span>MILANO</span>
          <span>BERLIN</span>
          <span>TOKYO</span>
        </div>
      </div>
    </section>
  );
}
