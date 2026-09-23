import React, { useState } from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  ShieldAlert, 
  Truck, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { hubs, shipments, metrics } = useOperations();
  const [timeWindow, setTimeWindow] = useState<'24h' | '7d' | '30d'>('7d');

  // SLA trend data points (hourly or daily)
  const slaTrend = [
    { label: 'Mon', onTime: 98.4, target: 95.0 },
    { label: 'Tue', onTime: 97.9, target: 95.0 },
    { label: 'Wed', onTime: 98.6, target: 95.0 },
    { label: 'Thu', onTime: 96.2, target: 95.0 },
    { label: 'Fri', onTime: 95.8, target: 95.0 },
    { label: 'Sat', onTime: 99.1, target: 95.0 },
    { label: 'Sun', onTime: metrics.onTimeRate, target: 95.0 }
  ];

  // Root causes decomposition
  const delayCauses = [
    { cause: 'Infrastructure & Highway Repairs', pct: 44, color: '#ef4444', count: 18 },
    { cause: 'Adverse Weather Corridors', pct: 26, color: '#f59e0b', count: 11 },
    { cause: 'Terminal Craneway & Yard Congestion', pct: 20, color: '#3b82f6', count: 8 },
    { cause: 'Cross-Border Customs Processing', pct: 10, color: '#8b5cf6', count: 4 }
  ];

  // Carrier performance breakdown
  const carrierRankings = [
    { name: 'DB Schenker Rail', onTimePct: 99.2, loads: 312, avgDelayMin: 4 },
    { name: 'Kühne+Nagel Express', onTimePct: 98.5, loads: 284, avgDelayMin: 8 },
    { name: 'Danser Barge Line', onTimePct: 97.8, loads: 145, avgDelayMin: 12 },
    { name: 'TransEuro Logistics', onTimePct: 94.1, loads: 420, avgDelayMin: 28 },
    { name: 'Geodis European Line', onTimePct: 95.6, loads: 198, avgDelayMin: 16 }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header with Time Window Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#1b2333]">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Operational Analytics</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            SLA attainment, corridor delay decomposition, and terminal dwell efficiency.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-[#0e131e] border border-[#1d273a] p-0.5 text-xs font-medium">
            {(['24h', '7d', '30d'] as const).map(w => (
              <button
                key={w}
                onClick={() => setTimeWindow(w)}
                className={`px-3 py-1 rounded font-mono uppercase transition-colors ${
                  timeWindow === w ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Overview Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#0d121c] border border-[#1b2538]">
          <span className="text-xs text-slate-400">Mean Fleet Transit Punctuality</span>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-2">
            {metrics.onTimeRate.toFixed(1)}%
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+1.4% above SLA baseline</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d121c] border border-[#1b2538]">
          <span className="text-xs text-slate-400">Average Terminal Dwell Time</span>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-2">
            {metrics.avgDwellMinutes}m
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>-6.2 min from last week</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d121c] border border-[#1b2538]">
          <span className="text-xs text-slate-400">Average Reroute Recovery</span>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-2">
            31.5m
          </div>
          <div className="flex items-center gap-1 text-[11px] text-blue-400 font-mono mt-1">
            <span>92% SLA preservation</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0d121c] border border-[#1b2538]">
          <span className="text-xs text-slate-400">Monthly Avoided Penalties</span>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono mt-2">
            €1.48M
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono mt-1">
            <span>Validated across 14,800 loads</span>
          </div>
        </div>
      </div>

      {/* Main Charts: 1. SLA Performance Trend (SVG Area/Line) + 2. Delay Cause Decomposition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: SLA Compliance Chart */}
        <div className="lg:col-span-7 rounded-xl bg-[#0d121c] border border-[#1b2538] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#182030]">
              <div>
                <h2 className="text-sm font-bold text-white">On-Time SLA Attainment Trend</h2>
                <p className="text-xs text-slate-400">Comparison against 95.0% contractual agreement</p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                Weekly Mean: 97.4%
              </span>
            </div>

            {/* SVG Line Chart */}
            <div className="mt-6 h-48 w-full relative">
              <svg viewBox="0 0 500 160" className="w-full h-full overflow-visible">
                {/* Horizontal Guide Lines */}
                <line x1="30" y1="20" x2="490" y2="20" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="30" y1="80" x2="490" y2="80" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />
                <line x1="30" y1="140" x2="490" y2="140" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />

                <text x="5" y="24" fill="#64748b" fontSize="10" fontFamily="'JetBrains Mono', monospace">100%</text>
                <text x="12" y="84" fill="#64748b" fontSize="10" fontFamily="'JetBrains Mono', monospace">95%</text>
                <text x="12" y="144" fill="#64748b" fontSize="10" fontFamily="'JetBrains Mono', monospace">90%</text>

                {/* Target 95% SLA baseline line */}
                <line x1="30" y1="80" x2="490" y2="80" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="4,4" strokeOpacity="0.8" />

                {/* Plot actual points: 100% is y=20, 90% is y=140. Scale: 1% = 12px */}
                {/* y = 20 + (100 - onTime) * 12 */}
                {(() => {
                  const points = slaTrend.map((d, i) => {
                    const x = 50 + i * ((470 - 50) / (slaTrend.length - 1));
                    const y = 20 + (100 - d.onTime) * 12;
                    return { x, y, label: d.label, val: d.onTime };
                  });

                  const dPath = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
                  const dArea = `${dPath} L ${points[points.length - 1].x} 150 L ${points[0].x} 150 Z`;

                  return (
                    <>
                      {/* Area gradient underlay */}
                      <defs>
                        <linearGradient id="slaGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path d={dArea} fill="url(#slaGradient)" />

                      {/* Main Line */}
                      <path d={dPath} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />

                      {/* Data markers */}
                      {points.map((p, idx) => (
                        <g key={idx} className="group cursor-pointer">
                          <circle cx={p.x} cy={p.y} r="4" fill="#090b10" stroke="#3b82f6" strokeWidth="2" />
                          <text x={p.x} y="156" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="'JetBrains Mono', monospace">
                            {p.label}
                          </text>
                          {/* Value tag */}
                          <text x={p.x} y={p.y - 8} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="'JetBrains Mono', monospace">
                            {p.val.toFixed(1)}%
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="pt-3 border-t border-[#182030] mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-blue-500 inline-block" />
              <span>Realized Network SLA</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block" />
              <span>Contractual Threshold (95.0%)</span>
            </span>
          </div>
        </div>

        {/* Right 5 Cols: Delay Causes Decomposition */}
        <div className="lg:col-span-5 rounded-xl bg-[#0d121c] border border-[#1b2538] p-5 flex flex-col justify-between">
          <div>
            <div className="pb-3 border-b border-[#182030]">
              <h2 className="text-sm font-bold text-white">Delay Cause Decomposition</h2>
              <p className="text-xs text-slate-400">Root-cause classification of active exceptions</p>
            </div>

            <div className="mt-4 space-y-3.5">
              {delayCauses.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-200 font-medium">{item.cause}</span>
                    <span className="font-mono font-bold text-white">{item.pct}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500" 
                      style={{ width: `${item.pct}%`, backgroundColor: item.color }} 
                    />
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 flex justify-between">
                    <span>{item.count} corridor alerts</span>
                    <span>Classified via telemetry</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-[#111724] border border-[#1b2538] text-[11px] text-slate-400 leading-relaxed">
            <strong className="text-slate-200">Key Finding:</strong> 44% of delay minutes originate from highway repair bottlenecks near border gateways. Dynamic bypass routing recovers an average of 31 minutes per shipment.
          </div>
        </div>
      </div>

      {/* Bottom Row: Carrier Scorecards Table */}
      <div className="rounded-xl bg-[#0d121c] border border-[#1b2538] p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#182030] mb-4">
          <div>
            <h2 className="text-sm font-bold text-white">Carrier Performance & Punctuality Ranking</h2>
            <p className="text-xs text-slate-400">Weekly audit of contractual SLA adherence across fleet operators</p>
          </div>
          <span className="text-[11px] font-mono text-slate-400">5 Primary Fleet Partners</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#182030] text-slate-400 font-mono text-[11px] uppercase">
                <th className="py-2.5 px-3">Carrier</th>
                <th className="py-2.5 px-3">Active Loads</th>
                <th className="py-2.5 px-3">On-Time SLA</th>
                <th className="py-2.5 px-3">Avg Delay</th>
                <th className="py-2.5 px-3">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141b2b]">
              {carrierRankings.map((c, idx) => (
                <tr key={idx} className="hover:bg-[#121826] transition-colors">
                  <td className="py-3 px-3 font-semibold text-slate-200">{c.name}</td>
                  <td className="py-3 px-3 font-mono text-slate-300">{c.loads}</td>
                  <td className="py-3 px-3 font-mono font-bold text-white">{c.onTimePct}%</td>
                  <td className="py-3 px-3 font-mono text-slate-400">{c.avgDelayMin} min</td>
                  <td className="py-3 px-3">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold uppercase ${
                      c.onTimePct >= 98 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      c.onTimePct >= 95 ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {c.onTimePct >= 98 ? 'Preferred' : c.onTimePct >= 95 ? 'Compliant' : 'Review Required'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
