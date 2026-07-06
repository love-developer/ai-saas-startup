import React from 'react';
import { PageType } from './types';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import InteractiveShowcase from './components/InteractiveShowcase';
import PagesContent from './components/PagesContent';
import Footer from './components/Footer';
import { 
  COMPANIES, 
  WORKFLOW_STEPS, 
  AUTOMATION_CARDS, 
  TESTIMONIALS, 
  FAQS 
} from './saasData';
import { 
  Sparkles, 
  ArrowRight, 
  Cpu, 
  Database, 
  Layers, 
  Terminal, 
  HelpCircle, 
  ChevronDown, 
  Play, 
  Users, 
  Network 
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<PageType>('home');
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  // Auto-scroll to top when page changes
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-white selection:bg-indigo-500/30 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Dynamic continuous background cosmic dust effects */}
      <div className="fixed inset-0 pointer-events-none -z-50 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] bg-purple-500/5 blur-[180px] rounded-full" />
        <div className="absolute top-[40%] left-[30%] w-[350px] h-[350px] bg-pink-500/[0.03] blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Global Navigation Bar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* RENDER PAGES OR HOME */}
      {currentPage === 'home' ? (
        <main className="w-full">
          {/* ======================================= */}
          {/* 1. HERO SECTION */}
          {/* ======================================= */}
          <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Vision Statement */}
              <div className="lg:col-span-6 space-y-6 text-left">
                {/* Visual Pill Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-300">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
                  <span>The Matrixed AI Orchestrator Is Here</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-sans">
                  Autonomous agents. <br />
                  <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
                    Aligned perfectly.
                  </span>
                </h1>

                <p className="text-base text-slate-400 max-w-xl leading-relaxed">
                  Coordinate a mesh of collaborative AI workers. Build, inspect, and deploy self-healing workflows with persistent context vector indexes and low-latency sandboxes.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button 
                    onClick={() => setCurrentPage('pricing')}
                    className="w-full sm:w-auto relative group overflow-hidden px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 text-white font-medium text-sm transition-all hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Deploy Platform Free</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('product-showcase');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-all border border-white/10 hover:border-white/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Watch Sandbox Demo</span>
                  </button>
                </div>

                {/* Micro telemetry stat count */}
                <div className="border-t border-white/5 pt-6 mt-8 grid grid-cols-3 gap-6 font-mono text-xs">
                  <div>
                    <span className="text-slate-500 block">Ingress Latency</span>
                    <span className="text-white font-bold mt-1 block text-sm">&lt; 0.4ms</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Durable SLA</span>
                    <span className="text-white font-bold mt-1 block text-sm">99.99%</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Model Fallbacks</span>
                    <span className="text-white font-bold mt-1 block text-sm">Dynamic</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Simulated Live Telemetry Dashboard */}
              <div className="lg:col-span-6 relative w-full">
                <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none -z-10" />
                <Dashboard />
              </div>
            </div>
          </section>

          {/* ======================================= */}
          {/* 2. TRUSTED COMPANIES */}
          {/* ======================================= */}
          <section id="companies" className="border-y border-white/5 bg-[#050508]/40 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-6">
                Orchestrating workflows for high-performance teams
              </span>
              <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
                {COMPANIES.map((company, index) => (
                  <div key={index} className="flex items-center gap-2 text-slate-400 opacity-60 hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xl font-bold font-mono">{company.logo}</span>
                    <span className="text-sm font-semibold tracking-wide font-sans">{company.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ======================================= */}
          {/* 3. INTERACTIVE SHOWCASE */}
          {/* ======================================= */}
          <section id="product-showcase" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <InteractiveShowcase />
          </section>

          {/* ======================================= */}
          {/* 4. ANIMATED CORE FEATURES HIGHLIGHTS */}
          {/* ======================================= */}
          <section id="highlights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                Core Engine Properties
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
                Designed to eliminate pipeline downtime
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature Card 1 */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">Multi-Agent Consensus</h3>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    Agents evaluate inputs in parallel sandboxes, running consensus check loops before writing final records.
                  </p>
                </div>
                <button onClick={() => setCurrentPage('features')} className="text-xs text-indigo-400 hover:text-indigo-300 mt-6 flex items-center gap-1 cursor-pointer">
                  <span>Learn more</span> <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Feature Card 2 */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
                    <Database className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">Context Memory Vectors</h3>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    Binds dynamic episodic vector indices directly to task contexts, remembering previous actions with zero drift.
                  </p>
                </div>
                <button onClick={() => setCurrentPage('features')} className="text-xs text-purple-400 hover:text-purple-300 mt-6 flex items-center gap-1 cursor-pointer">
                  <span>Learn more</span> <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Feature Card 3 */}
              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-white/10 transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center mb-6">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">Self-Healing Execution</h3>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    Detects runtime schema divergences, intercepts timeouts, and issues recursive micro-fixes in milliseconds.
                  </p>
                </div>
                <button onClick={() => setCurrentPage('features')} className="text-xs text-pink-400 hover:text-pink-300 mt-6 flex items-center gap-1 cursor-pointer">
                  <span>Learn more</span> <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </section>

          {/* ======================================= */}
          {/* 5. WORKFLOW TIMELINE SECTION */}
          {/* ======================================= */}
          <section id="workflow-timeline" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                Workflow Lifecycle
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
                Chronicle of a synchronized event
              </h2>
              <p className="text-sm text-slate-400 mt-3">
                See exactly how Aether digests, schedules, delegates, and compiles task queries.
              </p>
            </div>

            {/* Timeline Visualizer Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {/* Background connector line */}
              <div className="hidden md:block absolute top-[44px] left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 -z-10" />

              {WORKFLOW_STEPS.map((step) => {
                const isCompleted = step.status === 'completed';
                const isActive = step.status === 'active';
                return (
                  <div key={step.id} className="rounded-xl border border-white/5 bg-[#050508]/60 p-5 relative overflow-hidden flex flex-col justify-between">
                    <div>
                      {/* Step index badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono font-bold text-slate-500">{step.phase}</span>
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold border ${
                          isCompleted 
                            ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-400' 
                            : isActive 
                            ? 'bg-purple-500/20 border-purple-500/40 text-purple-300 animate-pulse' 
                            : 'bg-white/5 border-white/5 text-slate-500'
                        }`}>
                          0{step.id}
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-white">{step.title}</h3>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{step.description}</p>
                    </div>

                    <div className="border-t border-white/5 pt-3 mt-4 text-[10px] font-mono flex items-center justify-between">
                      <span className="text-slate-500">Latency impact</span>
                      <span className={isCompleted || isActive ? "text-indigo-400 font-bold" : "text-slate-600"}>
                        {isCompleted ? "Completed" : isActive ? "Active..." : "Upcoming"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ======================================= */}
          {/* 6. AI AUTOMATION CARDS */}
          {/* ======================================= */}
          <section id="automation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                  Ready Deployments
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-snug">
                  Unleash continuous background workers
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Avoid maintaining fragile cron-chains or complex server triggers. Deploy Aether background workers that run indefinitely, monitoring databases, parsing streams, and adjusting outputs.
                </p>
                <div className="pt-2">
                  <button 
                    onClick={() => setCurrentPage('solutions')}
                    className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-xs tracking-wider uppercase border border-white/10 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>View solution matrices</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Automation cards listings on right */}
              <div className="lg:col-span-7 space-y-4">
                {AUTOMATION_CARDS.map((card, index) => (
                  <div key={index} className="p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-[#0c0c14]/50 hover:border-indigo-500/25 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-bold text-white">{card.title}</h3>
                      <p className="text-xs text-slate-400 max-w-md leading-relaxed">{card.description}</p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0 shrink-0 text-right">
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {card.efficiency}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                        Runtime: {card.runtime}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ======================================= */}
          {/* 7. CUSTOMER TESTIMONIALS */}
          {/* ======================================= */}
          <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/5 blur-[120px] pointer-events-none -z-10" />

            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                Success Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
                Endorsed by leading architects
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((test, index) => (
                <div key={index} className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none" />
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "{test.quote}"
                  </p>
                  
                  <div className="mt-8 flex items-center gap-3">
                    <img src={test.avatar} alt={test.author} className="w-10 h-10 rounded-full border border-white/10" />
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">{test.author}</h4>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">{test.role}, {test.company}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ======================================= */}
          {/* 8. PRICING PROMPT CARD */}
          {/* ======================================= */}
          <section id="pricing-prompt" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="rounded-2xl border border-white/5 bg-gradient-to-r from-indigo-950/15 via-purple-950/10 to-transparent p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl text-left">
                <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400">Claim credit package</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Claim your free orchestration sandboxes</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Start compiling multi-agent consensus pipelines today. Free tier grants 50,000 monthly operation credits with complete playground dashboard integration access.
                </p>
              </div>
              <button 
                onClick={() => setCurrentPage('pricing')}
                className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                Start free sandbox
              </button>
            </div>
          </section>

          {/* ======================================= */}
          {/* 9. FAQs ACCORDION */}
          {/* ======================================= */}
          <section id="faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                Frequently Asked Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
                Architectural Clearances
              </h2>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="rounded-xl border border-white/5 bg-white/[0.01] overflow-hidden">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors focus:outline-none cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-white tracking-wide">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-4 bg-[#050508]/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ======================================= */}
          {/* 10. CTA HERO SECTION */}
          {/* ======================================= */}
          <section id="cta" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[120px] pointer-events-none -z-10" />
            <div className="space-y-6 max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/10 inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" /> aether init
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Deploy autonomous intelligence today
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Connect your database records, trigger email notification pipelines, and coordinate autonomous workflows with pristine developer telemetry.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <button 
                  onClick={() => setCurrentPage('pricing')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-sm hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all cursor-pointer"
                >
                  Create free sandbox account
                </button>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-sm border border-white/10 transition-all cursor-pointer"
                >
                  Schedule Architectural Consultation
                </button>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <PagesContent currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}

      {/* Global Interactive Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
