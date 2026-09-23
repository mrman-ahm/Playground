import React from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { Shipment } from '../../../types';
import { 
  X, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Truck, 
  ShieldAlert, 
  TrendingUp, 
  CheckCircle2, 
  ExternalLink,
  RotateCcw
} from 'lucide-react';

export const ShipmentDetailDrawer: React.FC = () => {
  const { 
    selectedShipment, 
    setSelectedShipment, 
    rerouteShipment,
    setActiveTab 
  } = useOperations();

  if (!selectedShipment) return null;

  const s = selectedShipment;
  const isRerouted = s.status === 'rerouted';

  const statusColors = {
    on_time: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    delayed: 'bg-red-500/20 text-red-400 border-red-500/30',
    rerouted: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    delivered: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setSelectedShipment(null)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0d121c] border-l border-[#1f283d] shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-[#1b2333] bg-[#0a0e17] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Truck className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold text-white font-mono">{s.code}</h2>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase font-semibold ${statusColors[s.status]}`}>
                    {s.status === 'delayed' ? `Delayed +${s.delayMinutes}m` : s.status}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{s.cargo}</div>
              </div>
            </div>
            <button
              onClick={() => setSelectedShipment(null)}
              className="p-1.5 text-slate-400 hover:text-white rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
            {/* Origin -> Destination Banner */}
            <div className="p-3.5 rounded-lg bg-[#121826] border border-[#1e273a] flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400 font-mono">ORIGIN</div>
                <div className="font-semibold text-slate-100 text-sm mt-0.5">{s.originName}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-400 shrink-0 mx-2" />
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-mono">DESTINATION</div>
                <div className="font-semibold text-slate-100 text-sm mt-0.5">{s.destinationName}</div>
              </div>
            </div>

            {/* Time & ETA Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#121826] border border-[#1e273a]">
                <div className="text-[10px] text-slate-400 font-mono">SCHEDULED ETA</div>
                <div className="text-sm font-semibold font-mono text-slate-200 mt-1">
                  {s.originalEta} CET
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#121826] border border-[#1e273a]">
                <div className="text-[10px] text-slate-400 font-mono">PROJECTED ARRIVAL</div>
                <div className={`text-sm font-semibold font-mono mt-1 ${s.status === 'delayed' ? 'text-red-400' : 'text-emerald-400'}`}>
                  {s.currentEta} CET ({s.delayMinutes > 0 ? `+${s.delayMinutes}m` : 'On Time'})
                </div>
              </div>
            </div>

            {/* Operational Metadata */}
            <div className="p-3.5 rounded-lg bg-[#121826] border border-[#1e273a] space-y-2.5">
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-slate-800">
                <span className="text-slate-400">Assigned Carrier</span>
                <span className="text-slate-200 font-semibold">{s.carrier}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-slate-800">
                <span className="text-slate-400">Assigned Vehicle</span>
                <span className="text-slate-200 font-mono font-medium">{s.vehicleId}</span>
              </div>
              <div className="flex justify-between items-center text-[11px] pb-2 border-b border-slate-800">
                <span className="text-slate-400">Payload Weight</span>
                <span className="text-slate-200 font-mono">{s.weightTons} metric tons</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-slate-400">Route Progress</span>
                <span className="text-slate-200 font-mono">{s.progress}% completed</span>
              </div>
            </div>

            {/* Recommended Reroute Box if delayed */}
            {s.recommendedReroute && (
              <div className={`p-4 rounded-lg border transition-all ${
                isRerouted 
                  ? 'bg-emerald-950/20 border-emerald-500/30' 
                  : 'bg-blue-950/20 border-blue-500/40'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-bold">
                    RECOMMENDED ALTERNATE CORRIDOR
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">
                    -{s.recommendedReroute.timeRecoveredMin} MIN
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-100 mt-1">
                  Via {s.recommendedReroute.viaHubName}
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {s.recommendedReroute.pathDescription}
                </p>
                {!isRerouted && (
                  <button
                    onClick={() => rerouteShipment(s.id)}
                    className="w-full mt-3 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 shadow-glow-blue transition-colors cursor-pointer"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Apply recommended route</span>
                  </button>
                )}
              </div>
            )}

            {/* Operational Milestone Timeline */}
            <div>
              <div className="text-xs font-bold text-slate-200 mb-3 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>Operational Timeline</span>
              </div>
              <div className="space-y-3 pl-2 border-l border-slate-800">
                {s.events.map((ev, idx) => (
                  <div key={idx} className="relative pl-4">
                    <div className={`absolute -left-[17px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#0d121c] ${
                      ev.type === 'alert' ? 'bg-red-500' :
                      ev.type === 'warning' ? 'bg-amber-500' :
                      ev.type === 'action' ? 'bg-emerald-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-slate-400">{ev.time}</span>
                      <span className="text-xs font-semibold text-slate-200">{ev.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-[#1b2333] bg-[#0a0e17] flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setSelectedShipment(null);
                setActiveTab('network');
              }}
              className="py-2 px-3 rounded text-xs text-slate-400 hover:text-white border border-[#222e44] transition-colors flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Track on map</span>
            </button>
            <button
              onClick={() => setSelectedShipment(null)}
              className="py-2 px-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
