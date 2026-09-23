import React, { useState } from 'react';
import { useOperations } from '../../context/OperationalContext';
import { Check, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const PricingCalculator: React.FC = () => {
  const { setCurrentMode, setActiveTab } = useOperations();
  const [assetCount, setAssetCount] = useState<number>(2500);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  // Dynamic pricing calculation based on tracked assets
  const discount = billingCycle === 'annual' ? 0.8 : 1.0;
  const baseRegionalPrice = Math.round(950 + (assetCount * 0.42 * discount));
  const baseIntermodalPrice = Math.round(2400 + (assetCount * 0.78 * discount));

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#161c28]">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
          Transparent Network Capacity Pricing
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
          Priced by active physical assets, not per-seat taxes.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-400">
          Unrestricted dispatcher seats across your organization. Choose your network tier and scale dynamically as freight volume changes.
        </p>

        {/* Billing Toggle */}
        <div className="mt-6 inline-flex items-center p-1 rounded-lg bg-[#0e1422] border border-[#1d273a] text-xs font-medium">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              billingCycle === 'monthly' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Monthly billing
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-3 py-1.5 rounded-md transition-colors flex items-center gap-1 ${
              billingCycle === 'annual' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Annual billing</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1 rounded font-mono font-normal">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Asset Volume Slider */}
      <div className="mt-10 max-w-xl mx-auto p-5 rounded-xl bg-[#0d121c] border border-[#1a2233]">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400 font-medium">Active Tracked Assets / Month</span>
          <span className="font-mono text-sm font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded">
            {assetCount.toLocaleString()} units
          </span>
        </div>
        <input
          type="range"
          min="500"
          max="20000"
          step="500"
          value={assetCount}
          onChange={(e) => setAssetCount(Number(e.target.value))}
          className="w-full mt-3 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          aria-label="Active Tracked Assets per month"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
          <span>500 assets</span>
          <span>10,000 assets</span>
          <span>20,000+ assets</span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {/* Tier 1: Regional Network */}
        <div className="p-6 rounded-xl bg-[#0b0e17] border border-[#1a2233] flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono uppercase text-slate-400">REGIONAL NETWORK</div>
            <h3 className="text-xl font-bold text-white mt-1">Direct Fleet</h3>
            <p className="text-xs text-slate-400 mt-2">
              For dedicated regional road fleets managing cross-dock corridors and terminal queues.
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">€{baseRegionalPrice.toLocaleString()}</span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>

            <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Up to 4 distribution hubs</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>5-second GPS telemetry refresh</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Single-shipment corridor rerouting</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Unlimited dispatcher logins</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => {
              setActiveTab('overview');
              setCurrentMode('app');
            }}
            className="w-full mt-8 py-2.5 rounded-lg bg-[#141b29] hover:bg-[#1a2438] text-slate-200 text-xs font-semibold border border-[#222e46] transition-colors cursor-pointer"
          >
            Start 14-day regional trial
          </button>
        </div>

        {/* Tier 2: Intermodal Core (Highlighted) */}
        <div className="p-6 rounded-xl bg-[#0e1422] border-2 border-blue-500/60 shadow-glow-blue flex flex-col justify-between relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-mono uppercase font-bold px-3 py-0.5 rounded-full">
            RECOMMENDED FOR FREIGHT FORWARDERS
          </div>

          <div>
            <div className="text-xs font-mono uppercase text-blue-400">MULTI-MODAL PLATFORM</div>
            <h3 className="text-xl font-bold text-white mt-1">Intermodal Core</h3>
            <p className="text-xs text-slate-400 mt-2">
              For logistics networks combining road freight, rail links, container terminals, and barge corridors.
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">€{baseIntermodalPrice.toLocaleString()}</span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>

            <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="font-medium">Unlimited hub & terminal nodes</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Sub-second telemetry ingestion</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-blue-300 font-medium">Deterministic Network Replay (90 days)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Automated multi-load blast radius mitigation</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Webhooks & REST dispatch API</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => {
              setActiveTab('network');
              setCurrentMode('app');
            }}
            className="w-full mt-8 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-glow-blue transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Deploy Intermodal Core</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Tier 3: Global Grid */}
        <div className="p-6 rounded-xl bg-[#0b0e17] border border-[#1a2233] flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono uppercase text-slate-400">GLOBAL INFRASTRUCTURE</div>
            <h3 className="text-xl font-bold text-white mt-1">Global Grid</h3>
            <p className="text-xs text-slate-400 mt-2">
              For multinational operators requiring dedicated simulation sandboxes, SAP TMS integration, and custom GIS layers.
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white font-mono">Custom</span>
              <span className="text-xs text-slate-400">/ SLA-backed contract</span>
            </div>

            <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Full What-If Scenario Simulation engine</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Dedicated private VPC tenant</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>99.99% uptime guarantee with financial credit</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>24/7 dedicated network operations engineer</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => {
              setActiveTab('analytics');
              setCurrentMode('app');
            }}
            className="w-full mt-8 py-2.5 rounded-lg bg-[#141b29] hover:bg-[#1a2438] text-slate-200 text-xs font-semibold border border-[#222e46] transition-colors cursor-pointer"
          >
            Contact enterprise architecture
          </button>
        </div>
      </div>
    </section>
  );
};
