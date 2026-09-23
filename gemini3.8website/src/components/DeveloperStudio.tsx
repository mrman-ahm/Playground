import { useState } from 'react';
import { Code2, Copy, Check, Play, ArrowUpRight } from 'lucide-react';

type Lang = 'python' | 'typescript' | 'go' | 'curl' | 'tools';

interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
}

const SNIPPETS: Record<Lang, CodeSnippet> = {
  python: {
    language: 'python',
    filename: 'quickstart.py',
    code: `from google import genai
from google.genai import types

# Initialize official Gemini 3.8 Flash Client
client = genai.Client()

response = client.models.generate_content(
    model="gemini-3.8-flash",
    contents="Explain speculative decoding and KV cache optimizations in sub-100ms LLM architectures.",
    config=types.GenerateContentConfig(
        temperature=0.2,
        max_output_tokens=1024,
        response_mime_type="application/json",
    ),
)

print(response.text)
# Latency: 98ms TTFT · Sustained: 265 tok/s`,
  },
  typescript: {
    language: 'typescript',
    filename: 'quickstart.ts',
    code: `import { GoogleGenAI } from '@google/genai';

// Initialize Gemini 3.8 Flash SDK client
const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash',
    contents: 'Analyze telemetry stream anomalies and recommend mitigation vector.',
    config: {
      temperature: 0.1,
      topP: 0.95,
      thinkingConfig: { thinkingBudget: 0 } // Ultra-low latency mode
    },
  });

  console.log(response.text);
}

main();`,
  },
  go: {
    language: 'go',
    filename: 'main.go',
    code: `package main

import (
	"context"
	"fmt"
	"log"

	"cloud.google.com/go/genai"
)

func main() {
	ctx := context.Background()
	client, err := genai.NewClient(ctx)
	if err != nil {
		log.Fatal(err)
	}

	model := client.GenerativeModel("gemini-3.8-flash")
	model.SetTemperature(0.2)

	resp, err := model.GenerateContent(ctx, genai.Text("Generate high-throughput gRPC service template in Go."))
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println(resp.Candidates[0].Content.Parts[0])
}`,
  },
  curl: {
    language: 'bash',
    filename: 'request.sh',
    code: `curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=\${GEMINI_API_KEY}" \\
  -H 'Content-Type: application/json' \\
  -X POST \\
  -d '{
    "contents": [{
      "parts":[{"text": "Synthesize a risk-neutral option pricing formula in Rust."}]
    }],
    "generationConfig": {
      "temperature": 0.2,
      "maxOutputTokens": 512
    }
  }'`,
  },
  tools: {
    language: 'json',
    filename: 'tools_schema.json',
    code: `{
  "tools": [{
    "functionDeclarations": [{
      "name": "execute_financial_arbitrage",
      "description": "Submits high-frequency cross-exchange limit orders with sub-millisecond execution.",
      "parameters": {
        "type": "OBJECT",
        "properties": {
          "pair": { "type": "STRING", "description": "Trading pair e.g. BTC-USD" },
          "spread_bps": { "type": "NUMBER", "description": "Trigger threshold in basis points" },
          "order_size": { "type": "NUMBER", "description": "Allocation lot in base currency" }
        },
        "required": ["pair", "spread_bps", "order_size"]
      }
    }]
  }]
}`,
  },
};

export function DeveloperStudio() {
  const [activeLang, setActiveLang] = useState<Lang>('python');
  const [copied, setCopied] = useState(false);
  const [hasTested, setHasTested] = useState(false);

  const activeSnippet = SNIPPETS[activeLang];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'python', label: 'Python', badge: 'google-genai' },
    { id: 'typescript', label: 'TypeScript', badge: '@google/genai' },
    { id: 'go', label: 'Go', badge: 'Official' },
    { id: 'curl', label: 'cURL', badge: 'REST' },
    { id: 'tools', label: 'Tool Calling', badge: 'Structured JSON' },
  ];

  return (
    <section id="api-studio" className="relative py-24 border-t border-white/[0.06] bg-[#030508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-4">
            <Code2 className="w-3.5 h-3.5" />
            <span>Developer First</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Developer Studio & API Hub
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Drop-in official SDKs with native types, automatic retries, streaming endpoints,
            and microsecond tool execution schemas.
          </p>
        </div>

        {/* Studio Window Box */}
        <div className="rounded-3xl bg-[#080D1A]/90 border border-white/[0.08] overflow-hidden shadow-2xl backdrop-blur-xl">
          {/* Top Bar with Language Tabs & Copy Button */}
          <div className="px-4 py-3 bg-[#0A0F1D] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            {/* Language Tabs */}
            <div className="flex flex-wrap items-center gap-1.5" role="tablist">
              {tabs.map((tab) => {
                const isSelected = activeLang === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLang(tab.id as Lang)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="hidden sm:inline text-[10px] text-slate-400 font-normal">
                      ({tab.badge})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHasTested(!hasTested)}
                className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Test Endpoint Simulation</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>
          </div>

          {/* Main Code Editor & Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* Code Snippet */}
            <div className="lg:col-span-8 p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-200 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-4 pb-2 border-b border-white/[0.05]">
                <span>{activeSnippet.filename}</span>
                <span className="text-[11px] text-cyan-400 font-mono">Official v1.0 API</span>
              </div>
              <pre className="whitespace-pre-wrap font-mono selection:bg-cyan-500/30">
                {activeSnippet.code}
              </pre>
            </div>

            {/* Simulated Live Response Payload / Schema Inspector */}
            <div className="lg:col-span-4 p-6 bg-[#050811]/90 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className="text-slate-400">Response Inspector</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px]">
                    200 OK · 98ms
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-[11px] leading-relaxed text-slate-300 space-y-2">
                  <div>
                    <span className="text-slate-400">model:</span>{' '}
                    <span className="text-cyan-300">"gemini-3.8-flash"</span>
                  </div>
                  <div>
                    <span className="text-slate-400">finishReason:</span>{' '}
                    <span className="text-emerald-400">"STOP"</span>
                  </div>
                  <div>
                    <span className="text-slate-400">usageMetadata:</span>
                    <div className="pl-3 text-slate-400">
                      <div>promptTokenCount: 38</div>
                      <div>candidatesTokenCount: 142</div>
                      <div className="text-cyan-400 font-semibold">totalTokenCount: 180</div>
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">groundingMetadata:</span>
                    <div className="pl-3 text-purple-400">
                      <div>searchQueries: []</div>
                      <div>webSearchSources: []</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <a
                  href="https://ai.google.dev/gemini-api/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                >
                  <span>Explore Full API Reference</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-[11px] font-mono text-slate-400">
                  Sub-100ms TTFT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DeveloperStudio;
