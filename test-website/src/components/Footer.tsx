// src/components/Footer.tsx
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowUp, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const { playMechanicalSound } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    playMechanicalSound('snap');
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  const scrollToTop = () => {
    playMechanicalSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-soot-deep text-bone pt-32 pb-16 border-t border-hairline overflow-hidden">
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Architectural Resolution: Monumental Scale */}
        <div className="mb-24">
          <div className="flex justify-between items-baseline border-b border-hairline pb-4 mb-8 font-mono text-[11px] tracking-[0.25em] text-concrete">
            <span>09 // EPILOGUE</span>
            <span>AUTUMN—WINTER 2026</span>
            <span>PARIS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <h2 className="font-display font-bold text-6xl sm:text-8xl md:text-9xl tracking-[-0.04em] text-bone leading-none">
                LITH
              </h2>
              <div className="font-mono text-sm sm:text-base tracking-[0.3em] text-concrete mt-4">
                FW26 — LOAD BEARING
              </div>
            </div>

            {/* Newsletter Register */}
            <div className="lg:col-span-4">
              <div className="font-mono text-xs tracking-widest text-concrete mb-3">
                COMMUNICATIONS REGISTER
              </div>
              <p className="font-serif italic text-xs text-concrete-light mb-4">
                Receive private notices of bespoke editions and salon appointments.
              </p>
              
              <form onSubmit={handleSubscribe} className="flex border border-hairline">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="CLIENT EMAIL ADDRESS"
                  className="bg-[#121215] text-bone px-4 py-3 text-xs font-mono tracking-wider focus:outline-none w-full"
                  required
                />
                <button
                  type="submit"
                  className="bg-bone text-soot px-6 py-3 font-mono text-xs tracking-widest font-medium hover:bg-white transition-colors shrink-0"
                >
                  {subscribed ? <Check size={14} /> : 'REGISTER'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Clean Conventional Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-16 border-y border-hairline font-mono text-xs">
          {/* Col 1: Collection */}
          <div className="space-y-3">
            <div className="text-bone font-medium tracking-widest pb-1 border-b border-hairline/40">
              COLLECTION
            </div>
            <ul className="space-y-2 text-concrete">
              <li><a href="#collection" className="hover:text-bone transition-colors">01 / Outer Structures</a></li>
              <li><a href="#collection" className="hover:text-bone transition-colors">02 / Second Skin</a></li>
              <li><a href="#collection" className="hover:text-bone transition-colors">03 / Footing</a></li>
              <li><a href="#collection" className="hover:text-bone transition-colors">04 / Volumetric Objects</a></li>
              <li><a href="#hero-product" className="hover:text-bone transition-colors">Frame Jacket 01</a></li>
            </ul>
          </div>

          {/* Col 2: Architecture & Materials */}
          <div className="space-y-3">
            <div className="text-bone font-medium tracking-widest pb-1 border-b border-hairline/40">
              RESEARCH
            </div>
            <ul className="space-y-2 text-concrete">
              <li><a href="#the-object" className="hover:text-bone transition-colors">The Object 01 (3D)</a></li>
              <li><a href="#materials" className="hover:text-bone transition-colors">Material Metallurgy</a></li>
              <li><a href="#manifesto" className="hover:text-bone transition-colors">Axiom Manifesto</a></li>
              <li><a href="#archive" className="hover:text-bone transition-colors">70mm Contact Reel</a></li>
              <li><a href="#" className="hover:text-bone transition-colors">Tensile Engineering</a></li>
            </ul>
          </div>

          {/* Col 3: Atelier & Salons */}
          <div className="space-y-3">
            <div className="text-bone font-medium tracking-widest pb-1 border-b border-hairline/40">
              ATELIERS
            </div>
            <ul className="space-y-2 text-concrete">
              <li>Paris — 14 Rue de Turenne</li>
              <li>Tokyo — Aoyama 5-Chome</li>
              <li>New York — 88 Franklin St</li>
              <li>Seoul — Hannam-dong, Yongsan</li>
              <li>Milan — Via della Spiga (2027)</li>
            </ul>
          </div>

          {/* Col 4: Client Services */}
          <div className="space-y-3">
            <div className="text-bone font-medium tracking-widest pb-1 border-b border-hairline/40">
              CLIENT SERVICES
            </div>
            <ul className="space-y-2 text-concrete">
              <li>Private Salon Bookings</li>
              <li>Bespoke Armature Fitting</li>
              <li>Annual Joint Servicing</li>
              <li>White-Glove Courier</li>
              <li>Certificate Inquiries</li>
            </ul>
          </div>

          {/* Col 5: Return to Top */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col justify-between items-start lg:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-concrete hover:text-bone border border-hairline hover:border-bone px-4 py-2.5 transition-colors cursor-pointer"
            >
              <span>RETURN TO TOP</span>
              <ArrowUp size={14} />
            </button>
            <div className="text-[10px] text-concrete/60 mt-8 lg:mt-0 text-left lg:text-right">
              ATELIER LITH DEPT. COMMERCE<br />
              REGISTERED S.A.S. PARIS
            </div>
          </div>
        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center font-mono text-[10px] text-concrete/70 tracking-widest gap-4">
          <div>© 2026 LITH PARIS — ALL RIGHTS RESERVED</div>
          <div className="flex space-x-6">
            <span>TERMS OF ACQUISITION</span>
            <span>PRIVACY DISCLOSURE</span>
            <span>SECURITY DATUM</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
