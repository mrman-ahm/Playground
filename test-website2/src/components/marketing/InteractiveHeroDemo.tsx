import React, { useState } from 'react';
import { useOperations } from '../../context/OperationalContext';
import { OperationalMap } from '../common/OperationalMap';
import { 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Clock, 
  MapPin, 
  ShieldAlert, 
  TrendingUp, 
  Radio, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const InteractiveHeroDemo: React.FC = () => {
  const { 
    hubs, 
    routes, 
    vehicles, 
    incidents, 
    shipments, 
    metrics, 
    rerouteShipment, 
    resetScenario,
    setCurrentMode,
    setActiveTab,
    setSelectedShipment
  } = useOperations();

  const [activeTabPanel, setActiveTabPanel] = useState<'inspection' | 'blast_radius' | 'telemetry'>('inspection');

  // Find target shipment
  const vx482 = shipments.find(s => s.code === 'VX-482') || shipments[0];
  const isRerouted = vx482.status === 'rerouted';

  const handleApplyReroute = () => {
    rerouteShipment(vx482.id);
  };

  const handleOpenInApp = () => {
    setSelectedShipment(vx482);
    setActiveTab('network');
    setCurrentMode('app');
  };

  return (
    <div className="w-full max-w-6xl mx-auto mt-8 bg-[#0b0e17] rounded-2xl border border-[#1e273b] shadow-2xl overflow-hidden">
      {/* Top Demo Bar */}
      <div className="px-5 py-3 border-b border-[#1b2333] bg-[#0d121e]/90 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium tracking-wide">LIVE NETWORK SCENARIO</span>
          </div>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-slate-400 hidden sm:inline">Rhine-North Sea Transit Corridor</span>
        </div>

        {/* Live Scenario Stats Bar */}
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="text-slate-400">Punctuality:</span>
            <span className={isRerouted ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
              {metrics.onTimeRate.toFixed(1)}%
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <span className="text-slate-400">Active Exceptions:</span>
            <span className={isRerouted ? 'text-slate-300' : 'text-red-400 font-semibold'}>
              {metrics.activeExceptions}
            </span>
          </div>
          <button
            onClick={resetScenario}
            title="Reset scenario to initial state"
            className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors ml-2 px-2 py-0.5 rounded border border-slate-700 hover:border-slate-500"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Demo Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
        {/* Left 7 Columns: Real-Time Map Canvas */}
        <div className="lg:col-span-7 relative p-3 bg-[#080a0f] flex flex-col">
          <div className="relative flex-1 min-h-[380px] w-full rounded-lg overflow-hidden border border-[#192235]">
            <OperationalMap
              hubs={hubs}
              routes={routes}
              vehicles={vehicles}
              incidents={incidents}
              selectedShipmentCode="VX-482"
              interactive={true}
            />

            {/* Alert Floating HUD Card on Map */}
            <div className="absolute top-3 left-3 right-3 sm:right-auto sm:max-w-xs z-10">
              <div className={`p-3 rounded-lg border backdrop-blur-md transition-all duration-300 shadow-xl ${
                isRerouted 
                  ? 'bg-[#0f1d19]/90 border-emerald-500/30 text-emerald-300' 
                  : 'bg-[#201015]/90 border-red-500/40 text-red-200'
              }`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isRerouted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 animate-pulse" />
                    )}
                    <span className="font-mono font-bold text-xs tracking-wider">
                      SHIPMENT VX-482
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                    isRerouted 
                      ? 'bg-emerald-500/20 text-emerald-300' 
                      : 'bg-red-500/20 text-red-300'
                  }`}>
                    {isRerouted ? 'REROUTED • +7 MIN' : '+38 MIN DELAY'}
                  </span>
                </div>

                <div className="mt-2 text-xs flex items-center justify-between text-slate-300 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span>Rotterdam</span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                    <span>Düsseldorf</span>
                  </div>
                  <span className="font-mono text-slate-400 text-[11px]">
                    ETA {vx482.currentEta}
                  </span>
                </div>

                <div className="mt-2 text-[11px] text-slate-400 leading-relaxed">
                  {isRerouted ? (
                    <span className="text-emerald-300">
                      Dispatched via A57 Kleve bypass. Transit cleared with North Rhine highway dispatch.
                    </span>
                  ) : (
                    <span>
                      Congestion near Emmerich border. SLA breach predicted at 14:15.
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Map Legend Overlay */}
            <div className="absolute bottom-3 left-3 bg-[#0c101a]/85 backdrop-blur-sm border border-[#1c2639] rounded px-2.5 py-1.5 flex items-center gap-3 text-[10px] font-mono text-slate-400 pointer-events-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-0.5 bg-blue-500 inline-block" />
                <span>Active Corridor</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-0.5 bg-red-500 inline-block" />
                <span>Disrupted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-0.5 bg-emerald-400 inline-block" />
                <span>Optimized Bypass</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Decision Support & Dispatch Panel */}
        <div className="lg:col-span-5 p-5 bg-[#0d121c] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1b2333]">
          <div>
            {/* Context Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2333]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Operational Decision Support</span>
                <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                  <span>Shipment VX-482 Context</span>
                  {isRerouted && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">
                      Resolved
                    </span>
                  )}
                </h3>
              </div>
              <button
                onClick={handleOpenInApp}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors group font-medium"
              >
                <span>Full Console</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Tab selection for detail */}
            <div className="flex border-b border-[#1b2333] mt-3">
              <button
                onClick={() => setActiveTabPanel('inspection')}
                className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors ${
                  activeTabPanel === 'inspection'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Inspection
              </button>
              <button
                onClick={() => setActiveTabPanel('blast_radius')}
                className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors ${
                  activeTabPanel === 'blast_radius'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Impact Analysis
              </button>
              <button
                onClick={() => setActiveTabPanel('telemetry')}
                className={`pb-2 px-3 text-xs font-medium border-b-2 transition-colors ${
                  activeTabPanel === 'telemetry'
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Timeline
              </button>
            </div>

            {/* Tab 1: Inspection & Recommendation */}
            {activeTabPanel === 'inspection' && (
              <div className="mt-4 space-y-3.5 text-xs">
                {/* Metric Summary Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 rounded bg-[#121826] border border-[#1f283d]">
                    <div className="text-[10px] text-slate-400 font-mono">ORIGINAL ETA</div>
                    <div className="text-sm font-semibold text-slate-200 font-mono mt-0.5">
                      {vx482.originalEta} CET
                    </div>
                  </div>
                  <div className="p-2.5 rounded bg-[#121826] border border-[#1f283d]">
                    <div className="text-[10px] text-slate-400 font-mono">PROJECTED ARRIVAL</div>
                    <div className={`text-sm font-semibold font-mono mt-0.5 ${isRerouted ? 'text-emerald-400' : 'text-red-400'}`}>
                      {vx482.currentEta} CET ({isRerouted ? '+7 min' : '+38 min'})
                    </div>
                  </div>
                </div>

                {/* Root Cause Card */}
                <div className="p-3 rounded-lg bg-[#121826] border border-[#1f283d]">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                    <span>DETECTED CAUSE</span>
                  </div>
                  <div className="text-slate-200 font-medium mt-1 leading-snug">
                    A3 Autobahn bridge joint fracture near Emmerich border crossing.
                  </div>
                  <div className="text-slate-400 text-[11px] mt-1">
                    Freight flow throttled to single lane. 4.2 km tailback confirmed by telemetry sensors.
                  </div>
                </div>

                {/* Recommendation Box */}
                <div className={`p-3.5 rounded-lg border transition-all ${
                  isRerouted 
                    ? 'bg-emerald-950/20 border-emerald-500/30' 
                    : 'bg-blue-950/20 border-blue-500/40 shadow-glow-blue'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      RECOMMENDED MITIGATION
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-400">
                      -31 MIN RECOVERY
                    </span>
                  </div>
                  <div className="text-slate-100 font-medium mt-1 text-xs">
                    Divert via A57 Kleve bypass corridor
                  </div>
                  <div className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                    Leaves A3 at junction 4, reconnects at Moers interchange. A57 capacity headroom is currently at 42%.
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Impact Analysis */}
            {activeTabPanel === 'blast_radius' && (
              <div className="mt-4 space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-[#121826] border border-[#1f283d] space-y-2">
                  <div className="flex justify-between items-center text-slate-400 font-mono text-[11px]">
                    <span>Düsseldorf Hub Inbound Capacity</span>
                    <span className="text-amber-400 font-bold">94.5% (High Load)</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full rounded-full" style={{ width: '94.5%' }}></div>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Late arrival past 14:30 creates a dock conflict with outbound express flight freight to Frankfurt.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#121826] border border-[#1f283d]">
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">DEPENDENT DOWNSTREAM LOADS</div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center py-1 border-b border-slate-800 text-[11px]">
                      <span className="font-mono text-slate-300">VX-204 (Machinery)</span>
                      <span className="text-red-400 font-mono">+42 min</span>
                    </div>
                    <div className="flex justify-between items-center py-1 border-b border-slate-800 text-[11px]">
                      <span className="font-mono text-slate-300">FRA-Air Connecting 4B</span>
                      <span className="text-amber-400 font-mono">15:15 Cutoff</span>
                    </div>
                    <div className="flex justify-between items-center py-1 text-[11px]">
                      <span className="font-mono text-slate-300">Total SLA exposure</span>
                      <span className="text-slate-200 font-mono font-bold">€34,200</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Timeline */}
            {activeTabPanel === 'telemetry' && (
              <div className="mt-4 space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {vx482.events.map((event, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-xs">
                    <span className="font-mono text-[11px] text-slate-400 shrink-0 w-12">{event.time}</span>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-blue-500" />
                    <div>
                      <div className="font-medium text-slate-200">{event.title}</div>
                      <div className="text-[11px] text-slate-400 leading-snug">{event.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Trigger Area */}
          <div className="mt-5 pt-4 border-t border-[#1b2333]">
            {isRerouted ? (
              <div className="flex items-center justify-between gap-3 bg-emerald-950/30 border border-emerald-500/30 p-3 rounded-lg">
                <div className="flex items-center gap-2 text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Reroute active • Driver telemetry synchronized</span>
                </div>
                <button
                  onClick={resetScenario}
                  className="px-2.5 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                >
                  Test Again
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={handleApplyReroute}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium text-xs shadow-glow-blue transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Apply recommended route</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={handleOpenInApp}
                  className="py-2.5 px-3 rounded-lg bg-[#141b2b] hover:bg-[#1a2336] text-slate-300 font-medium text-xs border border-[#222e46] transition-colors"
                >
                  Open in Workspace
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
