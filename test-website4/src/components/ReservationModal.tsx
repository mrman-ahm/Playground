"use client";

import React, { useState, useEffect } from "react";
import { X, Check } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({
  isOpen,
  onClose,
}: ReservationModalProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-canvas/85 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full max-w-xl border border-bone/20 bg-[#0c0d10] p-8 md:p-12 text-bone shadow-2xl">
        {/* Close Button */}
        <button
          id="modal-close-trigger"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-bone/50 hover:text-bone transition-colors"
          aria-label="Close allocation modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b border-bone/15 pb-6 mb-8">
          <div className="font-mono text-[11px] text-amber-emitter tracking-[0.25em] uppercase mb-2">
            ● PRODUCTION RUN 2027 // NUMBERED EDITION
          </div>
          <h3 className="font-display font-bold text-3xl tracking-tight uppercase">
            MORPH 01 ALLOCATION
          </h3>
          <p className="font-mono text-xs text-bone/50 mt-1 tracking-wider">
            SERIAL M01-0185 OF 500 ATELIER UNITS
          </p>
        </div>

        {submitted ? (
          <div className="py-12 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-amber-emitter/40 flex items-center justify-center text-amber-emitter mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-2xl uppercase tracking-tight">
              ALLOCATION CONFIRMED
            </h4>
            <p className="font-mono text-xs text-bone/60 mt-3 max-w-sm leading-relaxed">
              Certificate of reservation and delivery schedule have been dispatched
              to <span className="text-bone">{email}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-8 px-6 py-2 border border-bone/30 hover:border-bone text-xs font-mono uppercase tracking-widest transition-colors"
            >
              RETURN TO EXHIBITION
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-bone/10 text-xs font-mono">
              <div>
                <span className="text-bone/40 block text-[10px]">UNIT PRICE</span>
                <span className="text-xl font-bold text-bone">€1,480</span>
              </div>
              <div>
                <span className="text-bone/40 block text-[10px]">EDITION SPEC</span>
                <span className="text-bone block font-medium">BILLET 6063-T6 / FLIGHT CASE</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-[10px] tracking-widest text-bone/60 uppercase">
                COLLECTOR / STUDIO NAME
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Pawson Studio"
                className="bg-canvas/60 border border-bone/20 focus:border-bone px-4 py-3 text-sm font-mono text-bone placeholder:text-bone/25 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-mono text-[10px] tracking-widest text-bone/60 uppercase">
                EMAIL ADDRESS FOR ALLOCATION REGISTRATION
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="collector@atelier.design"
                className="bg-canvas/60 border border-bone/20 focus:border-bone px-4 py-3 text-sm font-mono text-bone placeholder:text-bone/25 focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full py-4 bg-bone text-canvas hover:bg-white font-mono text-xs font-bold tracking-[0.2em] uppercase transition-colors"
            >
              CONFIRM NUMBERED ALLOCATION
            </button>

            <p className="font-mono text-[10px] text-bone/35 text-center tracking-wider">
              ALLOCATION RETAINED FOR 72 HOURS PENDING ATELIER INVOICING
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
