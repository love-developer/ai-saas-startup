import React from 'react';
import { Play, Pause, Terminal, ShieldAlert, Cpu, Sparkles, Activity } from 'lucide-react';

export default function Dashboard() {
  const [isRunning, setIsRunning] = React.useState(true);
  const [systemLoad, setSystemLoad] = React.useState(42);
  const [activeAgents, setActiveAgents] = React.useState(12);
  const [processedTasks, setProcessedTasks] = React.useState(184205);
  const [logs, setLogs] = React.useState<string[]>([
    "[Aether-Sync] System initialization complete.",
    "[Core-Orchestrator] Multi-agent neural loop engaged.",
    "[Memory-Vector] 1,482 high-dimensional shards mapped.",
    "[Safety-Filter] Content boundaries verified."
  ]);

  // Handle continuous dynamic stats simulation
  React.useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Vary load
      setSystemLoad((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4; // -4 to +4
        return Math.max(20, Math.min(85, prev + delta));
      });

      // Task count increases rapidly
      setProcessedTasks((prev) => prev + Math.floor(Math.random() * 7) + 3);

      // Random logs simulation
      if (Math.random() > 0.6) {
        const actions = [
          "[Agent-Orchestrator] Dispatched search sub-task.",
          "[Model-Fallback] High volume warning. Dynamic routing triggered.",
          "[Semantic-Resolver] Query schema matched on #vector-402.",
          "[Security-Filter] Ingress transaction verified.",
          "[Agent-3] Sandbox code execute completed in 1.4ms.",
          "[Memory-Sync] Episodic memory checkpoint saved to cloud storage."
        ];
        const newLog = actions[Math.floor(Math.random() * actions.length)];
        setLogs((prev) => {
          const next = [...prev, newLog];
          if (next.length > 6) {
            return next.slice(1);
          }
          return next;
        });
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [isRunning]);

  // SVG Chart points
  const [chartPoints, setChartPoints] = React.useState<number[]>([30, 45, 35, 60, 50, 75, 65, 80, 95]);

  React.useEffect(() => {
    if (!isRunning) return;
    const chartInterval = setInterval(() => {
      setChartPoints((prev) => {
        const next = [...prev.slice(1)];
        const lastVal = prev[prev.length - 1];
        const delta = Math.floor(Math.random() * 25) - 12; // -12 to 12
        const newVal = Math.max(20, Math.min(100, lastVal + delta));
        next.push(newVal);
        return next;
      });
    }, 1800);
    return () => clearInterval(chartInterval);
  }, [isRunning]);

  // SVG Chart path calculation
  const getSvgPath = (points: number[]) => {
    const width = 500;
    const height = 120;
    const step = width / (points.length - 1);
    return points
      .map((p, i) => {
        const x = i * step;
        const y = height - (p / 100) * height + 10; // offset slightly
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <div id="dashboard-mock" className="w-full rounded-2xl border border-white/10 bg-[#09090e]/95 p-5 shadow-2xl relative overflow-hidden backdrop-blur-xl group">
      {/* Decorative premium glass glare lines */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      
      {/* Upper header controls */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
            <Terminal className="w-3 h-3" /> aether-live-orch-v3.0.sh
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-500 animate-ping' : 'bg-red-500'}`} />
            <span className="text-[11px] font-mono font-medium tracking-wider uppercase text-slate-400">
              {isRunning ? "Engine Operational" : "Engine Suspended"}
            </span>
          </div>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/5 transition-all active:scale-90"
            title={isRunning ? "Pause simulation" : "Resume simulation"}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-indigo-400" />}
          </button>
        </div>
      </div>

      {/* Main Grid: Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        {/* Core Orchestrator Card */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between relative group/card overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Agents Pool</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tight text-white mb-0.5">{activeAgents} Active</div>
            <p className="text-[11px] text-slate-400 font-mono">3,492 registered vectors</p>
          </div>
        </div>

        {/* Real-time System Load */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between relative group/card overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Compute Load</span>
            <Activity className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tight text-white mb-0.5">{systemLoad}%</div>
            <p className="text-[11px] text-slate-400 font-mono">Dynamic fallback standby</p>
          </div>
        </div>

        {/* Processed Operations counter */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between relative group/card overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-pink-400 uppercase tracking-wider">Ops Processed</span>
            <Sparkles className="w-4 h-4 text-pink-400" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tight text-white mb-0.5">{processedTasks.toLocaleString()}</div>
            <p className="text-[11px] text-slate-400 font-mono">Avg cost per call: $0.0002</p>
          </div>
        </div>
      </div>

      {/* Center Layout: Visual Chart & Event Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Dynamic SVG Visual Chart */}
        <div className="lg:col-span-3 rounded-xl border border-white/5 bg-white/[0.01] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-300">Continuous Neural Synaptic Ingress</span>
            <span className="text-[10px] font-mono text-indigo-400 bg-indigo-400/10 px-2 py-0.5 rounded-full">Telemetry Real-time</span>
          </div>

          <div className="w-full h-32 relative mt-2">
            <svg viewBox="0 0 500 140" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0"/>
                </linearGradient>
              </defs>
              
              {/* Grid lines */}
              <line x1="0" y1="10" x2="500" y2="10" stroke="#ffffff" strokeOpacity="0.03" strokeDasharray="3" />
              <line x1="0" y1="45" x2="500" y2="45" stroke="#ffffff" strokeOpacity="0.03" strokeDasharray="3" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#ffffff" strokeOpacity="0.03" strokeDasharray="3" />
              <line x1="0" y1="115" x2="500" y2="115" stroke="#ffffff" strokeOpacity="0.03" strokeDasharray="3" />

              {/* Shaded Area */}
              <path
                d={`${getSvgPath(chartPoints)} L 500 135 L 0 135 Z`}
                fill="url(#chartGrad)"
                className="transition-all duration-1000 ease-in-out"
              />
              
              {/* Path Line */}
              <path
                d={getSvgPath(chartPoints)}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="2.5"
                className="transition-all duration-1000 ease-in-out"
              />

              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </svg>
          </div>
        </div>

        {/* Telemetry live system event logs */}
        <div className="lg:col-span-2 rounded-xl border border-white/5 bg-[#050508] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
            <span className="text-xs font-mono text-slate-400">Live Agent Action Log</span>
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          </div>

          <div className="flex-1 flex flex-col gap-2 overflow-y-auto max-h-[110px] pr-1 font-mono text-[10px]">
            {logs.map((log, index) => {
              const isSync = log.includes('Sync');
              const isError = log.includes('warning');
              const isAgent = log.includes('Agent-3');
              return (
                <div key={index} className="flex gap-1.5 leading-relaxed">
                  <span className="text-slate-600">[{10 + index}:55:23]</span>
                  <span className={isSync ? "text-indigo-400" : isError ? "text-rose-400" : isAgent ? "text-emerald-400" : "text-slate-300"}>
                    {log}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
