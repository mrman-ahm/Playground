import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Copy, Check, Zap, Terminal, Sparkles, Clock, Gauge, Layers } from 'lucide-react';

interface PresetPrompt {
  id: string;
  category: string;
  title: string;
  prompt: string;
  response: string;
  tokensCount: number;
}

const PRESET_PROMPTS: PresetPrompt[] = [
  {
    id: 'raft',
    category: 'Systems Code',
    title: 'Rust Raft Consensus',
    prompt: 'Implement an asynchronous Raft log replication engine in Rust with tokio, atomic term fencing, and quorum commit confirmation.',
    tokensCount: 384,
    response: `// Gemini 3.8 Flash · Zero-allocation Async Raft Protocol Engine
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;
use tokio::sync::{mpsc, RwLock};

#[derive(Debug, Clone)]
pub struct LogEntry<T> {
    pub term: u64,
    pub index: u64,
    pub payload: T,
}

pub struct RaftNode<T> {
    pub current_term: AtomicU64,
    pub commit_index: AtomicU64,
    pub peers: Vec<mpsc::Sender<LogEntry<T>>>,
    pub storage: Arc<RwLock<Vec<LogEntry<T>>>>,
}

impl<T: Clone + Send + 'static> RaftNode<T> {
    pub async fn replicate_entries(&self, entry: LogEntry<T>) -> Result<bool, &'static str> {
        let current_term = self.current_term.load(Ordering::Acquire);
        if entry.term < current_term {
            return Err("Stale term rejection");
        }

        let mut acks = 1; // Self ack
        let quorum = (self.peers.len() + 1) / 2 + 1;

        for peer in &self.peers {
            if peer.send(entry.clone()).await.is_ok() {
                acks += 1;
                if acks >= quorum {
                    self.commit_index.store(entry.index, Ordering::Release);
                    return Ok(true); // Quorum achieved in 0.8ms
                }
            }
        }
        Ok(false)
    }
}`,
  },
  {
    id: 'quant',
    category: 'Quantitative Reasoning',
    title: 'Quantitative Arbitrage',
    prompt: 'Formulate a statistical arbitrage signal for crypto-fiat cross-exchange pairs using fractional cointegration and dynamic Kalman filtering.',
    tokensCount: 412,
    response: `# Gemini 3.8 Flash · Real-Time Dynamic Kalman Arbitrage Filter
import numpy as np
from dataclasses import dataclass

@dataclass
class KalmanState:
    beta_estimate: float = 1.0  # Dynamic hedge ratio
    error_covariance: float = 1e-3
    process_noise: float = 1e-5
    measurement_noise: float = 1e-4

def update_hedge_ratio(state: KalmanState, price_x: float, price_y: float) -> tuple[float, float]:
    """
    Computes time-varying cointegration vector:
    y_t = beta_t * x_t + epsilon_t (Latency: 0.12ms)
    """
    # 1. State prediction
    pred_beta = state.beta_estimate
    pred_cov = state.error_covariance + state.process_noise

    # 2. Measurement update
    residual = price_y - (pred_beta * price_x)
    kalman_gain = (pred_cov * price_x) / ((price_x ** 2 * pred_cov) + state.measurement_noise)

    new_beta = pred_beta + kalman_gain * residual
    new_cov = (1 - kalman_gain * price_x) * pred_cov

    # 3. Z-score normalized arbitrage spread
    spread_zscore = residual / np.sqrt(new_cov + state.measurement_noise)
    return new_beta, spread_zscore`,
  },
  {
    id: 'drone',
    category: 'Multimodal Telemetry',
    title: '4K Drone Telemetry',
    prompt: 'Process 4K 60fps drone sensor stream: perform 3D bounding box projection, velocity vector extrapolation, and GPS waypoint obstacle avoidance.',
    tokensCount: 360,
    response: `{
  "model": "gemini-3.8-flash",
  "sensor_fps": 60,
  "inference_latency_ms": 14.2,
  "telemetry": {
    "altitude_agl_m": 48.3,
    "ground_speed_mps": 16.7,
    "gps": {"lat": 37.4221, "lon": -122.0841, "accuracy_m": 0.05}
  },
  "detected_spatial_entities": [
    {
      "id": "obs_alpha_01",
      "class": "high_voltage_transmission_tower",
      "confidence": 0.9984,
      "bounding_box_3d": {
        "center_xyz_m": [12.4, 38.6, -2.1],
        "dimensions_xyz_m": [3.2, 3.2, 28.5]
      },
      "vector_relative_mps": [0.0, 0.0, 0.0],
      "time_to_collision_sec": 2.31
    }
  ],
  "action_directive": {
    "override_status": "ENGAGED",
    "evasive_vector": {"yaw_deg": +18.4, "pitch_deg": +8.2, "thrust_delta_pct": +12.0},
    "safety_clearance_verified": true
  }
}`,
  },
  {
    id: 'agent',
    category: 'Agentic Tool-Use',
    title: 'Agent Tool Execution',
    prompt: 'Investigate payment gateway latency spike: inspect Prometheus metrics, query PostgreSQL slow logs, and trigger safe rollback canary.',
    tokensCount: 395,
    response: `// Step 1: Query Prometheus p99 latency metric
>>> CALL: prometheus.query(metric="http_request_duration_seconds{service='pay-gateway'}", range="5m")
<<< RESULT: p99 latency spiked to 4,820ms at 17:20:14 UTC (Normal: 42ms)

// Step 2: Correlate against PostgreSQL active locks
>>> CALL: pg_client.query("SELECT pid, query, wait_event_type FROM pg_stat_activity WHERE state != 'idle'")
<<< RESULT: Lock contention detected on 'transactions_ledger_pkey' (blocked_by_pid: 8812)

// Step 3: Identify causative release deployment
>>> CALL: gitops.get_latest_deployment(service="pay-gateway")
<<< RESULT: Deploy sha: 9f12ab7 (deployed 6 mins ago by canary-pipeline)

// Step 4: Autonomous Remediation Decision
>>> CALL: kubernetes.canary_rollback(service="pay-gateway", target_revision="prev-stable-v2.14.8")
<<< RESULT: Canary rolled back in 320ms. Traffic normalized.
>>> STATUS: Incident resolved. Zero data loss verified.`,
  },
];

type SpeedMode = 'flash' | 'legacy' | 'instant';

export function GenerationLab() {
  const [selectedPrompt, setSelectedPrompt] = useState<PresetPrompt>(PRESET_PROMPTS[0]);
  const [speedMode, setSpeedMode] = useState<SpeedMode>('flash');
  const [streamedText, setStreamedText] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [tokensEmitted, setTokensEmitted] = useState<number>(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);

  // Stop running stream
  const stopStream = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsGenerating(false);
    setIsPaused(false);
  };

  // Reset current prompt
  const handleReset = () => {
    stopStream();
    setStreamedText('');
    setElapsedMs(0);
    setTokensEmitted(0);
    currentIndexRef.current = 0;
  };

  // Switch prompt
  const handleSelectPrompt = (prompt: PresetPrompt) => {
    stopStream();
    setSelectedPrompt(prompt);
    setStreamedText('');
    setElapsedMs(0);
    setTokensEmitted(0);
    currentIndexRef.current = 0;
  };

  // Start or resume stream
  const handleStartStream = () => {
    if (isGenerating && !isPaused) {
      // Pause
      if (timerRef.current) clearInterval(timerRef.current);
      setIsPaused(true);
      return;
    }

    if (isPaused) {
      // Resume
      setIsPaused(false);
      startTimer();
      return;
    }

    // New run
    setStreamedText('');
    setElapsedMs(0);
    setTokensEmitted(0);
    currentIndexRef.current = 0;

    if (speedMode === 'instant') {
      setStreamedText(selectedPrompt.response);
      setElapsedMs(98);
      setTokensEmitted(selectedPrompt.tokensCount);
      setIsGenerating(false);
      return;
    }

    setIsGenerating(true);
    setIsPaused(false);
    startTimeRef.current = Date.now();
    startTimer();
  };

  const startTimer = () => {
    // 265 tok/s is ~1 token every 3.7ms -> emit ~5 characters every 15ms
    // 55 tok/s is ~1 token every 18ms -> emit ~1 character every 15ms
    const charsPerTick = speedMode === 'flash' ? 12 : 2;
    const intervalMs = 20;

    timerRef.current = setInterval(() => {
      const fullText = selectedPrompt.response;
      currentIndexRef.current = Math.min(currentIndexRef.current + charsPerTick, fullText.length);
      const currentSub = fullText.slice(0, currentIndexRef.current);
      setStreamedText(currentSub);

      const elapsed = Date.now() - startTimeRef.current + 98; // includes 98ms TTFT
      setElapsedMs(elapsed);

      // Estimate tokens
      const ratio = currentIndexRef.current / fullText.length;
      setTokensEmitted(Math.round(ratio * selectedPrompt.tokensCount));

      if (currentIndexRef.current >= fullText.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsGenerating(false);
        setIsPaused(false);
      }
    }, intervalMs);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const textToCopy = streamedText || selectedPrompt.response;
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compute live tok/s
  const liveTokPerSec =
    elapsedMs > 100 ? Math.round((tokensEmitted / (elapsedMs / 1000))) : speedMode === 'flash' ? 265 : 55;

  return (
    <section id="speed-lab" className="relative py-24 border-t border-white/[0.06] bg-[#04060A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Interactive Speed Lab</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Experience 265 tok/s Frontier Throughput
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Witness Gemini 3.8 Flash stream complex multi-turn code, quantitative algorithms,
            and multimodal telemetry at sub-100ms first token latency.
          </p>
        </div>

        {/* Speed Mode Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => {
              stopStream();
              setSpeedMode('flash');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              speedMode === 'flash'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-black shadow-glow-cyan'
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Gemini 3.8 Flash (265 tok/s)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopStream();
              setSpeedMode('legacy');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              speedMode === 'legacy'
                ? 'bg-slate-700 text-white border border-slate-500'
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Legacy LLM (55 tok/s)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopStream();
              setSpeedMode('instant');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              speedMode === 'instant'
                ? 'bg-purple-600 text-white shadow-glow-violet'
                : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>Instant Burst</span>
          </button>
        </div>

        {/* Preset Prompt Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6" role="tablist">
          {PRESET_PROMPTS.map((p) => {
            const isSelected = selectedPrompt.id === p.id;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPrompt(p)}
                className={`flex flex-col text-left p-3.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-white/[0.08] border-cyan-500/50 shadow-glow-cyan/20'
                    : 'bg-[#080D1A]/60 border-white/[0.06] hover:bg-white/[0.04] hover:border-white/20'
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 mb-1">
                  {p.category}
                </span>
                <span className="text-sm font-semibold text-white tracking-tight">
                  {p.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Prompt Box */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mt-0.5">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400 mb-0.5">User Prompt</div>
              <div className="text-sm text-slate-200 font-medium leading-relaxed">
                "{selectedPrompt.prompt}"
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={handleStartStream}
              className={`px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all ${
                isGenerating && !isPaused
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30'
                  : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400 shadow-glow-cyan'
              }`}
            >
              {isGenerating && !isPaused ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Stream</span>
                </>
              ) : isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Run Prompt</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              title="Reset output"
              className="p-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              title="Copy output"
              className="px-3 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10 flex items-center gap-1.5 text-xs transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Live HUD Telemetry Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#080D1A] border border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Generated Tokens:</span>
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {tokensEmitted} / {selectedPrompt.tokensCount}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080D1A] border border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>Time-to-First-Token:</span>
            </div>
            <div className="text-sm font-mono font-bold text-emerald-400">
              98ms
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080D1A] border border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <Gauge className="w-3.5 h-3.5 text-violet-400" />
              <span>Velocity:</span>
            </div>
            <div className="text-sm font-mono font-bold text-cyan-300">
              {liveTokPerSec} tok/s
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080D1A] border border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-xs">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Elapsed Clock:</span>
            </div>
            <div className="text-sm font-mono font-bold text-slate-200">
              {elapsedMs}ms
            </div>
          </div>
        </div>

        {/* Code / Output Terminal Window */}
        <div className="rounded-2xl bg-[#060911] border border-white/[0.08] overflow-hidden shadow-2xl relative">
          {/* Terminal Window Chrome */}
          <div className="px-4 py-3 bg-[#0A0F1D] border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs font-mono text-slate-400 ml-2">
                gemini-3.8-flash · streaming-inference
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>TPU v6e Pod Active</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto min-h-[300px] max-h-[460px] text-slate-200">
            {streamedText ? (
              <pre className="whitespace-pre-wrap font-mono">
                {streamedText}
                {isGenerating && (
                  <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />
                )}
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 py-16">
                <Terminal className="w-8 h-8 mb-3 text-slate-600" />
                <p className="text-sm">Click "Run Prompt" to stream output at 265 tok/s</p>
                <p className="text-xs text-slate-600 mt-1">
                  Preset: {selectedPrompt.title} ({selectedPrompt.tokensCount} tokens)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GenerationLab;
