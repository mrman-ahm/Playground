// src/components/Header.tsx
import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const { cartCount, setIsCartOpen, playMechanicalSound } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '01 / OBJECT', href: '#the-object' },
    { label: '02 / CAMPAIGN', href: '#campaign' },
    { label: '03 / COLLECTION', href: '#collection' },
    { label: '04 / MATERIALS', href: '#materials' },
    { label: '05 / MANIFESTO', href: '#manifesto' },
    { label: '06 / FRAME JACKET', href: '#hero-product' },
    { label: '07 / ARCHIVE', href: '#archive' },
  ];

  const handleNavClick = (href: string) => {
    playMechanicalSound('click');
    setIsMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-hairline py-3.5'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-[1880px] mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Brand Monolith */}
          <div className="flex items-baseline space-x-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                playMechanicalSound('click');
              }}
              className="font-display font-bold text-xl sm:text-2xl tracking-[0.25em] text-bone hover:text-white transition-colors"
            >
              LITH
            </a>
            <span className="hidden lg:inline-block font-mono text-[11px] tracking-widest text-concrete border-l border-hairline pl-5 py-0.5">
              PARIS / FW26 LOAD BEARING
            </span>
          </div>

          {/* Desktop Architectural Nav */}
          <nav className="hidden xl:flex items-center space-x-7 font-mono text-[11px] tracking-[0.18em]">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-concrete hover:text-bone transition-colors relative py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-bone transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Controls: Bag Trigger & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => {
                playMechanicalSound('click');
                setIsCartOpen(true);
              }}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="flex items-center space-x-2.5 px-4 py-2 bg-[#141417] hover:bg-[#202024] border border-hairline hover:border-bone/40 text-bone text-[11px] font-mono tracking-widest transition-all cursor-pointer"
            >
              <span className="w-1.5 h-1.5 bg-bone animate-pulse" />
              <span>BAG</span>
              <span className="text-concrete-light">[{cartCount}]</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => {
                playMechanicalSound('click');
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="xl:hidden p-2 text-bone border border-hairline hover:border-bone/50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#09090b]/98 backdrop-blur-xl xl:hidden flex flex-col justify-between pt-28 pb-10 px-8">
          <div className="flex flex-col space-y-6">
            <div className="text-[11px] font-mono text-concrete tracking-widest border-b border-hairline pb-3">
              NAVIGATION INDEX
            </div>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="font-display text-xl tracking-widest text-bone hover:text-white flex items-center justify-between border-b border-hairline/50 pb-3"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-concrete">→</span>
              </a>
            ))}
          </div>

          <div className="border-t border-hairline pt-6 flex flex-col space-y-2 font-mono text-xs text-concrete">
            <div className="flex justify-between">
              <span>EDITION:</span>
              <span className="text-bone">AUTUMN-WINTER 2026</span>
            </div>
            <div className="flex justify-between">
              <span>LOCATION:</span>
              <span className="text-bone">ATELIER LITH / PARIS</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
