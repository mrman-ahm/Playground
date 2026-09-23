import { Sparkles, ArrowRight, Zap, Cpu, Clock, Coins, ShieldCheck, Activity } from 'lucide-react';

export function Hero() {
  const telemetry = [
    {
      label: 'Time-to-First-Token (TTFT)',
      value: '98ms',
      detail: 'Ultra-low latency inference',
      icon: Clock,
      glow: 'from-cyan-500/20 to-blue-500/0',
      badge: 'Sub-100ms',
    },
    {
      label: 'Sustained Generation Speed',
      value: '265 tok/s',
      detail: 'TPU v6e accelerated throughput',
      icon: Zap,
      glow: 'from-blue-500/20 to-indigo-500/0',
      badge: '4.8x faster',
    },
    {
      label: 'Native Context Window',
      value: '1,048,576',
      detail: 'Audio, 4K video, code & docs',
      icon: Cpu,
      glow: 'from-violet-500/20 to-purple-500/0',
      badge: '1M Tokens',
    },
    {
      label: 'Per 1M Input Tokens',
      value: '$0.075',
      detail: '$0.30 / 1M output tokens',
      icon: Coins,
      glow: 'from-emerald-500/20 to-teal-500/0',
      badge: '10x Savings',
    },
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Radiant ambient glow behind hero */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-cyan-600/15 via-blue-600/15 to-violet-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Release status pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-8 hover:border-cyan-500/40 transition-colors cursor-default">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-xs font-medium text-slate-300 tracking-wide">
              Google DeepMind · Official Frontier Release
            </span>
            <span className="text-white/20">|</span>
            <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">
              Production Ready <Sparkles className="w-3 h-3" />
            </span>
          </div>

          {/* Monumental Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
            Sub-100ms Intelligence. <br />
            <span className="text-gradient-deepmind">
              Frontier Reasoning at Flash Velocity.
            </span>
          </h1>

          {/* Subtitle / Positioning */}
          <p className="text-lg sm:text-xl text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
            Engineered from silicon to weights for real-time agentic workflows,
            million-token context streaming, and multimodal synthesis—at 1/10th
            the cost of legacy frontier models.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="https://aistudio.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-black bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 hover:from-cyan-300 hover:to-sky-200 transition-all duration-200 shadow-glow-cyan flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-slate-900 group-hover:rotate-12 transition-transform" />
              <span>Start Building with 3.8 Flash</span>
              <ArrowRight className="w-4 h-4 text-slate-900 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#speed-lab"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-medium text-sm text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Run Live Speed Test</span>
            </a>
          </div>

          {/* Live System Notice */}
          <div className="flex items-center justify-center gap-6 text-xs text-slate-400 font-mono mb-12">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero Data Retention Enabled</span>
            </div>
            <div className="hidden sm:inline text-white/20">·</div>
            <div className="hidden sm:flex items-center gap-1.5">
              <span>Globally Distributed TPU v6e Pods</span>
            </div>
            <div className="hidden md:inline text-white/20">·</div>
            <div className="hidden md:flex items-center gap-1.5 text-cyan-400/90">
              <span>99.99% Uptime SLA</span>
            </div>
          </div>
        </div>

        {/* 4-Metric Live Telemetry Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {telemetry.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="relative group rounded-2xl bg-[#080D1A]/80 border border-white/[0.08] hover:border-cyan-500/40 p-5 transition-all duration-300 hover:-translate-y-1 overflow-hidden backdrop-blur-md"
              >
                {/* Subtle top glow line */}
                <div
                  className={`absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-b ${item.glow} blur-2xl rounded-full group-hover:opacity-100 opacity-60 transition-opacity`}
                />

                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium tracking-wide uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {item.badge}
                  </span>
                </div>

                <div className="text-3xl font-extrabold text-white tracking-tight font-mono mb-1">
                  {item.value}
                </div>

                <div className="text-xs font-semibold text-slate-300 mb-1">
                  {item.label}
                </div>

                <div className="text-[11px] text-slate-400 font-normal">
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Hero;
