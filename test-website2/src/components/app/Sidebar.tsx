import React from 'react';
import { useOperations, AppView } from '../../context/OperationalContext';
import { 
  LayoutDashboard, 
  Map, 
  Truck, 
  AlertTriangle, 
  BarChart3, 
  RotateCcw, 
  SlidersHorizontal, 
  History,
  ShieldAlert,
  ChevronRight,
  Settings,
  HelpCircle
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile: () => void;
  onOpenSimulation: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onCloseMobile,
  onOpenSimulation
}) => {
  const { 
    activeTab, 
    setActiveTab, 
    metrics, 
    incidents, 
    shipments,
    resetScenario,
    isReplayActive,
    enableReplayMode
  } = useOperations();

  const navItems: { id: AppView; label: string; icon: React.ElementType; badge?: string | number; badgeColor?: string }[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: LayoutDashboard,
      badge: metrics.activeExceptions > 0 ? metrics.activeExceptions : undefined,
      badgeColor: 'bg-red-500/20 text-red-300'
    },
    {
      id: 'network',
      label: 'Network Map',
      icon: Map
    },
    {
      id: 'shipments',
      label: 'Shipments',
      icon: Truck,
      badge: shipments.length,
      badgeColor: 'bg-slate-800 text-slate-300'
    },
    {
      id: 'incidents',
      label: 'Incidents',
      icon: AlertTriangle,
      badge: incidents.filter(i => i.status === 'active').length,
      badgeColor: 'bg-amber-500/20 text-amber-300'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3
    }
  ];

  const handleSelect = (id: AppView) => {
    setActiveTab(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-60 bg-[#0a0d14] border-r border-[#1a2233] flex flex-col justify-between
        transition-transform duration-200 ease-in-out select-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Logo Header */}
        <div>
          <div className="h-14 px-4 border-b border-[#171f2e] flex items-center gap-2.5">
            <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center text-white font-bold shadow-glow-blue">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold tracking-tight text-white">VECTOR</span>
              <span className="text-[9px] font-mono text-slate-400 -mt-0.5 tracking-wider uppercase">Operational Grid</span>
            </div>
          </div>

          {/* Primary Navigation */}
          <nav className="p-3 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Operations
            </div>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#121826]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                      isActive ? 'bg-white/20 text-white' : item.badgeColor
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Workstation Tools */}
          <div className="px-3 pt-2 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Simulation & Replay
            </div>
            <button
              onClick={() => {
                enableReplayMode(!isReplayActive);
                onCloseMobile();
              }}
              className={`w-full px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2.5 transition-colors ${
                isReplayActive 
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#121826]'
              }`}
            >
              <History className="w-4 h-4 text-blue-400" />
              <span>Network Replay</span>
            </button>

            <button
              onClick={() => {
                onOpenSimulation();
                onCloseMobile();
              }}
              className="w-full px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2.5 text-slate-400 hover:text-slate-200 hover:bg-[#121826] transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 text-amber-400" />
              <span>What-If Simulator</span>
            </button>
          </div>
        </div>

        {/* Bottom Profile / Network Baseline Reset */}
        <div className="p-3 border-t border-[#171f2e] space-y-2">
          {/* Quick Scenario Reset for Testing */}
          <button
            onClick={resetScenario}
            className="w-full py-1.5 px-2.5 rounded bg-[#111622] hover:bg-[#182030] text-[11px] font-mono text-slate-400 hover:text-slate-200 border border-[#1d273a] flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Scenario Data</span>
          </button>

          {/* User Account Tile */}
          <div className="p-2 rounded-lg bg-[#0e131d] border border-[#182133] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-slate-800 border border-slate-700 flex items-center justify-center text-[11px] font-bold text-slate-300 font-mono">
                DE
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-slate-200 leading-none">Frankfurt Dispatch</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Control Terminal 04</span>
              </div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500" title="Connected" />
          </div>
        </div>
      </aside>
    </>
  );
};
