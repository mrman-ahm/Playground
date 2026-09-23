import React from 'react';
import { useOperations } from '../../context/OperationalContext';
import { Shield, Radio, Terminal, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentMode, setActiveTab } = useOperations();

  const handleNav = (tab: 'overview' | 'network' | 'shipments' | 'incidents' | 'analytics') => {
    setActiveTab(tab);
    setCurrentMode('app');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#161c28] bg-[#07090e] text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-white font-bold">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
              </div>
              <span className="font-mono text-base font-bold tracking-tight text-white">VECTOR</span>
            </div>
            <p className="mt-3 text-slate-400 text-xs leading-relaxed max-w-sm">
              Spatial operations and network execution platform for physical logistics, container freight, and cross-dock distribution.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>EU-CENTRAL-1 (Frankfurt) • 18ms ingestion</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <div className="text-white font-semibold mb-3">Product</div>
            <ul className="space-y-2">
              <li>
                <button onClick={() => handleNav('network')} className="hover:text-white transition-colors">
                  Spatial Network Map
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('shipments')} className="hover:text-white transition-colors">
                  Shipment Dispatch Table
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('incidents')} className="hover:text-white transition-colors">
                  Incident Management
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('overview')} className="hover:text-white transition-colors">
                  Deterministic Replay
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('analytics')} className="hover:text-white transition-colors">
                  Scenario Simulation
                </button>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <div className="text-white font-semibold mb-3">Solutions</div>
            <ul className="space-y-2">
              <li><span className="hover:text-white cursor-pointer">Cross-Dock Hubs</span></li>
              <li><span className="hover:text-white cursor-pointer">Intermodal Rail Freight</span></li>
              <li><span className="hover:text-white cursor-pointer">Pharmaceutical Cold-Chain</span></li>
              <li><span className="hover:text-white cursor-pointer">Port Feeder Corridors</span></li>
              <li><span className="hover:text-white cursor-pointer">Emergency Contingency Routing</span></li>
            </ul>
          </div>

          {/* Resources & Security */}
          <div>
            <div className="text-white font-semibold mb-3">Security & Compliance</div>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-1.5 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>SOC 2 Type II Certified</span>
              </li>
              <li><span>ISO 27001 Registered</span></li>
              <li><span>GDPR / Telematics Shield</span></li>
              <li><span>WGS84 & ETRS89 Geodesy</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-[#131926] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono">
          <div>
            © {new Date().getFullYear()} VECTOR Spatial Operations Technologies B.V. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Service Terms</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Security Portal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
