import { useState } from 'react';
import { Award, Zap, DollarSign, TrendingUp, CheckCircle } from 'lucide-react';

interface BenchmarkItem {
  id: string;
  name: string;
  category: 'coding' | 'reasoning' | 'multimodal';
  description: string;
  scores: {
    gemini38: number;
    gpt4oMini: number;
    claudeHaiku: number;
    gemini15: number;
  };
  unit: string;
  higherIsBetter: boolean;
}

const BENCHMARKS: BenchmarkItem[] = [
  {
    id: 'swe-bench',
    name: 'SWE-bench Verified',
    category: 'coding',
    description: 'Autonomous resolution of real-world GitHub issues and multi-file codebases.',
    scores: {
      gemini38: 64.2,
      gpt4oMini: 41.6,
      claudeHaiku: 40.8,
      gemini15: 26.5,
    },
    unit: '%',
    higherIsBetter: true,
  },
  {
    id: 'math-500',
    name: 'MATH 500',
    category: 'reasoning',
    description: 'Challenging high school and Olympiad competition mathematics problems.',
    scores: {
      gemini38: 91.8,
      gpt4oMini: 82.0,
      claudeHaiku: 81.2,
      gemini15: 67.4,
    },
    unit: '%',
    higherIsBetter: true,
  },
  {
    id: 'gpqa',
    name: 'GPQA Diamond',
    category: 'reasoning',
    description: 'Graduate-level PhD physics, chemistry, and biology reasoning questions.',
    scores: {
      gemini38: 68.4,
      gpt4oMini: 40.2,
      claudeHaiku: 41.6,
      gemini15: 37.9,
    },
    unit: '%',
    higherIsBetter: true,
  },
  {
    id: 'mmlu-pro',
    name: 'MMLU-Pro',
    category: 'reasoning',
    description: 'Extensive multi-discipline reasoning benchmark across 14 specialized domains.',
    scores: {
      gemini38: 86.5,
      gpt4oMini: 73.2,
      claudeHaiku: 75.4,
      gemini15: 63.8,
    },
    unit: '%',
    higherIsBetter: true,
  },
  {
    id: 'humaneval',
    name: 'HumanEval',
    category: 'coding',
    description: 'Python zero-shot function synthesis and algorithmic test verification.',
    scores: {
      gemini38: 94.6,
      gpt4oMini: 87.2,
      claudeHaiku: 88.9,
      gemini15: 74.3,
    },
    unit: '%',
    higherIsBetter: true,
  },
  {
    id: 'mmmu',
    name: 'MMMU (Multimodal)',
    category: 'multimodal',
    description: 'Massive college-level multimodal understanding with complex diagrams.',
    scores: {
      gemini38: 72.1,
      gpt4oMini: 59.4,
      claudeHaiku: 50.2,
      gemini15: 56.1,
    },
    unit: '%',
    higherIsBetter: true,
  },
];

type CategoryFilter = 'all' | 'coding' | 'reasoning' | 'multimodal';
type MetricView = 'accuracy' | 'latency' | 'cost';

export function BenchmarkSuite() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [metricView, setMetricView] = useState<MetricView>('accuracy');

  const filteredBenchmarks = BENCHMARKS.filter(
    (b) => category === 'all' || b.category === category
  );

  return (
    <section id="benchmarks" className="relative py-24 border-t border-white/[0.06] bg-[#04060A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Rigorous Verified Evaluation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Verified Frontier Performance
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Gemini 3.8 Flash outperforms competitive tier models in agentic coding,
            mathematical reasoning, and PhD-level science while maintaining 4x higher throughput.
          </p>
        </div>

        {/* Metric Mode & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Benchmarks' },
              { id: 'coding', label: 'Coding & Agents' },
              { id: 'reasoning', label: 'Reasoning & Math' },
              { id: 'multimodal', label: 'Multimodal' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id as CategoryFilter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  category === f.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan/20'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Metric View Switcher */}
          <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
            <button
              type="button"
              onClick={() => setMetricView('accuracy')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                metricView === 'accuracy'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Benchmark Accuracy (%)</span>
            </button>

            <button
              type="button"
              onClick={() => setMetricView('latency')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                metricView === 'latency'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Latency (TTFT)</span>
            </button>

            <button
              type="button"
              onClick={() => setMetricView('cost')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                metricView === 'cost'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5" />
              <span>Cost per 1M Tokens</span>
            </button>
          </div>
        </div>

        {/* ACCURACY VIEW */}
        {metricView === 'accuracy' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredBenchmarks.map((bench) => {
              const maxScore = 100;
              return (
                <div
                  key={bench.id}
                  className="rounded-2xl bg-[#080D1A]/80 border border-white/[0.08] p-6 backdrop-blur-md relative overflow-hidden group hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-base font-bold text-white tracking-tight">
                        {bench.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {bench.description}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {bench.category}
                    </span>
                  </div>

                  {/* Benchmark Bar Stack */}
                  <div className="mt-6 space-y-3 font-mono text-xs">
                    {/* Gemini 3.8 Flash */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-cyan-300 font-semibold flex items-center gap-1">
                          Gemini 3.8 Flash <CheckCircle className="w-3 h-3 text-cyan-400" />
                        </span>
                        <span className="text-cyan-300 font-bold text-sm">
                          {bench.scores.gemini38}%
                        </span>
                      </div>
                      <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-cyan-500/30">
                        <div
                          style={{ width: `${(bench.scores.gemini38 / maxScore) * 100}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 shadow-glow-cyan"
                        />
                      </div>
                    </div>

                    {/* GPT-4o mini */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400">GPT-4o mini</span>
                        <span className="text-slate-400">{bench.scores.gpt4oMini}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(bench.scores.gpt4oMini / maxScore) * 100}%` }}
                          className="h-full rounded-full bg-slate-600"
                        />
                      </div>
                    </div>

                    {/* Claude 3.5 Haiku */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400">Claude 3.5 Haiku</span>
                        <span className="text-slate-400">{bench.scores.claudeHaiku}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(bench.scores.claudeHaiku / maxScore) * 100}%` }}
                          className="h-full rounded-full bg-slate-600"
                        />
                      </div>
                    </div>

                    {/* Gemini 1.5 Flash */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-400">Gemini 1.5 Flash</span>
                        <span className="text-slate-400">{bench.scores.gemini15}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${(bench.scores.gemini15 / maxScore) * 100}%` }}
                          className="h-full rounded-full bg-slate-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* LATENCY VIEW */}
        {metricView === 'latency' && (
          <div className="rounded-2xl bg-[#080D1A]/80 border border-white/[0.08] p-8 backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-2">
              Time-to-First-Token in milliseconds (Lower is better)
            </h3>
            <p className="text-sm text-slate-400 mb-8">
              Benchmarked across 1,000 parallel test requests streaming 256 input tokens on global edge endpoints.
            </p>

            <div className="space-y-6 max-w-2xl font-mono text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Gemini 3.8 Flash</span>
                  <span className="text-emerald-400 font-bold">98ms</span>
                </div>
                <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-cyan-500/40">
                  <div style={{ width: '28%' }} className="h-full rounded-full bg-emerald-400" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">GPT-4o mini</span>
                  <span className="text-slate-300">285ms</span>
                </div>
                <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div style={{ width: '70%' }} className="h-full rounded-full bg-slate-600" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-slate-400">Claude 3.5 Haiku</span>
                  <span className="text-slate-300">340ms</span>
                </div>
                <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div style={{ width: '85%' }} className="h-full rounded-full bg-slate-600" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COST VIEW */}
        {metricView === 'cost' && (
          <div className="rounded-2xl bg-[#080D1A]/80 border border-white/[0.08] p-8 backdrop-blur-md">
            <h3 className="text-xl font-bold text-white mb-2">
              Cost per 1M Output Tokens ($ USD)
            </h3>
            <p className="text-sm text-slate-400 mb-8">
              Breakthrough TPU v6e co-design enables up to 80% reduction in inference operational costs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-center">
              <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/30">
                <div className="text-xs text-cyan-300 mb-2 font-bold">Gemini 3.8 Flash</div>
                <div className="text-4xl font-extrabold text-cyan-400 mb-1">$0.30</div>
                <div className="text-xs text-slate-400">per 1M output tokens</div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-xs text-slate-400 mb-2">GPT-4o mini</div>
                <div className="text-4xl font-extrabold text-slate-300 mb-1">$0.60</div>
                <div className="text-xs text-slate-400">2x higher cost</div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-xs text-slate-400 mb-2">Claude 3.5 Haiku</div>
                <div className="text-4xl font-extrabold text-slate-300 mb-1">$1.25</div>
                <div className="text-xs text-slate-400">4.1x higher cost</div>
              </div>
            </div>
          </div>
        )}

        {/* Methodology Footer */}
        <div className="mt-8 text-center text-xs text-slate-400 font-mono">
          Evaluated under standardized zero-shot and few-shot test sets with greedy sampling (temperature=0.0).
        </div>
      </div>
    </section>
  );
}

export default BenchmarkSuite;
