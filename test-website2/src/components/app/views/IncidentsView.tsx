import React, { useState } from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { Incident } from '../../../types';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Truck, 
  MapPin, 
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const IncidentsView: React.FC = () => {
  const { 
    incidents, 
    shipments, 
    selectedIncident, 
    setSelectedIncident, 
    setSelectedShipment,
    mitigateIncident, 
    resetScenario 
  } = useOperations();

  // Active or selected incident
  const activeIncident = selectedIncident || incidents[0];

  const handleMitigate = (incId: string) => {
    mitigateIncident(incId);
  };

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1b2333]">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Incident Management</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Active disruptions, blast-radius calculation, and validated contingency mitigation actions.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-slate-400">
            Active: <strong className="text-red-400">{incidents.filter(i => i.status === 'active').length}</strong>
          </span>
        </div>
      </div>

      {/* Main Incident Layout: Left List + Right Detailed Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Incident Incident List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold px-1">
            Active Corridor Disruptions
          </div>

          {incidents.map(inc => {
            const isSelected = activeIncident?.id === inc.id;
            const isMitigated = inc.status === 'mitigated';

            return (
              <div
                key={inc.id}
                onClick={() => setSelectedIncident(inc)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#121826] border-blue-500 shadow-md'
                    : 'bg-[#0d121c] border-[#1a2233] hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isMitigated ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <ShieldAlert className={`w-4 h-4 shrink-0 ${inc.severity === 'critical' ? 'text-red-400 animate-pulse' : 'text-amber-400'}`} />
                    )}
                    <span className="text-xs font-bold text-white leading-tight">
                      {inc.title}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded uppercase font-semibold shrink-0 ${
                    isMitigated 
                      ? 'bg-emerald-500/20 text-emerald-300' 
                      : inc.severity === 'critical' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {isMitigated ? 'MITIGATED' : inc.severity}
                  </span>
                </div>

                <div className="text-[11px] text-slate-400 mt-2 line-clamp-2">
                  {inc.cause}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{inc.affectedShipmentCount} loads affected</span>
                  <span className="text-slate-300 font-semibold">€{inc.projectedCostEur.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 8 Cols: Detailed Blast Radius & Consequence Action Workspace */}
        {activeIncident && (
          <div className="lg:col-span-8 rounded-xl bg-[#0c101a] border border-[#1b2333] p-5 flex flex-col justify-between space-y-5">
            <div>
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[#182030]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded font-semibold ${
                      activeIncident.status === 'mitigated' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {activeIncident.status === 'mitigated' ? 'ACTION EXECUTED' : 'UNRESOLVED EXPOSURE'}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Reported {activeIncident.reportedTime} CET
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white mt-1.5">
                    {activeIncident.title}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{activeIncident.locationName}</span>
                  </div>
                </div>

                {activeIncident.status === 'mitigated' && (
                  <button
                    onClick={resetScenario}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Scenario</span>
                  </button>
                )}
              </div>

              {/* Blast Radius Numbers Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <div className="p-3 rounded-lg bg-[#111624] border border-[#1b2538]">
                  <div className="text-[10px] font-mono text-slate-400">AFFECTED FREIGHT</div>
                  <div className="text-xl font-bold font-mono text-white mt-0.5">
                    {activeIncident.affectedShipmentCount} shipments
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Direct corridor transit</div>
                </div>

                <div className="p-3 rounded-lg bg-[#111624] border border-[#1b2538]">
                  <div className="text-[10px] font-mono text-slate-400">AVG PROJECTED DELAY</div>
                  <div className={`text-xl font-bold font-mono mt-0.5 ${activeIncident.status === 'mitigated' ? 'text-emerald-400' : 'text-red-400'}`}>
                    +{activeIncident.projectedDelayAvgMin} minutes
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">
                    {activeIncident.status === 'mitigated' ? 'Recovered via bypass' : 'SLA breach at 30 min'}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#111624] border border-[#1b2538]">
                  <div className="text-[10px] font-mono text-slate-400">FINANCIAL EXPOSURE</div>
                  <div className={`text-xl font-bold font-mono mt-0.5 ${activeIncident.status === 'mitigated' ? 'text-emerald-400' : 'text-slate-200'}`}>
                    €{activeIncident.projectedCostEur.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Late delivery contractual penalties</div>
                </div>
              </div>

              {/* Root Cause Details */}
              <div className="p-3.5 rounded-lg bg-[#111624] border border-[#1b2538] mt-4 text-xs">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Detected Root Cause & Telemetry Evidence
                </div>
                <p className="text-slate-200 text-xs mt-1.5 leading-relaxed">
                  {activeIncident.cause}
                </p>
              </div>

              {/* Affected Shipments Quick List */}
              <div className="mt-4">
                <div className="text-xs font-bold text-slate-200 mb-2">
                  Highest-Exposure Shipments in Corridor
                </div>
                <div className="space-y-2">
                  {shipments.filter(s => activeIncident.affectedShipmentIds.includes(s.id) || s.code === 'VX-482' || s.code === 'VX-204').map(s => (
                    <div 
                      key={s.id}
                      onClick={() => setSelectedShipment(s)}
                      className="p-2.5 rounded-lg bg-[#111624] border border-[#1b2538] hover:border-slate-600 flex items-center justify-between text-xs cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono font-bold text-white">{s.code}</span>
                        <span className="text-slate-400">{s.cargo}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono">
                        <span className={s.status === 'delayed' ? 'text-red-400' : 'text-emerald-400'}>
                          {s.status === 'delayed' ? `+${s.delayMinutes}m` : s.status}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Timeline Log */}
              <div className="mt-4 pt-3 border-t border-[#182030]">
                <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Incident Chronology</span>
                </div>
                <div className="space-y-2 pl-2 border-l border-slate-800 text-xs">
                  {activeIncident.timeline.map((item, idx) => (
                    <div key={idx} className="relative pl-3">
                      <div className="absolute -left-[13px] top-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="font-mono text-[11px] text-slate-400 mr-2">{item.time}</span>
                      <span className="text-slate-300">{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Consequence Actions Area (Specific, Real Actions) */}
            <div className="p-4 rounded-xl bg-[#111624] border border-[#1e273a] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-bold text-white">Recommended Response Protocol</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 font-bold">
                  +{activeIncident.recommendation.recoveryMinutes} MIN AVG RECOVERY
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeIncident.recommendation.description}
              </p>

              {activeIncident.status === 'active' ? (
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {/* Action 1: Specific Consequence Button */}
                  <button
                    onClick={() => handleMitigate(activeIncident.id)}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium text-xs shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>{activeIncident.recommendation.actionLabel}</span>
                  </button>

                  {/* Action 2: Hold outbound */}
                  <button
                    onClick={() => handleMitigate(activeIncident.id)}
                    className="py-2.5 px-3 rounded-lg bg-[#141d2e] hover:bg-[#1a253a] text-slate-300 hover:text-white text-xs font-medium border border-[#222e44] transition-colors"
                  >
                    Hold outbound departures
                  </button>

                  {/* Action 3: Notify customers */}
                  <button
                    onClick={() => handleMitigate(activeIncident.id)}
                    className="py-2.5 px-3 rounded-lg bg-[#141d2e] hover:bg-[#1a253a] text-slate-300 hover:text-white text-xs font-medium border border-[#222e44] transition-colors"
                  >
                    Notify affected customers
                  </button>
                </div>
              ) : (
                <div className="pt-2 flex items-center gap-2 text-emerald-400 text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mitigation applied successfully. 14 freight units rerouted and telemetry verified.</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
