import React, { useState } from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { 
  SlidersHorizontal, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  ShieldAlert, 
  Play,
  RotateCcw
} from 'lucide-react';

interface SimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SimulationModal: React.FC<SimulationModalProps> = ({ isOpen, onClose }) => {
  const { 
    simulation, 
    startSimulation, 
    applySimulationMitigation, 
    exitSimulation,
    setActiveTab 
  } = useOperations();

  const [selectedScenario, setSelectedScenario] = useState<'hub_offline' | 'corridor_closure'>('hub_offline');

  if (!isOpen && !simulation.isActive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="w-full max-w-2xl rounded-xl bg-[#0d121c] border border-[#222e44] shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1b2333] flex items-center justify-between bg-[#0a0e17]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Scenario Simulation Engine</h3>
              <p className="text-[11px] text-slate-400">Stress-test node failures and corridor closures</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {!simulation.isActive ? (
            <>
              <div>
                <label className="text-xs font-semibold text-slate-300">Select Disruption Scenario</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <div
                    onClick={() => setSelectedScenario('hub_offline')}
                    className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                      selectedScenario === 'hub_offline'
                        ? 'border-blue-500 bg-blue-950/20 text-white'
                        : 'border-[#1e273a] bg-[#111724] text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="font-semibold text-xs text-slate-100 flex items-center justify-between">
                      <span>Rotterdam Hub Total Outage</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-red-500/20 text-red-400">High Risk</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                      Models total crane system power loss at Rotterdam Gateway. Disables 342 active outbound truck & barge dispatches.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedScenario('corridor_closure')}
                    className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                      selectedScenario === 'corridor_closure'
                        ? 'border-blue-500 bg-blue-950/20 text-white'
                        : 'border-[#1e273a] bg-[#111724] text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <div className="font-semibold text-xs text-slate-100 flex items-center justify-between">
                      <span>Rhine Rail Corridor Strike</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">Medium Risk</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                      Simulates 48-hour freight rail dispatch suspension between Antwerp, Düsseldorf, and Frankfurt nodes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Forecast Card */}
              <div className="p-4 rounded-lg bg-[#111724] border border-[#1e273a] text-xs">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Predicted Baseline Impact
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-2 bg-slate-900/60 rounded">
                    <div className="text-slate-400 text-[10px]">AFFECTED FLOWS</div>
                    <div className="text-base font-bold font-mono text-red-400 mt-0.5">
                      {selectedScenario === 'hub_offline' ? '342 loads' : '188 loads'}
                    </div>
                  </div>
                  <div className="p-2 bg-slate-900/60 rounded">
                    <div className="text-slate-400 text-[10px]">AVG DELAY</div>
                    <div className="text-base font-bold font-mono text-amber-400 mt-0.5">
                      {selectedScenario === 'hub_offline' ? '+142 min' : '+84 min'}
                    </div>
                  </div>
                  <div className="p-2 bg-slate-900/60 rounded">
                    <div className="text-slate-400 text-[10px]">EST. SLA PENALTY</div>
                    <div className="text-base font-bold font-mono text-slate-200 mt-0.5">
                      {selectedScenario === 'hub_offline' ? '€89,400' : '€52,100'}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Active Simulation State: Before -> Disruption -> Impact -> Recommended Response */
            <div className="space-y-4 text-xs">
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-amber-200 font-semibold">
                    Simulating: {simulation.affectedHubName} Disruption
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                  ACTIVE EXPERIMENT
                </span>
              </div>

              {/* Impact progression */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded bg-[#111724] border border-[#1e273a]">
                  <div className="text-[10px] text-slate-400 font-mono">1. DISRUPTED VOLUMES</div>
                  <div className="text-lg font-bold font-mono text-red-400 mt-1">
                    {simulation.divertedFlows} shipments
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">Halted at gateway entry</div>
                </div>

                <div className="p-3 rounded bg-[#111724] border border-[#1e273a]">
                  <div className="text-[10px] text-slate-400 font-mono">2. PROJECTED DELAYS</div>
                  <div className={`text-lg font-bold font-mono mt-1 ${simulation.mitigationApplied ? 'text-emerald-400' : 'text-amber-400'}`}>
                    +{simulation.projectedDelays} min avg
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {simulation.mitigationApplied ? 'Recovered via Antwerp' : 'Without dynamic rerouting'}
                  </div>
                </div>

                <div className="p-3 rounded bg-[#111724] border border-[#1e273a]">
                  <div className="text-[10px] text-slate-400 font-mono">3. FINANCIAL EXPOSURE</div>
                  <div className={`text-lg font-bold font-mono mt-1 ${simulation.mitigationApplied ? 'text-emerald-400' : 'text-slate-200'}`}>
                    €{simulation.projectedCost.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {simulation.mitigationApplied ? '€60,800 saved' : 'SLA breach liability'}
                  </div>
                </div>
              </div>

              {/* Recommended Response Box */}
              <div className="p-3.5 rounded-lg bg-[#0e172a] border border-blue-500/40">
                <div className="flex items-center justify-between text-blue-300 font-semibold text-xs">
                  <span>Calculated Mitigation Plan</span>
                  <span className="text-[10px] font-mono text-emerald-400">72% RECOVERY RATE</span>
                </div>
                <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
                  Automatically divert 246 inbound containers to Antwerp Scheldt Depot (capacity headroom: 580 TEU) and reroute high-priority pharma loads via Frankfurt rail trunk.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-3.5 border-t border-[#1b2333] bg-[#0a0e17] flex items-center justify-between">
          {!simulation.isActive ? (
            <>
              <button
                onClick={onClose}
                className="px-3.5 py-1.5 rounded text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  startSimulation(selectedScenario);
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-glow-blue flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Execute Simulation</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  exitSimulation();
                  onClose();
                }}
                className="px-3.5 py-1.5 rounded text-xs text-slate-400 hover:text-white flex items-center gap-1.5"
              >
                <RotateCcw className="w-3 h-3" />
                <span>End Simulation</span>
              </button>
              <div className="flex items-center gap-2">
                {!simulation.mitigationApplied ? (
                  <button
                    onClick={applySimulationMitigation}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Apply Recommended Mitigation</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onClose();
                      setActiveTab('network');
                    }}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5"
                  >
                    <span>Inspect On Network Map</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
