import React from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { OperationalMap } from '../../common/OperationalMap';
import { 
  Truck, 
  AlertTriangle, 
  Clock, 
  Activity, 
  ArrowRight, 
  TrendingUp, 
  CheckCircle2, 
  ShieldAlert,
  MapPin,
  RefreshCw
} from 'lucide-react';

export const OverviewView: React.FC = () => {
  const { 
    metrics, 
    hubs, 
    routes, 
    vehicles, 
    incidents, 
    shipments, 
    setSelectedShipment, 
    setSelectedIncident,
    rerouteShipment,
    setActiveTab 
  } = useOperations();

  // Exceptions needing immediate attention
  const delayedShipments = shipments.filter(s => s.status === 'delayed' || s.risk === 'critical');
  const activeIncidents = incidents.filter(i => i.status === 'active');

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto overflow-y-auto">
      {/* Top Headline answering "What needs attention right now?" */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#1b2333]">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Network Overview</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time status across 10 European logistics hubs and 8 active transit corridors.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setActiveTab('incidents')}
            className="px-3 py-1.5 rounded-lg bg-[#141b29] hover:bg-[#1a2336] text-slate-200 border border-[#222e44] transition-colors flex items-center gap-1.5 font-medium"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Review {activeIncidents.length} Active Incidents</span>
          </button>
        </div>
      </div>

      {/* Core KPI Metrics Grid (With Context) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* KPI 1: Active Shipments */}
        <div className="p-4 rounded-xl bg-[#0e131e] border border-[#1b2538] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Active Shipments</span>
            <Truck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              {metrics.activeShipments.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1 font-mono">
              <span className="text-emerald-400 font-semibold">+42 dispatched</span>
              <span>this hour</span>
            </div>
          </div>
        </div>

        {/* KPI 2: On-Time Rate */}
        <div className="p-4 rounded-xl bg-[#0e131e] border border-[#1b2538] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">On-Time Performance</span>
            <Clock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              {metrics.onTimeRate.toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-mono">
              Target SLA threshold: <span className="text-slate-300">95.0%</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Exceptions Needing Attention */}
        <div className="p-4 rounded-xl bg-[#0e131e] border border-[#1b2538] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Active Exceptions</span>
            <AlertTriangle className={`w-4 h-4 ${metrics.activeExceptions > 0 ? 'text-red-400' : 'text-slate-500'}`} />
          </div>
          <div className="mt-3">
            <div className={`text-2xl sm:text-3xl font-bold font-mono ${metrics.activeExceptions > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
              {metrics.activeExceptions}
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-mono">
              {delayedShipments.length} in transit delays identified
            </div>
          </div>
        </div>

        {/* KPI 4: Network Utilization */}
        <div className="p-4 rounded-xl bg-[#0e131e] border border-[#1b2538] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Network Utilization</span>
            <Activity className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              {metrics.networkUtilization.toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-400 mt-1 font-mono">
              Peak hub: <span className="text-amber-400">Düsseldorf (94%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Incident Alert Banner (if active) */}
      {activeIncidents.length > 0 && (
        <div className="p-4 rounded-xl bg-[#1c0f14] border border-red-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-red-500/20 text-red-400 shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
                  Critical Disruption Alert
                </span>
                <span className="text-[10px] bg-red-500/30 text-red-200 px-1.5 py-0.2 rounded font-mono">
                  {activeIncidents[0].severity}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white mt-0.5">
                {activeIncidents[0].title}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                {activeIncidents[0].cause} Affecting {activeIncidents[0].affectedShipmentCount} shipments.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedIncident(activeIncidents[0]);
              setActiveTab('incidents');
            }}
            className="w-full sm:w-auto px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-xs shadow-md transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Review & Mitigate Blast Radius</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Section: Interactive Map + Attention Queue Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Embedded Spatial Map View */}
        <div className="lg:col-span-7 rounded-xl bg-[#0e131d] border border-[#1b2434] p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Active European Grid</span>
                <span className="text-[10px] font-mono text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-800/60">
                  {hubs.length} HUBS • {vehicles.length} TELEMETRY LINKS
                </span>
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('network')}
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium transition-colors"
            >
              <span>Full Workstation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative flex-1 min-h-[320px] w-full rounded-lg overflow-hidden border border-[#192233]">
            <OperationalMap
              hubs={hubs}
              routes={routes}
              vehicles={vehicles}
              incidents={incidents}
              onSelectShipmentByCode={(code) => {
                const s = shipments.find(item => item.code === code);
                if (s) setSelectedShipment(s);
              }}
              interactive={true}
              compact={true}
            />
          </div>
        </div>

        {/* Right 5 Cols: Exceptions Requiring Immediate Attention */}
        <div className="lg:col-span-5 rounded-xl bg-[#0e131d] border border-[#1b2434] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#182030]">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-bold text-white">Exceptions Queue</h2>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {delayedShipments.length} pending actions
              </span>
            </div>

            <div className="mt-3 space-y-3">
              {delayedShipments.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  All shipments are currently on schedule. Zero active exceptions.
                </div>
              ) : (
                delayedShipments.slice(0, 3).map(s => {
                  const isRerouted = s.status === 'rerouted';
                  return (
                    <div 
                      key={s.id}
                      className="p-3 rounded-lg bg-[#121826] border border-[#1e273a] hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-white">{s.code}</span>
                            <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-semibold ${
                              isRerouted ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                            }`}>
                              {isRerouted ? 'REROUTED' : `+${s.delayMinutes} MIN DELAY`}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                            <span>{s.originName}</span>
                            <ArrowRight className="w-3 h-3 text-slate-400" />
                            <span>{s.destinationName}</span>
                          </div>
                        </div>

                        <div className="text-right font-mono">
                          <div className="text-xs font-semibold text-slate-200">{s.currentEta}</div>
                          <div className="text-[10px] text-slate-400">ETA</div>
                        </div>
                      </div>

                      {/* Immediate one-click action */}
                      <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between">
                        <button
                          onClick={() => setSelectedShipment(s)}
                          className="text-[11px] text-slate-400 hover:text-white transition-colors"
                        >
                          Inspect Timeline
                        </button>

                        {!isRerouted && s.recommendedReroute && (
                          <button
                            onClick={() => rerouteShipment(s.id)}
                            className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-[11px] flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                          >
                            <TrendingUp className="w-3 h-3" />
                            <span>Reroute (-{s.recommendedReroute.timeRecoveredMin}m)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-[#182030] mt-3">
            <button
              onClick={() => setActiveTab('shipments')}
              className="w-full py-2 rounded-lg bg-[#141b29] hover:bg-[#1a2336] text-slate-300 hover:text-white text-xs font-medium border border-[#222e44] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View all 1,284 shipments in dispatch table</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Hub Capacity Status */}
      <div className="rounded-xl bg-[#0e131d] border border-[#1b2434] p-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#182030] mb-3">
          <div>
            <h2 className="text-sm font-bold text-white">Hub Yard Capacity & Inbound Pressure</h2>
            <p className="text-xs text-slate-400">Real-time gate dwell time and storage utilization</p>
          </div>
          <span className="text-[11px] font-mono text-slate-400">10 Monitored Terminals</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {hubs.slice(0, 5).map(hub => {
            const pct = Math.round((hub.capacityCurrent / hub.capacityMax) * 100);
            const isHigh = pct >= 85;
            return (
              <div 
                key={hub.id} 
                className="p-3 rounded-lg bg-[#111724] border border-[#1b2436] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-white">{hub.code}</span>
                  <span className={`text-[10px] font-mono font-semibold ${
                    hub.status === 'critical' ? 'text-red-400' :
                    hub.status === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {pct}%
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 truncate">{hub.name}</div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      isHigh ? 'bg-amber-400' : 'bg-blue-500'
                    }`} 
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-[10px] font-mono text-slate-400 flex justify-between">
                  <span>{hub.activeShipments} active</span>
                  <span>{hub.inboundPerHour} in/hr</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
