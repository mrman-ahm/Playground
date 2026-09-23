import { useState, useEffect } from 'react';
import { Eye, Mic, Layers, Bot, CheckCircle2, Play, Pause, ChevronRight, Sliders, Volume2, Shield } from 'lucide-react';

type SensoryTab = 'vision' | 'audio' | 'context' | 'agent';

export function MultimodalMatrix() {
  const [activeTab, setActiveTab] = useState<SensoryTab>('vision');

  // Vision state
  const [showBoxes, setShowBoxes] = useState(true);
  const [showCoords, setShowCoords] = useState(true);

  // Audio state
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [audioBars, setAudioBars] = useState<number[]>(Array(24).fill(20));

  // Context Haystack state
  const [depthPercent, setDepthPercent] = useState(87);

  // Agent synthesis state
  const [agentStep, setAgentStep] = useState(3);
  const [isRunningAgent, setIsRunningAgent] = useState(false);

  // Audio wave animation simulation
  useEffect(() => {
    if (!isPlayingAudio) return;
    const interval = setInterval(() => {
      setAudioBars(
        Array.from({ length: 24 }, () => Math.floor(Math.random() * 60) + 15)
      );
    }, 120);
    return () => clearInterval(interval);
  }, [isPlayingAudio]);

  const handleRunAgent = () => {
    setIsRunningAgent(true);
    setAgentStep(0);

    const timeouts = [
      setTimeout(() => setAgentStep(1), 600),
      setTimeout(() => setAgentStep(2), 1300),
      setTimeout(() => setAgentStep(3), 2000),
      setTimeout(() => setIsRunningAgent(false), 2400),
    ];

    return () => timeouts.forEach(clearTimeout);
  };

  const tabs = [
    { id: 'vision', label: 'Spatial Vision', icon: Eye, badge: '4K Native' },
    { id: 'audio', label: 'Real-Time Audio', icon: Mic, badge: '120ms Latency' },
    { id: 'context', label: '1M Context Haystack', icon: Layers, badge: '1,048,576 Tok' },
    { id: 'agent', label: 'Agentic Synthesis', icon: Bot, badge: 'Zero-Shot Code' },
  ];

  return (
    <section id="multimodal" className="relative py-24 border-t border-white/[0.06] bg-[#030508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Sensory Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Multimodal Sensory Matrix
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Native, interleaving understanding across 4K video feeds, real-time bidirectional audio streams,
            and million-token code repositories without intermediate transcoding.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id as SensoryTab)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-purple-600/20 border-cyan-400/50 text-white shadow-glow-cyan/20'
                    : 'bg-[#080D1A]/70 border-white/[0.07] text-slate-400 hover:text-slate-200 hover:border-white/20'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                    isSelected
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'bg-white/[0.04] text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Workbench Display */}
        <div className="rounded-3xl bg-[#080D1A]/90 border border-white/[0.08] p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
          {/* TAB 1: Spatial Vision */}
          {activeTab === 'vision' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Interactive Visual Scene Frame */}
              <div className="lg:col-span-7">
                <div className="relative rounded-2xl bg-[#03060E] border border-white/10 p-4 overflow-hidden aspect-[16/10] flex items-center justify-center">
                  {/* Grid background representing sensor scan */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f0ff08_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff08_1px,transparent_1px)] bg-[size:24px_24px]" />

                  {/* Circuit Board Schematic SVG */}
                  <svg className="w-full h-full text-slate-700" viewBox="0 0 600 380" fill="none">
                    <rect x="50" y="50" width="500" height="280" rx="16" stroke="rgba(255,255,255,0.15)" strokeWidth="2" fill="rgba(8,13,26,0.8)" />
                    {/* Tracks */}
                    <path d="M120 120 H250 V200 H350" stroke="rgba(0,240,255,0.25)" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M450 150 H380 V250 H200" stroke="rgba(139,92,246,0.25)" strokeWidth="2" />
                    <path d="M160 300 V220 H280" stroke="rgba(16,185,129,0.25)" strokeWidth="2" />

                    {/* Detected Entity 1: Main SoC */}
                    <rect x="230" y="110" width="140" height="120" rx="8" fill="rgba(15,23,42,0.9)" stroke="rgba(255,255,255,0.3)" />
                    <text x="250" y="175" fill="#38bdf8" fontSize="13" fontFamily="monospace" fontWeight="bold">TPU-v6e CORE</text>

                    {/* Detected Entity 2: Memory Bank */}
                    <rect x="90" y="80" width="90" height="70" rx="4" fill="rgba(15,23,42,0.9)" stroke="rgba(255,255,255,0.2)" />
                    <text x="105" y="120" fill="#94a3b8" fontSize="11" fontFamily="monospace">HBM3-96G</text>

                    {/* Detected Entity 3: Power Module */}
                    <rect x="420" y="200" width="100" height="80" rx="4" fill="rgba(15,23,42,0.9)" stroke="rgba(255,255,255,0.2)" />
                    <text x="435" y="245" fill="#a78bfa" fontSize="11" fontFamily="monospace">VRM-12V</text>
                  </svg>

                  {/* Dynamic Bounding Box 1 */}
                  {showBoxes && (
                    <div className="absolute top-[32%] left-[40%] w-[24%] h-[34%] border-2 border-cyan-400 bg-cyan-400/10 rounded-md transition-all">
                      <span className="absolute -top-6 left-0 px-2 py-0.5 bg-cyan-500 text-black font-mono text-[10px] font-bold rounded">
                        TPU-SoC (0.998)
                      </span>
                      {showCoords && (
                        <span className="absolute bottom-1 right-1 font-mono text-[9px] text-cyan-200 bg-black/60 px-1 rounded">
                          [320, 400, 660, 640]
                        </span>
                      )}
                    </div>
                  )}

                  {/* Dynamic Bounding Box 2 */}
                  {showBoxes && (
                    <div className="absolute top-[23%] left-[16%] w-[16%] h-[20%] border-2 border-emerald-400 bg-emerald-400/10 rounded-md transition-all">
                      <span className="absolute -top-6 left-0 px-2 py-0.5 bg-emerald-500 text-black font-mono text-[10px] font-bold rounded">
                        HBM3 (0.994)
                      </span>
                    </div>
                  )}

                  {/* Dynamic Bounding Box 3 */}
                  {showBoxes && (
                    <div className="absolute top-[54%] left-[71%] w-[18%] h-[23%] border-2 border-purple-400 bg-purple-400/10 rounded-md transition-all">
                      <span className="absolute -top-6 left-0 px-2 py-0.5 bg-purple-500 text-white font-mono text-[10px] font-bold rounded">
                        VRM (0.989)
                      </span>
                    </div>
                  )}

                  {/* Live Scan indicator */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded bg-black/80 border border-white/10 text-[11px] font-mono text-cyan-400">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>Inference: 14.2ms · 4K Resolution</span>
                  </div>
                </div>

                {/* Interactive Toggles */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowBoxes(!showBoxes)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors ${
                      showBoxes
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                        : 'bg-white/[0.04] text-slate-400 border-white/10'
                    }`}
                  >
                    Bounding Boxes: {showBoxes ? 'ON' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCoords(!showCoords)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors ${
                      showCoords
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-white/[0.04] text-slate-400 border-white/10'
                    }`}
                  >
                    Spatial Coords: {showCoords ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              {/* Right: Technical Explanation */}
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  Feature 01 · Spatial Vision
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  High-Precision Sub-Pixel Object Localization
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Unlike traditional vision-language models that require external downsampling, Gemini 3.8 Flash preserves native 4K pixel coordinates. It extracts dense component metadata, OCR typography, and spatial relationships directly into structured JSON.
                </p>

                <div className="space-y-2 pt-2">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">Spatial Accuracy:</span>
                    <span className="font-mono text-cyan-400 font-semibold">99.4% mAP@50</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">OCR Character Precision:</span>
                    <span className="font-mono text-emerald-400 font-semibold">99.82% Exact Match</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">Video Temporal Window:</span>
                    <span className="font-mono text-purple-400 font-semibold">Up to 3 hours @ 1fps</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Real-Time Audio */}
          {activeTab === 'audio' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#03060E] border border-white/10 p-6 flex flex-col items-center justify-center min-h-[300px]">
                  <div className="w-full flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-mono text-slate-300">
                        Live Bidirectional Speech Stream (PCM 24kHz)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-xs font-medium text-slate-200 border border-white/10 flex items-center gap-1.5"
                    >
                      {isPlayingAudio ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{isPlayingAudio ? 'Pause Visualizer' : 'Resume'}</span>
                    </button>
                  </div>

                  {/* Audio Frequency Bars */}
                  <div className="flex items-end justify-center gap-2 w-full h-36 px-4">
                    {audioBars.map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className="w-3 sm:w-4 rounded-t-sm bg-gradient-to-t from-blue-600 via-cyan-400 to-indigo-300 transition-all duration-100 opacity-90 shadow-glow-cyan"
                      />
                    ))}
                  </div>

                  {/* Live Latency Telemetry Readout */}
                  <div className="mt-8 grid grid-cols-3 gap-3 w-full text-center">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                      <div className="text-[10px] font-mono text-slate-400">Turnaround Latency</div>
                      <div className="text-base font-mono font-bold text-emerald-400">120ms</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                      <div className="text-[10px] font-mono text-slate-400">Acoustic Emotion</div>
                      <div className="text-base font-mono font-bold text-cyan-300">Calm · 185Hz</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                      <div className="text-[10px] font-mono text-slate-400">Interruption Handling</div>
                      <div className="text-base font-mono font-bold text-purple-400">Native Half-Duplex</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-blue-400">
                  Feature 02 · Speech Synthesis
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  120ms Conversational Turn-Taking
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Experience natural voice conversations with human-parity latency. Gemini 3.8 Flash processes raw audio tokens directly, capturing subtle intonation, hesitation, and humor without text-to-speech intermediate delays.
                </p>

                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 leading-relaxed">
                  "Understands speech nuances across 40+ languages, filtering background environmental acoustics while maintaining real-time sub-150ms dialogue loops."
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 1M Context Haystack */}
          {activeTab === 'context' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#03060E] border border-white/10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-white">
                      1,000,000 Token Haystack
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Depth: {depthPercent}% (~{Math.round((depthPercent / 100) * 1048576).toLocaleString()} tokens)
                    </span>
                  </div>

                  {/* Interactive Slider */}
                  <div className="mb-6">
                    <label htmlFor="needle-slider" className="sr-only">Haystack Retrieval Depth</label>
                    <input
                      id="needle-slider"
                      type="range"
                      min="0"
                      max="100"
                      value={depthPercent}
                      onChange={(e) => setDepthPercent(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>

                  {/* Visual Haystack Matrix Grid */}
                  <div className="grid grid-cols-10 gap-1.5 p-4 rounded-xl bg-black/60 border border-white/[0.06] mb-4">
                    {Array.from({ length: 100 }).map((_, i) => {
                      const isNeedle = i === depthPercent;
                      return (
                        <div
                          key={i}
                          className={`h-4 rounded-sm transition-all duration-200 ${
                            isNeedle
                              ? 'bg-cyan-400 shadow-glow-cyan scale-125 z-10'
                              : i < depthPercent
                              ? 'bg-blue-900/40 hover:bg-blue-700/60'
                              : 'bg-white/[0.04] hover:bg-white/[0.08]'
                          }`}
                          title={`Segment ${i * 10000} tokens`}
                        />
                      );
                    })}
                  </div>

                  {/* Retrieved Content Box */}
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono text-xs">
                    <div className="text-slate-400 mb-1 flex items-center justify-between">
                      <span>Retrieved Needle (Depth {depthPercent}%):</span>
                      <span className="text-emerald-400 font-semibold">99.8% Perfect Recall</span>
                    </div>
                    <div className="text-cyan-300 font-semibold">
                      PASSKEY_TARGET_SHA256: [0x8f7a9d3e_gemini_3.8_flash_precision_verified]
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Retrieved in 108ms across 1,048,576 tokens without needle dilution.
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-purple-400">
                  Feature 03 · Massive Context
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  1 Million Token Needle Retrieval
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Load entire codebases, multi-year financial filings, or hours of raw video in a single inference call. Gemini 3.8 Flash achieves 99.8% needle-in-a-haystack retrieval across all positions from token 0 to token 1,048,576.
                </p>

                <div className="space-y-2 pt-2">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total Context Capacity:</span>
                    <span className="font-mono text-white font-semibold">1,048,576 tokens</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">Code Equivalent:</span>
                    <span className="font-mono text-cyan-400 font-semibold">~60,000 lines of Rust/C++</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-slate-400">Video Equivalent:</span>
                    <span className="font-mono text-emerald-400 font-semibold">~1 hour at 1fps high-res</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Agentic Synthesis */}
          {activeTab === 'agent' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#03060E] border border-white/10 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-purple-400" />
                      <span className="text-xs font-mono text-slate-300">
                        Autonomous Multi-Step Agent Engine
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleRunAgent}
                      disabled={isRunningAgent}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-400 hover:to-indigo-400 text-white font-semibold text-xs transition-all shadow-glow-violet disabled:opacity-50"
                    >
                      {isRunningAgent ? 'Executing Pipeline...' : 'Trigger Agent Run'}
                    </button>
                  </div>

                  {/* Step Execution Sequence */}
                  <div className="space-y-3 font-mono text-xs">
                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        agentStep >= 0
                          ? 'bg-blue-500/10 border-blue-500/30 text-blue-200'
                          : 'bg-white/[0.02] border-white/[0.05] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold">Step 1: Failure Diagnostics</span>
                        {agentStep >= 0 && <CheckCircle2 className="w-4 h-4 text-blue-400" />}
                      </div>
                      <div className="text-slate-400">
                        Parsed unit test panic in `crypto_vault::decrypt_payload()`
                      </div>
                    </div>

                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        agentStep >= 1
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                          : 'bg-white/[0.02] border-white/[0.05] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold">Step 2: Unified Diff Generation</span>
                        {agentStep >= 1 && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                      </div>
                      <div className="text-slate-400">
                        Patched zero-byte nonce edge case with constant-time verification.
                      </div>
                    </div>

                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        agentStep >= 2
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-white/[0.02] border-white/[0.05] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold">Step 3: Sandbox Verification</span>
                        {agentStep >= 2 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                      </div>
                      <div className="text-slate-400">
                        Cargo test passed: 48/48 tests green in 340ms.
                      </div>
                    </div>

                    <div
                      className={`p-3 rounded-xl border transition-all ${
                        agentStep >= 3
                          ? 'bg-purple-500/10 border-purple-500/30 text-purple-200'
                          : 'bg-white/[0.02] border-white/[0.05] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold">Step 4: Pull Request & Audit Ready</span>
                        {agentStep >= 3 && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                      </div>
                      <div className="text-slate-400">
                        PR #142 drafted with formal verification proof attached.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-purple-400">
                  Feature 04 · Agentic Coding
                </div>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Autonomous Self-Correcting Execution
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  With leading scores on SWE-bench Verified (64.2%), Gemini 3.8 Flash acts as an autonomous engineering agent: generating multi-file diffs, executing build environments, interpreting compiler diagnostics, and resolving complex edge cases.
                </p>

                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                  <Shield className="w-4 h-4" />
                  <span>Sandboxed Execution with Zero Hallucination Guardrails</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MultimodalMatrix;
