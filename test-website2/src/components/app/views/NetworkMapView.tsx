import React, { useState } from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { OperationalMap } from '../../common/OperationalMap';
import { Hub, Vehicle, Incident } from '../../../types';
import { 
  Layers, 
  MapPin, 
  Truck, 
  AlertTriangle, 
  Gauge, 
  Sliders, 
  ArrowRight, 
  CheckCircle2, 
  X,
  TrendingUp,
  Activity,
  Maximize2,
  RefreshCw
} from 'lucide-react';

export const NetworkMapView: React.FC = () => {
  const { 
    hubs, 
    routes, 
    vehicles, 
    incidents, 
    shipments, 
    selectedHub, 
    setSelectedHub,
    setSelectedShipment,
    rerouteShipment,
    simulation
  } = useOperations();

  // Layer Visibility Toggles
  const [layers, setLayers] = useState({
    hubs: true,
    vehicles: true,
    routes: true,
    incidents: true,
    capacity: true
  });

  // Filter state for vehicles
  const [vehicleFilter, setVehicleFilter] = useState<'all' | 'delayed'>('all');

  const filteredVehicles = vehicles.filter(v => {
    if (vehicleFilter === 'delayed') return v.status === 'delayed';
    return true;
  });

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="relative w-full h-[calc(100vh-3.5rem)] bg-[#07090f] overflow-hidden flex flex-col">
      {/* Top Map Control Toolbar */}
      <div className="px-4 py-2.5 bg-[#0a0e17]/90 backdrop-blur-md border-b border-[#182133] flex flex-wrap items-center justify-between gap-3 z-10 text-xs">
        {/* Layer Toggles */}
        <div className="flex items-center gap-2 overflow-x-auto py-0.5">
          <span className="text-slate-400 font-mono text-[11px] uppercase flex items-center gap-1.5 mr-1">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Layers:</span>
          </span>

          <button
            onClick={() => toggleLayer('hubs')}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1.5 ${
              layers.hubs 
                ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40' 
                : 'bg-slate-800/60 text-slate-400 border border-slate-700/50'
            }`}
          >
            <MapPin className="w-3 h-3" />
            <span>Hubs ({hubs.length})</span>
          </button>

          <button
            onClick={() => toggleLayer('vehicles')}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1.5 ${
              layers.vehicles 
                ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40' 
                : 'bg-slate-800/60 text-slate-400 border border-slate-700/50'
            }`}
          >
            <Truck className="w-3 h-3" />
            <span>Fleet ({vehicles.length})</span>
          </button>

          <button
            onClick={() => toggleLayer('routes')}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1.5 ${
              layers.routes 
                ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40' 
                : 'bg-slate-800/60 text-slate-400 border border-slate-700/50'
            }`}
          >
            <span>Corridors ({routes.length})</span>
          </button>

          <button
            onClick={() => toggleLayer('incidents')}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1.5 ${
              layers.incidents 
                ? 'bg-red-500/20 text-red-300 border border-red-500/40' 
                : 'bg-slate-800/60 text-slate-400 border border-slate-700/50'
            }`}
          >
            <AlertTriangle className="w-3 h-3" />
            <span>Incidents ({incidents.filter(i => i.status === 'active').length})</span>
          </button>

          <button
            onClick={() => toggleLayer('capacity')}
            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors flex items-center gap-1.5 ${
              layers.capacity 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                : 'bg-slate-800/60 text-slate-400 border border-slate-700/50'
            }`}
          >
            <Gauge className="w-3 h-3" />
            <span>Capacity</span>
          </button>
        </div>

        {/* Filter for fleet */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-slate-400">Telemetry:</span>
          <button
            onClick={() => setVehicleFilter('all')}
            className={`px-2 py-0.5 rounded ${vehicleFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}
          >
            All Active
          </button>
          <button
            onClick={() => setVehicleFilter('delayed')}
            className={`px-2 py-0.5 rounded flex items-center gap-1 ${
              vehicleFilter === 'delayed' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <span>Delayed Only</span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
          </button>
        </div>
      </div>

      {/* Simulation Active Banner if triggered */}
      {simulation.isActive && (
        <div className="px-4 py-2 bg-amber-950/70 border-b border-amber-500/30 flex items-center justify-between text-xs z-10 font-mono text-amber-200">
          <div className="flex items-center gap-2">
            <span className="animate-pulse">●</span>
            <span>SIMULATING: {simulation.affectedHubName} Outage ({simulation.divertedFlows} diverted flows)</span>
          </div>
          <span>Mode: What-If Contingency</span>
        </div>
      )}

      {/* Main Map Viewport */}
      <div className="relative flex-1 w-full h-full">
        <OperationalMap
          hubs={hubs}
          routes={routes}
          vehicles={filteredVehicles}
          incidents={incidents}
          selectedHubId={selectedHub?.id}
          onSelectHub={(hub) => setSelectedHub(hub)}
          onSelectShipmentByCode={(code) => {
            const s = shipments.find(item => item.code === code);
            if (s) setSelectedShipment(s);
          }}
          layers={layers}
          interactive={true}
        />

        {/* Selected Hub Inspector Card */}
        {selectedHub && (
          <div className="absolute top-4 right-4 z-20 w-80 rounded-xl bg-[#0c101a]/95 backdrop-blur-md border border-[#222e44] shadow-2xl p-4 text-xs animate-in slide-in-from-right-3 duration-200">
            <div className="flex items-start justify-between pb-3 border-b border-[#1c2638]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-white">{selectedHub.code}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                    selectedHub.status === 'critical' ? 'bg-red-500/20 text-red-300' :
                    selectedHub.status === 'warning' ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {selectedHub.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-xs font-semibold text-slate-200 mt-0.5">{selectedHub.name}</h3>
                <div className="text-[11px] text-slate-400">{selectedHub.country}</div>
              </div>
              <button
                onClick={() => setSelectedHub(null)}
                className="p-1 text-slate-400 hover:text-white rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Capacity gauge */}
            <div className="mt-3 space-y-2">
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-slate-400">Yard Storage Capacity</span>
                <span className="text-white font-bold">
                  {Math.round((selectedHub.capacityCurrent / selectedHub.capacityMax) * 100)}%
                </span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    selectedHub.capacityCurrent / selectedHub.capacityMax >= 0.85 
                      ? 'bg-amber-400' 
                      : 'bg-blue-500'
                  }`}
                  style={{ width: `${(selectedHub.capacityCurrent / selectedHub.capacityMax) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>{selectedHub.capacityCurrent.toLocaleString()} TEU occupied</span>
                <span>{selectedHub.capacityMax.toLocaleString()} Max</span>
              </div>
            </div>

            {/* Operational stats */}
            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-[#1c2638]">
              <div className="p-2 rounded bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] text-slate-400">INBOUND FREIGHT</div>
                <div className="text-xs font-bold font-mono text-slate-200 mt-0.5">
                  {selectedHub.inboundPerHour} loads / hr
                </div>
              </div>
              <div className="p-2 rounded bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] text-slate-400">OUTBOUND DEPARTURES</div>
                <div className="text-xs font-bold font-mono text-slate-200 mt-0.5">
                  {selectedHub.outboundPerHour} loads / hr
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2 text-[11px] font-mono text-slate-400 flex justify-between items-center">
              <span>ACTIVE LOADS IN TRANSIT</span>
              <span className="text-white font-bold">{selectedHub.activeShipments}</span>
            </div>
          </div>
        )}

        {/* Bottom Map Legend */}
        <div className="absolute bottom-4 left-4 z-10 bg-[#0c101a]/90 backdrop-blur-sm border border-[#1b2538] rounded-lg px-3 py-2 text-xs font-mono text-slate-400 hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-[11px]">Healthy Hub (&lt;80%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-[11px]">Capacity Alert (&gt;85%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span className="text-[11px]">Disrupted Node</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-emerald-400" />
            <span className="text-[11px]">Optimized Bypass</span>
          </div>
        </div>
      </div>
    </div>
  );
};
