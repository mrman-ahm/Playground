import React, { useState, useEffect } from 'react';
import { useOperations } from '../../context/OperationalContext';
import { 
  Search, 
  History, 
  SlidersHorizontal, 
  Globe, 
  Bell, 
  Activity, 
  Clock, 
  Layers,
  Menu,
  X
} from 'lucide-react';

interface TopNavigationProps {
  onToggleSidebar?: () => void;
  onOpenSimulation?: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({ 
  onToggleSidebar,
  onOpenSimulation
}) => {
  const { 
    currentMode, 
    setCurrentMode,
    isReplayActive,
    enableReplayMode,
    setIsCommandPaletteOpen,
    metrics
  } = useOperations();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${h}:${m}:${s}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 border-b border-[#1b2333] bg-[#090b10] px-4 flex items-center justify-between gap-4 select-none z-30 shrink-0">
      {/* Left: Mobile Toggle & Network Status Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800"
          aria-label="Toggle navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-white tracking-wide">EUR-GRID LIVE</span>
          <span className="hidden sm:inline text-slate-400">18ms</span>
        </div>
      </div>

      {/* Center: Command Palette Trigger Search Box */}
      <div className="flex-1 max-w-md hidden md:block">
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full px-3 py-1.5 rounded-lg bg-[#111622] hover:bg-[#161d2c] border border-[#1e283d] text-xs text-slate-400 flex items-center justify-between transition-colors group cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-200" />
            <span className="group-hover:text-slate-300">Quick search shipments, hubs, incidents...</span>
          </div>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-400 border border-slate-700 rounded">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Operational Tool Controls & State */}
      <div className="flex items-center gap-2.5">
        {/* Mobile search button */}
        <button
          onClick={() => setIsCommandPaletteOpen(true)}
          className="md:hidden p-1.5 text-slate-400 hover:text-white rounded"
          aria-label="Search"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Replay Toggle Button */}
        <button
          onClick={() => enableReplayMode(!isReplayActive)}
          className={`px-2.5 py-1 rounded text-xs font-mono flex items-center gap-1.5 transition-colors ${
            isReplayActive
              ? 'bg-blue-600 text-white font-semibold shadow-glow-blue'
              : 'bg-[#121826] text-slate-300 hover:bg-[#192233] border border-[#202b40]'
          }`}
          title="Toggle Deterministic Network Replay"
        >
          <History className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Replay</span>
        </button>

        {/* Simulation Trigger Button */}
        <button
          onClick={onOpenSimulation}
          className="px-2.5 py-1 rounded text-xs font-mono bg-[#121826] hover:bg-[#192233] text-slate-300 border border-[#202b40] flex items-center gap-1.5 transition-colors"
          title="Run Scenario Simulation"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Simulate</span>
        </button>

        {/* Clock */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#101520] border border-[#1c2638] text-[11px] font-mono text-slate-300">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>{currentTime || '14:32:00'} CET</span>
        </div>

        {/* Public Marketing Switcher */}
        <button
          onClick={() => setCurrentMode('marketing')}
          className="px-2.5 py-1 rounded text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
          title="Switch to Marketing Website"
        >
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Marketing</span>
        </button>
      </div>
    </header>
  );
};
