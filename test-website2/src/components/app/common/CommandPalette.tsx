import React, { useState, useEffect, useMemo } from 'react';
import { useOperations, AppView } from '../../../context/OperationalContext';
import { 
  Search, 
  Map, 
  Truck, 
  AlertTriangle, 
  BarChart3, 
  LayoutDashboard, 
  History, 
  SlidersHorizontal, 
  ArrowRight,
  MapPin,
  X
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const { 
    isCommandPaletteOpen, 
    setIsCommandPaletteOpen,
    setActiveTab,
    setCurrentMode,
    shipments,
    hubs,
    incidents,
    setSelectedShipment,
    setSelectedHub,
    setSelectedIncident,
    enableReplayMode,
    startSimulation
  } = useOperations();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Close on escape
  useEffect(() => {
    if (!isCommandPaletteOpen) {
      setSearchQuery('');
      setSelectedIndex(0);
    }
  }, [isCommandPaletteOpen]);

  // Command items definition
  const items = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    const baseCommands = [
      {
        id: 'nav-overview',
        category: 'Navigation',
        title: 'Go to Overview Dashboard',
        subtitle: 'View network health, active exceptions, and attention queue',
        icon: LayoutDashboard,
        action: () => { setActiveTab('overview'); setCurrentMode('app'); }
      },
      {
        id: 'nav-network',
        category: 'Navigation',
        title: 'Open Spatial Network Map',
        subtitle: 'Inspect European logistics corridors and moving fleet units',
        icon: Map,
        action: () => { setActiveTab('network'); setCurrentMode('app'); }
      },
      {
        id: 'nav-shipments',
        category: 'Navigation',
        title: 'Open Shipments Dispatch Grid',
        subtitle: 'Search, sort, filter, and inspect active freight manifests',
        icon: Truck,
        action: () => { setActiveTab('shipments'); setCurrentMode('app'); }
      },
      {
        id: 'nav-incidents',
        category: 'Navigation',
        title: 'Open Incident Management Console',
        subtitle: 'Review corridor bottlenecks and execute blast-radius mitigations',
        icon: AlertTriangle,
        action: () => { setActiveTab('incidents'); setCurrentMode('app'); }
      },
      {
        id: 'nav-analytics',
        category: 'Navigation',
        title: 'Open Network Analytics',
        subtitle: 'SLA compliance trends, throughput, and hub dwell heatmaps',
        icon: BarChart3,
        action: () => { setActiveTab('analytics'); setCurrentMode('app'); }
      },
      {
        id: 'tool-replay',
        category: 'Tools',
        title: 'Enable Network Replay',
        subtitle: 'Scrub backwards through today’s operational timeline',
        icon: History,
        action: () => { enableReplayMode(true); setActiveTab('overview'); setCurrentMode('app'); }
      },
      {
        id: 'tool-sim',
        category: 'Tools',
        title: 'Simulate Rotterdam Hub Outage',
        subtitle: 'Model corridor rerouting and cascade delay impact',
        icon: SlidersHorizontal,
        action: () => { startSimulation('hub_offline'); setActiveTab('network'); setCurrentMode('app'); }
      }
    ];

    const shipmentCommands = shipments.map(s => ({
      id: `shipment-${s.id}`,
      category: 'Shipments',
      title: `${s.code} • ${s.originName} → ${s.destinationName}`,
      subtitle: `${s.carrier} • ${s.status === 'delayed' ? `Delayed +${s.delayMinutes} min` : s.status} • ETA ${s.currentEta}`,
      icon: Truck,
      action: () => { 
        setSelectedShipment(s); 
        setActiveTab('shipments'); 
        setCurrentMode('app'); 
      }
    }));

    const hubCommands = hubs.map(h => ({
      id: `hub-${h.id}`,
      category: 'Hubs',
      title: `${h.name} (${h.code})`,
      subtitle: `${h.country} • ${Math.round((h.capacityCurrent/h.capacityMax)*100)}% Capacity • ${h.activeShipments} loads in transit`,
      icon: MapPin,
      action: () => {
        setSelectedHub(h);
        setActiveTab('network');
        setCurrentMode('app');
      }
    }));

    const incidentCommands = incidents.map(inc => ({
      id: `inc-${inc.id}`,
      category: 'Incidents',
      title: inc.title,
      subtitle: `${inc.locationName} • ${inc.affectedShipmentCount} shipments affected • ${inc.status}`,
      icon: AlertTriangle,
      action: () => {
        setSelectedIncident(inc);
        setActiveTab('incidents');
        setCurrentMode('app');
      }
    }));

    const all = [...baseCommands, ...shipmentCommands, ...hubCommands, ...incidentCommands];

    if (!q) return all.slice(0, 10);

    return all.filter(item => 
      item.title.toLowerCase().includes(q) || 
      item.subtitle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [searchQuery, shipments, hubs, incidents, setActiveTab, setCurrentMode, setSelectedShipment, setSelectedHub, setSelectedIncident, enableReplayMode, startSimulation]);

  const handleSelect = (index: number) => {
    const item = items[index];
    if (item) {
      item.action();
      setIsCommandPaletteOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, items.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + items.length) % Math.max(1, items.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(selectedIndex);
    }
  };

  if (!isCommandPaletteOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-xl rounded-xl bg-[#0e131e] border border-[#222e44] shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#1c2638] gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command, shipment (e.g. VX-482), hub, or incident..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <kbd className="hidden sm:inline px-2 py-0.5 text-[10px] font-mono bg-slate-800 text-slate-400 border border-slate-700 rounded">
            ESC
          </kbd>
          <button 
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {items.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No matching commands or entities found for "{searchQuery}"
            </div>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3 py-2.5 rounded-lg cursor-pointer flex items-center justify-between gap-3 transition-colors ${
                    isSelected ? 'bg-blue-600 text-white' : 'hover:bg-[#151c2c] text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`p-1.5 rounded ${isSelected ? 'bg-white/10 text-white' : 'bg-slate-800/80 text-blue-400'}`}>
                      <Icon className="w-4 h-4 shrink-0" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-semibold truncate flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.2 rounded ${
                          isSelected ? 'bg-black/20 text-white' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {item.category}
                        </span>
                      </div>
                      <div className={`text-[11px] truncate mt-0.5 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                        {item.subtitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-[#1a2233] bg-[#0b0e17] flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Navigate with ↑ / ↓</span>
          <span>Press Enter to select</span>
        </div>
      </div>
    </div>
  );
};
