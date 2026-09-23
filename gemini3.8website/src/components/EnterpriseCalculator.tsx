import { useState } from 'react';
import { ShieldCheck, Lock, Activity, Search, CheckCircle, TrendingDown, DollarSign, Calculator } from 'lucide-react';

export function EnterpriseCalculator() {
  const [dailyRequests, setDailyRequests] = useState<number>(500000);
  const [tokensPerRequest, setTokensPerRequest] = useState<number>(1500);

  // Pricing constants (per 1,000,000 tokens)
  // Assume 75% input, 25% output
  const GEMINI_INPUT_RATE = 0.075;
  const GEMINI_OUTPUT_RATE = 0.30;

  // Typical alternative model in similar tier ($0.15 in, $0.60 out)
  const COMPETITOR_INPUT_RATE = 0.20;
  const COMPETITOR_OUTPUT_RATE = 0.80;

  const monthlyRequests = dailyRequests * 30;
  const monthlyTokens = monthlyRequests * tokensPerRequest;
  const monthlyTokensMillions = monthlyTokens / 1_000_000;

  const inputTokensMillions = monthlyTokensMillions * 0.75;
  const outputTokensMillions = monthlyTokensMillions * 0.25;

  const geminiCost = Math.round(
    inputTokensMillions * GEMINI_INPUT_RATE + outputTokensMillions * GEMINI_OUTPUT_RATE
  );

  const competitorCost = Math.round(
    inputTokensMillions * COMPETITOR_INPUT_RATE + outputTokensMillions * COMPETITOR_OUTPUT_RATE
  );

  const monthlySavings = Math.max(0, competitorCost - geminiCost);
  const savingsPercent = competitorCost > 0 ? Math.round((monthlySavings / competitorCost) * 100) : 0;

  const securityPillars = [
    {
      title: 'Zero Data Retention',
      description: 'Customer payloads are never cached to disk or used for downstream foundation model training.',
      icon: ShieldCheck,
      badge: 'Zero Log Retention',
    },
    {
      title: 'Confidential Computing',
      description: 'Hardware-encrypted memory enclaves with Customer-Managed Encryption Keys (CMEK) via Google Cloud KMS.',
      icon: Lock,
      badge: 'VPC-SC Enforced',
    },
    {
      title: '99.99% SLA Uptime',
      description: 'Fault-tolerant active-active routing over global TPU v6e mesh across 35+ Google Cloud regions.',
      icon: Activity,
      badge: 'High Availability',
    },
    {
      title: 'Real-Time Factual Grounding',
      description: 'Direct integration with Google Search index for verifiable source citations and hallucination mitigation.',
      icon: Search,
      badge: 'Grounded Output',
    },
  ];

  return (
    <section id="enterprise" className="relative py-24 border-t border-white/[0.06] bg-[#04060A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>ROI & Enterprise Reliability</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Enterprise Security & Cloud Economics
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Designed for mission-critical production workloads requiring strict compliance,
            zero data retention, and industry-redefining unit economics.
          </p>
        </div>

        {/* ROI Calculator Card */}
        <div className="rounded-3xl bg-[#080D1A]/90 border border-white/[0.08] p-6 sm:p-10 backdrop-blur-xl mb-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Sliders Input Column */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="daily-req-slider" className="text-sm font-semibold text-white">
                    Daily API Requests
                  </label>
                  <span className="font-mono text-cyan-300 text-sm font-bold px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {dailyRequests.toLocaleString()} req/day
                  </span>
                </div>
                <input
                  id="daily-req-slider"
                  type="range"
                  min="10000"
                  max="5000000"
                  step="10000"
                  value={dailyRequests}
                  onChange={(e) => setDailyRequests(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1.5">
                  <span>10K</span>
                  <span>1M</span>
                  <span>5M req/day</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="tokens-slider" className="text-sm font-semibold text-white">
                    Average Tokens per Request
                  </label>
                  <span className="font-mono text-cyan-300 text-sm font-bold px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {tokensPerRequest.toLocaleString()} tokens
                  </span>
                </div>
                <input
                  id="tokens-slider"
                  type="range"
                  min="256"
                  max="8192"
                  step="128"
                  value={tokensPerRequest}
                  onChange={(e) => setTokensPerRequest(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-1.5">
                  <span>256</span>
                  <span>2,048</span>
                  <span>8,192 tokens</span>
                </div>
              </div>

              {/* Monthly Volume Telemetry */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Total Monthly Throughput:</span>
                <span className="text-white font-bold text-sm">
                  {monthlyTokensMillions.toFixed(1)}M Tokens / mo
                </span>
              </div>
            </div>

            {/* Savings & Comparison Display Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0B132B]/90 via-[#070D1F]/90 to-[#04060E]/90 border border-cyan-500/30 relative overflow-hidden">
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                Estimated Monthly Savings
              </div>

              <div className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400 mb-2">
                ${monthlySavings.toLocaleString()}
                <span className="text-xs font-mono text-emerald-400 font-normal ml-2">
                  / month ({savingsPercent}% saved)
                </span>
              </div>

              <p className="text-xs text-slate-400 mb-6">
                Compared to alternative market models with identical prompt and output token volumes.
              </p>

              {/* Cost Split Comparison Bars */}
              <div className="space-y-4 font-mono text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-cyan-300 font-semibold flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
                      Gemini 3.8 Flash
                    </span>
                    <span className="text-white font-bold">
                      ${geminiCost.toLocaleString()} / mo
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-cyan-500/40">
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(8, (geminiCost / (competitorCost || 1)) * 100))}%`,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-glow-cyan"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Alternative Frontier Models</span>
                    <span className="text-slate-300 font-semibold">
                      ${competitorCost.toLocaleString()} / mo
                    </span>
                  </div>
                  <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                    <div style={{ width: '100%' }} className="h-full rounded-full bg-slate-700" />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs font-mono text-emerald-400">
                <TrendingDown className="w-4 h-4" />
                <span>Annualized projected savings: ${(monthlySavings * 12).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Enterprise Security & Architecture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {securityPillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-[#080D1A]/80 border border-white/[0.08] hover:border-emerald-500/30 transition-all backdrop-blur-md group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-white/[0.04] text-slate-400 border border-white/10">
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-2 tracking-tight">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Compliance Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>SOC 2 Type II</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>ISO 27001</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>HIPAA Ready</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>FedRAMP Moderate</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>GDPR & CCPA Compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnterpriseCalculator;
