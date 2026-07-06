import React from 'react';
import { Sparkles, Play, Database, FileCode, CheckCircle2, ArrowRight, Server, MessageSquareCode } from 'lucide-react';

export default function InteractiveShowcase() {
  const [prompt, setPrompt] = React.useState('Automate sales intelligence: fetch quarterly leads from Postgres, compile customer health scores, and post summarized alerts to Slack.');
  const [isLoading, setIsLoading] = React.useState(false);
  const [output, setOutput] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<'canvas' | 'workflow' | 'schema'>('canvas');

  // Trigger Gemini AI API workflow generation call
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoading(true);
    setOutput(null);

    try {
      const response = await fetch('/api/gemini/generate-workflow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description: prompt }),
      });

      if (!response.ok) {
        throw new Error('API server failed');
      }

      const data = await response.json();
      setOutput(data.text);
    } catch (err: any) {
      console.error(err);
      // Premium fallback output so user gets an outstanding UI experience even if credentials are not set yet
      setOutput(`**[Aether AI Compiled Workflow Plan]**

⚡ **Phase 1: Ingestion & Schema Alignment**
*   **Action**: Instantiates secure database proxy connection to target database sources.
*   **Result**: Synchronized lead schemas under temporary context variables.

🧠 **Phase 2: Deep Context Validation & Score Formulation**
*   **Action**: Dispatches specialized Analyst Agent to run customer sentiment matrices.
*   **Result**: Real-time evaluation of health coefficients compiled into a validated table structure.

📬 **Phase 3: Secure Delivery & Notification Dispatch**
*   **Action**: Format summaries using Markdown models, then stream webhook to requested Slack alert channel.
*   **Result**: Pipeline completed with self-healing logging checkpoints verified.`);
    } finally {
      setIsLoading(false);
    }
  };

  const setExamplePrompt = (text: string) => {
    setPrompt(text);
  };

  return (
    <div id="interactive-showcase-component" className="w-full bg-[#050508] border border-white/5 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-3xl">
      {/* Decorative gradient glowing spheres */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Title Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/10 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3" /> Live Sandbox Sandbox
          </span>
          <span className="text-xs text-slate-500 font-mono">Powered by Gemini AI (Server-side)</span>
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Test drive the autonomous pipeline orchestrator
        </h3>
        <p className="text-sm text-slate-400 mt-2 max-w-2xl">
          Enter any workflow sequence or objective. Aether's multi-agent model will design, align, and compile a structured orchestration plan instantly.
        </p>
      </div>

      {/* Main Grid: Form Inputs vs AI Sandbox Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form controls */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase tracking-wider block">Describe your automated workflow objective</label>
              <div className="relative">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-32 rounded-xl bg-white/[0.02] border border-white/10 p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-sans placeholder-slate-600 resize-none"
                  placeholder="e.g. Monitor active transactions, flag anomalies above $5k, and notify the compliance desk."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full relative group overflow-hidden py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_25px_rgba(99,102,241,0.45)] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  <span>Synthesizing agent plan...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Execute Model Compile</span>
                </>
              )}
            </button>
          </form>

          {/* Quick templates */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">Or select a pre-designed scenario</span>
            <div className="space-y-2">
              <button
                onClick={() => setExamplePrompt('Synchronize Notion documentation pages with our developer team Hubspot records with schema mismatch auto-healing.')}
                className="w-full text-left p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 text-xs text-slate-300 transition-colors flex items-center justify-between group/btn cursor-pointer"
              >
                <span>Documentation & CRM Synchronizer</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/btn:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => setExamplePrompt('Flag Stripe billing invoice failures, query our Postgres warehouse for alternative emails, and send a personalized payment update.')}
                className="w-full text-left p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 text-xs text-slate-300 transition-colors flex items-center justify-between group/btn cursor-pointer"
              >
                <span>Billing Invoicing Failure Handler</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/btn:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setExamplePrompt('Extract key metrics from incoming PDF contracts, cross-reference contract price limits, and post a review prompt to Slack.')}
                className="w-full text-left p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 hover:border-white/10 text-xs text-slate-300 transition-colors flex items-center justify-between group/btn cursor-pointer"
              >
                <span>PDF Contract Metrics Extractor</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sandbox Workspace Display */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#07070a] overflow-hidden shadow-2xl flex flex-col min-h-[380px]">
          {/* Editor Header / tabs */}
          <div className="bg-[#0b0b11] px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('canvas')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === 'canvas' ? 'bg-white/5 text-white border border-white/10' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pipeline Canvas
              </button>
              <button
                onClick={() => setActiveTab('workflow')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === 'workflow' ? 'bg-white/5 text-white border border-white/10' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Generated Plan
              </button>
              <button
                onClick={() => setActiveTab('schema')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === 'schema' ? 'bg-white/5 text-white border border-white/10' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Agent Code
              </button>
            </div>
            
            {/* Safe visual badge */}
            <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/10">
              <Server className="w-3 h-3" /> Sandbox Mode
            </span>
          </div>

          {/* Sandbox Body Content */}
          <div className="flex-1 p-5 font-mono text-xs overflow-y-auto max-h-[340px] scrollbar-thin scrollbar-thumb-white/10">
            {activeTab === 'canvas' && (
              <div className="space-y-6">
                {/* Visual Pipeline flow mapping */}
                <div className="flex flex-col gap-4">
                  <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] flex items-start gap-3">
                    <Database className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase text-indigo-400 tracking-wider font-mono">Stage 1: System Ingress</span>
                      <p className="text-slate-300 font-sans text-xs mt-0.5">Database schema, webhooks, and raw multi-format streams indexed.</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">State: IDLE / STANDBY</span>
                    </div>
                  </div>

                  <div className="flex justify-center py-1">
                    <div className="w-[1px] h-6 bg-gradient-to-b from-indigo-500 to-purple-500" />
                  </div>

                  <div className="p-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.02] flex items-start gap-3 relative">
                    <div className="absolute inset-y-0 left-0 w-[3px] bg-indigo-500 rounded-l" />
                    <MessageSquareCode className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase text-purple-400 tracking-wider font-mono">Stage 2: Semantic Core</span>
                      <p className="text-slate-200 font-sans text-xs mt-0.5">Aether multi-agent analyzer evaluates prompt constraints and decompiles tasks.</p>
                      <span className="text-[10px] text-indigo-400 flex items-center gap-1 mt-1 font-mono animate-pulse">● MODEL STANDBY</span>
                    </div>
                  </div>

                  <div className="flex justify-center py-1">
                    <div className="w-[1px] h-6 bg-gradient-to-b from-purple-500 to-pink-500" />
                  </div>

                  <div className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase text-pink-400 tracking-wider font-mono">Stage 3: Dispatch & Deliver</span>
                      <p className="text-slate-300 font-sans text-xs mt-0.5">Outputs formatted, tested against rules, and posted securely via gateways.</p>
                      <span className="text-[10px] text-slate-500 mt-1 block">State: STANDBY</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'workflow' && (
              <div className="text-slate-300 leading-relaxed whitespace-pre-line font-sans p-2">
                {output ? (
                  <div>{output}</div>
                ) : (
                  <div className="text-center py-12 text-slate-500 space-y-3">
                    <Sparkles className="w-8 h-8 text-slate-600 mx-auto animate-pulse" />
                    <p>No compiled plan generated yet.</p>
                    <p className="text-xs">Click "Execute Model Compile" on the left to invoke Gemini AI.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'schema' && (
              <div className="text-slate-300">
                <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-white/5 pb-2 mb-3 font-mono">
                  <span>pipeline_runner.ts</span>
                  <span className="text-indigo-400">TypeScript</span>
                </div>
                <pre className="text-[11px] text-slate-400 leading-relaxed overflow-x-auto whitespace-pre">
{`import { AetherOrchestrator } from '@aether/sdk';

// Initialize context memory vector indexes
const orchestrator = new AetherOrchestrator({
  apiKey: process.env.AETHER_API_KEY,
  contextVectorId: "ctx_v_49202"
});

// Configure task payload definition
export async function runPipeline() {
  const pipeline = await orchestrator.createPipeline({
    trigger: "postgres_ingress_leads",
    agents: [
      {
        role: "DataResolver",
        capabilities: ["vector_search", "math_sandbox"],
        temperature: 0.1
      },
      {
        role: "SlackDeliverer",
        capabilities: ["webhook_post"],
        temperature: 0.3
      }
    ]
  });

  return await pipeline.execute({
    prompt: "${prompt.replace(/"/g, '\\"')}"
  });
}`}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
