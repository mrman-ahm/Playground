import React, { useState } from 'react';
import { useOperations } from '../../context/OperationalContext';
import { Layers, ArrowRight, Menu, X, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onNavigateSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const { setCurrentMode, setActiveTab } = useOperations();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLaunchApp = (tab?: 'overview' | 'network' | 'shipments' | 'incidents' | 'analytics') => {
    if (tab) setActiveTab(tab);
    setCurrentMode('app');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#171e2e] bg-[#090b10]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <div 
            onClick={() => handleLaunchApp('overview')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold tracking-wider shadow-glow-blue transition-transform group-hover:scale-105">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-base font-bold tracking-tight text-white">VECTOR</span>
              <span className="text-[10px] font-mono text-slate-400 -mt-1 tracking-wider uppercase">Spatial Operations</span>
            </div>
          </div>

          {/* Clean Desktop Navigation (No AI numbers, no 01/02) */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300 font-medium">
            <button 
              onClick={() => handleScrollTo('capabilities')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Product
            </button>
            <button 
              onClick={() => handleScrollTo('solutions')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Solutions
            </button>
            <button 
              onClick={() => handleScrollTo('customers')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Customers
            </button>
            <button 
              onClick={() => handleScrollTo('pricing')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button 
              onClick={() => handleScrollTo('architecture')} 
              className="hover:text-white transition-colors cursor-pointer"
            >
              Resources
            </button>
          </nav>
        </div>

        {/* Right Side Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleLaunchApp('overview')}
            className="text-xs text-slate-300 hover:text-white px-3 py-2 font-medium transition-colors"
          >
            Sign in
          </button>
          <button
            onClick={() => handleLaunchApp('network')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-glow-blue transition-all cursor-pointer"
          >
            <span>Launch live app</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => handleLaunchApp('overview')}
            className="px-2.5 py-1.5 rounded bg-blue-600 text-white text-xs font-medium"
          >
            App
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-5 border-b border-[#1e273b] bg-[#0c101a] space-y-3">
          <div className="flex flex-col space-y-2 text-sm text-slate-300">
            <button 
              onClick={() => handleScrollTo('capabilities')}
              className="text-left py-2 hover:text-white"
            >
              Product
            </button>
            <button 
              onClick={() => handleScrollTo('solutions')}
              className="text-left py-2 hover:text-white"
            >
              Solutions
            </button>
            <button 
              onClick={() => handleScrollTo('customers')}
              className="text-left py-2 hover:text-white"
            >
              Customers
            </button>
            <button 
              onClick={() => handleScrollTo('pricing')}
              className="text-left py-2 hover:text-white"
            >
              Pricing
            </button>
            <button 
              onClick={() => handleScrollTo('architecture')}
              className="text-left py-2 hover:text-white"
            >
              Resources
            </button>
          </div>
          <div className="pt-3 border-t border-[#1e273b] flex flex-col gap-2">
            <button
              onClick={() => handleLaunchApp('overview')}
              className="w-full py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold"
            >
              Enter Live Platform
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
