import { Sparkles, ArrowRight, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#020408] overflow-hidden">
      {/* Radiant Horizon Aura for Finale Conversion */}
      <div className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-blue-600/15 via-cyan-500/10 to-transparent blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl bg-gradient-to-b from-[#0A1124] to-[#040814] border border-cyan-500/30 p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
            {/* Ambient inner glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-400/10 blur-3xl rounded-full pointer-events-none" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Deployment · Zero Cold Start</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Deploy Gemini 3.8 Flash <br />
              <span className="text-gradient-cyan">in production today.</span>
            </h2>

            <p className="text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Experience the frontier of real-time reasoning with sub-100ms TTFT,
              1M context, and native multimodal understanding at 1/10th the cost.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a
                href="https://aistudio.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-black bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 hover:from-cyan-300 hover:to-sky-200 transition-all duration-200 shadow-glow-cyan flex items-center justify-center gap-2 group active:scale-[0.98]"
              >
                <span>Get API Key Instantly</span>
                <ArrowRight className="w-4 h-4 text-slate-900 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://ai.google.dev/gemini-api/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-xl font-semibold text-sm text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Read Documentation</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            <div className="text-xs font-mono text-slate-400">
              Free tier includes 15 RPM · No credit card required for Google AI Studio
            </div>
          </div>
        </div>
      </div>

      {/* Global Ecosystem Directory Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 border-t border-white/[0.06]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
              Models & Infrastructure
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#speed-lab" className="hover:text-cyan-400 transition-colors">
                  Gemini 3.8 Flash
                </a>
              </li>
              <li>
                <span className="text-slate-400">Gemini 3.8 Pro (Frontier Deep)</span>
              </li>
              <li>
                <span className="text-slate-400">Gemini 3.8 Nano (On-Device)</span>
              </li>
              <li>
                <span className="text-slate-400">Google TPU v6e Cluster Pods</span>
              </li>
              <li>
                <span className="text-slate-400">Low-Latency Speculative Decoding</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
              Developer Ecosystem
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a
                  href="https://aistudio.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  <span>Google AI Studio</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://ai.google.dev/gemini-api/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  <span>API Quickstarts</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <span className="text-slate-400">Python SDK (`google-genai`)</span>
              </li>
              <li>
                <span className="text-slate-400">TypeScript SDK (`@google/genai`)</span>
              </li>
              <li>
                <span className="text-slate-400">Go SDK (`cloud.google.com/go/genai`)</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
              Trust & Responsible AI
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <span className="text-slate-400">Gemini 3.8 Model System Card</span>
              </li>
              <li>
                <span className="text-slate-400">Zero Data Retention (ZDR) Guarantees</span>
              </li>
              <li>
                <span className="text-slate-400">Safety & Alignment Evaluations</span>
              </li>
              <li>
                <span className="text-slate-400">Confidential Computing Enclaves</span>
              </li>
              <li>
                <span className="text-slate-400">Google Responsible AI Principles</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4 font-semibold">
              Enterprise & Legal
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <span className="text-slate-400">Terms of Service</span>
              </li>
              <li>
                <span className="text-slate-400">Privacy Policy</span>
              </li>
              <li>
                <span className="text-slate-400">99.99% Enterprise Uptime SLA</span>
              </li>
              <li>
                <span className="text-slate-400">SOC 2 Type II / ISO 27001</span>
              </li>
              <li>
                <span className="text-slate-400">HIPAA & FedRAMP Compliance</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Global Operational Status & Copyright */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational</span>
            </div>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:inline">Google Global TPU Mesh</span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="hidden md:inline text-cyan-400/80">98ms Median Latency</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>© {currentYear} Google DeepMind. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
