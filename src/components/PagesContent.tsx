import React from 'react';
import { PageType, FeatureItem, PricingTier, BlogPost, JobOpening } from '../types';
import { 
  FEATURES, 
  PRICING_TIERS, 
  BLOG_POSTS, 
  JOB_OPENINGS 
} from '../saasData';
import { 
  Cpu, 
  ArrowUpRight, 
  Check, 
  CheckCircle2, 
  Search, 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Send,
  Sparkles
} from 'lucide-react';

interface PagesContentProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export default function PagesContent({ currentPage, setCurrentPage }: PagesContentProps) {
  // Billing cycle toggle
  const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'annually'>('annually');
  
  // Blog categories & filter
  const [selectedBlogCategory, setSelectedBlogCategory] = React.useState<string>('All');
  const [blogSearchQuery, setBlogSearchQuery] = React.useState<string>('');

  // Careers category filter
  const [selectedDepartment, setSelectedDepartment] = React.useState<string>('All');
  const [selectedJob, setSelectedJob] = React.useState<JobOpening | null>(null);
  const [applySuccess, setApplySuccess] = React.useState(false);
  const [applicationForm, setApplicationForm] = React.useState({
    name: '',
    email: '',
    resume: '',
    coverLetter: ''
  });

  // Contact form submission
  const [contactForm, setContactForm] = React.useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmittingContact, setIsSubmittingContact] = React.useState(false);
  const [contactSuccess, setContactSuccess] = React.useState(false);
  const [geminiContactFeedback, setGeminiContactFeedback] = React.useState<string | null>(null);

  // Handle contact form submission and server API fallback call
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setIsSubmittingContact(true);
    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate an automated, highly professional response from the Aether AI executive team to ${contactForm.name} regarding their query: "${contactForm.message}". Acknowledge their company: "${contactForm.company || 'unspecified'}". Keep it under 100 words, elegant and elite.`,
          systemInstruction: 'You are the Chief AI Officer at Aether AI. Respond to inbound client queries with extreme professionalism, technical precision, and premium brand alignment.'
        })
      });
      if (response.ok) {
        const data = await response.json();
        setGeminiContactFeedback(data.text);
      } else {
        throw new Error('API failed');
      }
    } catch (err) {
      setGeminiContactFeedback(`Hello ${contactForm.name}, 

Thank you for contacting the Aether AI Enterprise Solutions team. We have received your query regarding system orchestration. 

A dedicated Solutions Architect from our San Francisco headquarters will evaluate your message and contact you with a customized proof-of-concept pipeline proposal within 4 business hours.

Best regards,
The Aether Enterprise Team`);
    } finally {
      setIsSubmittingContact(false);
      setContactSuccess(true);
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplySuccess(true);
    setTimeout(() => {
      setSelectedJob(null);
      setApplySuccess(false);
      setApplicationForm({ name: '', email: '', resume: '', coverLetter: '' });
    }, 4000);
  };

  // Filter Blog Posts
  const filteredBlogPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = selectedBlogCategory === 'All' || post.category === selectedBlogCategory;
    const matchesSearch = post.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(blogSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter Careers
  const filteredJobs = JOB_OPENINGS.filter(job => {
    return selectedDepartment === 'All' || job.department === selectedDepartment;
  });

  return (
    <div className="w-full bg-[#07070a] pt-28 pb-16">
      {/* ======================================= */}
      {/* 1. FEATURES PAGE */}
      {/* ======================================= */}
      {currentPage === 'features' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Platform Features
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Advanced Multi-Agent Architecture
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              Unlock complete task delegation, durable state memory loops, and fully compliant security runtimes built on custom deep-learning models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feat) => (
              <div key={feat.id} className="group relative rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] p-6 hover:border-indigo-500/30 transition-all duration-300 flex flex-col justify-between">
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{feat.title}</h3>
                  <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">{feat.description}</p>
                </div>
                {feat.metric && (
                  <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono">{feat.metricLabel}</span>
                    <span className="text-sm font-bold font-mono text-indigo-400">{feat.metric}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Interactive Feature Deep Dive Grid */}
          <div className="mt-20 rounded-2xl border border-white/5 bg-[#050508] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[100px] pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">Interactive Context Vector Loop</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 tracking-tight">Zero-Latency Memory Sync</h3>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                  Aether binds custom episodic long-term memory structures dynamically to each agent thread. When secondary agents are dispatched, context vector index weights synchronize in real time to prevent context drift and model hallucinatory sequences.
                </p>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-xs text-slate-300">Continuous 4096-dimensional embeddings cache</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-xs text-slate-300">Automated token clustering and pruning metrics</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-xs text-slate-300">Absolute SOC-2 compliant vector hosting options</span>
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl border border-white/10 bg-[#09090e] p-6 font-mono text-[11px] text-slate-400 space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-500 uppercase">context_vector_analyzer.rs</span>
                  <span className="text-emerald-400 flex items-center gap-1">● VERIFIED</span>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500">// Initialize cluster vector weights</p>
                  <p><span className="text-indigo-400">let</span> weights = <span className="text-purple-400">VectorIndex</span>::load(<span className="text-emerald-400">"shard_8492"</span>);</p>
                  <p><span className="text-indigo-400">let</span> query = <span className="text-emerald-400">"Retrieve last payment failure callback"</span>;</p>
                </div>
                <div className="space-y-1 border-t border-white/5 pt-4">
                  <p className="text-slate-500">// Return similarity dot product threshold</p>
                  <p><span className="text-indigo-400">let</span> similarity = weights.cosine_similarity(query);</p>
                  <p className="text-emerald-400 font-bold">Similarity Index: 0.9842 (Match found)</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 2. SOLUTIONS PAGE */}
      {/* ======================================= */}
      {currentPage === 'solutions' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Enterprise Solutions
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Engineered for Industry Leaders
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              Deploy custom, compliant multi-agent pipelines designed to handle real business complexity across financial transactions, scaling DevOps, and database systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Financial Auditing Solution */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400">Finance & Compliance</span>
                <h3 className="text-xl font-bold text-white mt-2">Autonomous Ledgers Auditing</h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Aether deploys isolated, sandbox code execution runners that query internal financial ledger accounts, verify compliance limits, detect transaction anomalies, and compile audit worksheets seamlessly.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">PostgreSQL</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Stripe Billing API</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Auto-Refining Workbooks</span>
                </div>
              </div>
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Operation efficiency:</span>
                <span className="text-emerald-400 font-bold">+92% Speed Increase</span>
              </div>
            </div>

            {/* Scale Customer Operations Solution */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-purple-400">Customer Success</span>
                <h3 className="text-xl font-bold text-white mt-2">Intelligent Ticketing Router</h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Avoid static routing rules. Deploy agent matrices that analyze sentiment, review payment histories, query Notion guides, and suggest optimized actions in real-time.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Zendesk / Hubspot</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Vector Embeddings</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Slack Alerts</span>
                </div>
              </div>
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Response latency:</span>
                <span className="text-emerald-400 font-bold">Reduced to 4.2 Seconds</span>
              </div>
            </div>

            {/* Self-Healing DevOps Pipelines */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-b from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-pink-400">DevOps & SRE</span>
                <h3 className="text-xl font-bold text-white mt-2">Self-Healing Event Monitors</h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Ingest log outputs from Kubernetes clusters or Vercel builds. When build warnings or exceptions are triggered, agents write corrective script proposals automatically.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Kubernetes API</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Vercel Webhooks</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">Auto-Correction loops</span>
                </div>
              </div>
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">System downtime:</span>
                <span className="text-emerald-400 font-bold">-88% Failures Prevented</span>
              </div>
            </div>

            {/* Custom Private Cloud Deployments */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400">Security & SRE</span>
                <h3 className="text-xl font-bold text-white mt-2">Isolated Sandbox Environments</h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Maintain total network sovereignty. Host agent micro-runtimes directly on AWS Nitro or Google Secure Enclaves with absolute key data insulation.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">SOC-2 Type II</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">HIPAA Compliant</span>
                  <span className="text-xs bg-white/5 border border-white/5 px-2.5 py-1 rounded-full text-slate-300">VPC Enclaves</span>
                </div>
              </div>
              <div className="border-t border-white/5 pt-6 mt-8 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500">Security audits:</span>
                <span className="text-emerald-400 font-bold">100% Zero leaks guarantee</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 3. PRICING PAGE */}
      {/* ======================================= */}
      {currentPage === 'pricing' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Pricing Options
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Simple, transparent scaling
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              Choose the ideal compute matrix. Seamlessly toggle between monthly and annual plans to claim 20% discount credits.
            </p>

            {/* Toggle Billing Period */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-white font-medium' : 'text-slate-500'}`}>Monthly billing</span>
              <button 
                type="button"
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annually' : 'monthly')}
                className="w-12 h-6 rounded-full bg-white/10 p-1 relative transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <span className={`block w-4 h-4 rounded-full bg-indigo-500 transition-transform ${billingCycle === 'annually' ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
              <span className={`text-sm ${billingCycle === 'annually' ? 'text-white font-medium' : 'text-slate-500'} flex items-center gap-1.5`}>
                <span>Annually</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier) => {
              const isPro = tier.name === "Pro Scale";
              const price = billingCycle === 'monthly' ? tier.priceMonthly : tier.priceAnnually;
              return (
                <div key={tier.name} className={`relative rounded-2xl border p-8 flex flex-col justify-between ${
                  isPro 
                    ? 'border-indigo-500/40 bg-[#0c0c14] shadow-[0_0_30px_rgba(99,102,241,0.15)]' 
                    : 'border-white/5 bg-white/[0.01]'
                }`}>
                  {isPro && tier.badge && (
                    <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20">
                      {tier.badge}
                    </span>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">{tier.name}</h3>
                    <p className="text-xs text-slate-500 mt-2.5 min-h-[40px]">{tier.description}</p>
                    <div className="mt-6 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-white tracking-tight">{price}</span>
                      {price !== "Custom" && (
                        <span className="text-xs font-mono text-slate-500">/ {billingCycle === 'monthly' ? 'mo' : 'mo (billed annually)'}</span>
                      )}
                    </div>

                    <div className="border-t border-white/5 pt-6 mt-6 space-y-3.5">
                      {tier.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-300 leading-normal">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (tier.name === "Enterprise") {
                        setCurrentPage('contact');
                      } else {
                        alert("Account deployment workflow launched. Ready to orchestrate!");
                      }
                    }}
                    className={`w-full py-3 rounded-xl mt-8 font-medium text-xs text-center tracking-wide transition-all active:scale-95 cursor-pointer ${
                      isPro 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:from-indigo-500 hover:to-purple-500' 
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    {tier.ctaText}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 4. ABOUT US PAGE */}
      {/* ======================================= */}
      {currentPage === 'about' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Our Vision
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Autonomous Intelligence, Redefined
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              We are a team of systems engineers, machine learning scientists, and product craftspeople dedicated to building high-performance AI runtimes that scale enterprise reliability seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">The Orchestration Imperative</h3>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                As the world transitions from single static chat widgets to matrixed networks of autonomous agents, traditional cron-jobs and script templates crumble under unexpected runtime exceptions.
              </p>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                We engineered Aether to serve as a production-grade orchestration engine. By unifying persistent memory indices with isolated code execution sandboxes, Aether enables developers to design complex task plans with supreme peace of mind.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/5 bg-white/[0.01] p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-50" />
              <div className="relative space-y-6">
                <div>
                  <h4 className="text-2xl font-bold font-mono text-indigo-400">2026</h4>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Founded in San Francisco, CA</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-mono text-purple-400">2B+</h4>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Pipeline operations processed globally</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold font-mono text-pink-400">99.99%</h4>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Durable uptime SLA threshold maintained</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 5. BLOG PAGE */}
      {/* ======================================= */}
      {currentPage === 'blog' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Technical Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Insights from our SRE team
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              Explore our architectural methodologies, consensus guidelines, and structural design breakthroughs.
            </p>

            {/* Live Search and Filters */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 max-w-xl mx-auto bg-white/[0.02] border border-white/5 rounded-xl p-2">
              <div className="relative flex-1 w-full flex items-center pl-3">
                <Search className="w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={blogSearchQuery}
                  onChange={(e) => setBlogSearchQuery(e.target.value)}
                  placeholder="Search technical insights..."
                  className="w-full bg-transparent border-none text-white text-xs py-2 px-3 focus:outline-none placeholder-slate-600"
                />
              </div>
              <div className="flex gap-2 w-full sm:w-auto shrink-0 justify-center">
                {['All', 'Engineering', 'Architecture', 'Design'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedBlogCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                      selectedBlogCategory === cat ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Blogs list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogPosts.length > 0 ? (
              filteredBlogPosts.map((post) => (
                <div key={post.id} className="group rounded-2xl border border-white/5 bg-white/[0.01] overflow-hidden hover:border-white/10 transition-all flex flex-col justify-between">
                  <div>
                    <div className="h-48 relative overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-4 left-4 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase font-bold text-indigo-400 bg-[#07070a]/90 backdrop-blur border border-indigo-500/20">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-slate-500 mb-3 font-mono">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>

                  <div className="p-6 border-t border-white/5 flex items-center gap-3">
                    <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full border border-white/10" />
                    <div>
                      <h4 className="text-xs font-bold text-white leading-none">{post.author.name}</h4>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">{post.author.role}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-slate-500 font-mono">
                No matching articles identified. Modify filter parameters.
              </div>
            )}
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 6. CAREERS PAGE */}
      {/* ======================================= */}
      {currentPage === 'careers' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
              Join Our Matrix
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
              Help us orchestrate tomorrow
            </h1>
            <p className="text-base text-slate-400 mt-4 leading-relaxed">
              We recruit elite engineers, meticulous designers, and critical systems developers. If you value pristine craft, deep focus, and technical elegance, we want to speak with you.
            </p>

            {/* Department Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {['All', 'Engineering', 'AI Research', 'Product & Design', 'Growth'].map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    selectedDepartment === dept ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left careers list */}
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div 
                  key={job.id} 
                  onClick={() => setSelectedJob(job)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedJob?.id === job.id 
                      ? 'border-indigo-500/40 bg-indigo-500/[0.02]' 
                      : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.02]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono uppercase text-indigo-400 tracking-wider font-semibold">{job.department}</span>
                      <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-2">{job.title}</h3>
                    <p className="text-xs text-slate-400 mt-1.5">{job.experience}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-mono"><Briefcase className="w-3.5 h-3.5" /> {job.type}</span>
                    <span className="text-indigo-400 flex items-center gap-1 font-mono hover:underline">Apply Now <ArrowUpRight className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Careers application form view */}
            <div className="rounded-2xl border border-white/10 bg-[#050508] p-6 relative">
              <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[100px] pointer-events-none -z-10" />
              {selectedJob ? (
                <div>
                  <div className="border-b border-white/5 pb-4 mb-5">
                    <span className="text-[10px] uppercase font-mono text-indigo-400">{selectedJob.department}</span>
                    <h3 className="text-lg font-bold text-white mt-1">{selectedJob.title}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {selectedJob.location} • <Briefcase className="w-3.5 h-3.5" /> {selectedJob.type}
                    </p>
                  </div>

                  {applySuccess ? (
                    <div className="text-center py-16 space-y-4">
                      <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-bold text-white">Application Received Successfully</h4>
                      <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                        Thank you for applying to Aether AI. Our human resources SRE coordinator will review your resume vector against the profile requirements and contact you within 48 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-mono text-slate-400 uppercase">Full Name</label>
                          <input 
                            type="text" 
                            required
                            value={applicationForm.name}
                            onChange={(e) => setApplicationForm({...applicationForm, name: e.target.value})}
                            className="w-full px-3 py-2.5 text-xs rounded-lg bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                            placeholder="Ada Lovelace"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-mono text-slate-400 uppercase">Email Address</label>
                          <input 
                            type="email" 
                            required
                            value={applicationForm.email}
                            onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
                            className="w-full px-3 py-2.5 text-xs rounded-lg bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                            placeholder="ada@lovelace.io"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-mono text-slate-400 uppercase">Resume Link / URL</label>
                        <input 
                          type="url" 
                          required
                          value={applicationForm.resume}
                          onChange={(e) => setApplicationForm({...applicationForm, resume: e.target.value})}
                          className="w-full px-3 py-2.5 text-xs rounded-lg bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                          placeholder="https://github.com/lovelace-resume.pdf"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-mono text-slate-400 uppercase">Brief cover overview statement</label>
                        <textarea 
                          rows={4}
                          value={applicationForm.coverLetter}
                          onChange={(e) => setApplicationForm({...applicationForm, coverLetter: e.target.value})}
                          className="w-full px-3 py-2.5 text-xs rounded-lg bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none" 
                          placeholder="Why are you excited to build multi-agent state compilers with Aether?"
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs tracking-wider uppercase transition-colors cursor-pointer"
                      >
                        Submit Pipeline Application
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="text-center py-20 text-slate-500 space-y-3">
                  <GraduationCap className="w-10 h-10 text-slate-600 mx-auto" />
                  <p className="text-sm">Select an open position on the left</p>
                  <p className="text-xs max-w-xs mx-auto">Review qualifications, experience constraints, and fill out our custom vector application form instantly.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 7. CONTACT PAGE */}
      {/* ======================================= */}
      {currentPage === 'contact' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information info on left */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-400/10 border border-indigo-500/10">
                  Contact Inquiries
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-4">
                  Let's design your pipeline
                </h1>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                  Have unique enterprise security needs? Need a HIPAA compliant isolated AWSNitro runner? Drop us a prompt. Our systems team responds with custom architectural guides.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-[10px] font-mono uppercase text-indigo-400">HQ Headquarters</span>
                  <p className="text-sm text-white mt-1">100 Pine Street, San Francisco, CA</p>
                  <span className="text-xs text-slate-500 font-mono block mt-1">Pacific Standby Time</span>
                </div>
                <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                  <span className="text-[10px] font-mono uppercase text-purple-400">Operational SLA Email</span>
                  <p className="text-sm text-white mt-1">enterprise@aether-ai.sh</p>
                  <span className="text-xs text-slate-500 font-mono block mt-1">High-priority ticket ingress</span>
                </div>
              </div>
            </div>

            {/* Form & AI feedback response loop on right */}
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#050508] p-6 md:p-8 relative">
              <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 blur-[100px] pointer-events-none -z-10" />
              
              {contactSuccess ? (
                <div className="space-y-6">
                  <div className="text-center py-4 space-y-3">
                    <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Pipeline Message Dispatched</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto">Your query was parsed into state vectors. Aether's automated team feedback auto-responder generated the follow-up suggestion below:</p>
                  </div>

                  {geminiContactFeedback && (
                    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/[0.02] p-5 font-mono text-[11px] leading-relaxed relative">
                      <div className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full text-[9px] font-bold text-indigo-400 bg-[#07070a] border border-indigo-500/20 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Gemini Instant AI Auto-Response
                      </div>
                      <pre className="whitespace-pre-line text-slate-300 font-sans">{geminiContactFeedback}</pre>
                    </div>
                  )}

                  <button 
                    onClick={() => {
                      setContactSuccess(false);
                      setGeminiContactFeedback(null);
                      setContactForm({ name: '', email: '', company: '', message: '' });
                    }} 
                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs transition-colors cursor-pointer"
                  >
                    Reset and Send New Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-slate-400 uppercase">Your Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        className="w-full px-3.5 py-3 text-xs rounded-xl bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                        placeholder="Ada Lovelace"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-slate-400 uppercase">Corporate Email</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        className="w-full px-3.5 py-3 text-xs rounded-xl bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                        placeholder="ada@lovelace.io"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-slate-400 uppercase">Company Name</label>
                    <input 
                      type="text" 
                      value={contactForm.company}
                      onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                      className="w-full px-3.5 py-3 text-xs rounded-xl bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                      placeholder="Lovelace Computing Ltd"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-slate-400 uppercase">Describe your technical query or objective</label>
                    <textarea 
                      rows={5}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      className="w-full px-3.5 py-3 text-xs rounded-xl bg-white/[0.02] border border-white/10 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none" 
                      placeholder="How can we help optimize your enterprise workflows?"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmittingContact}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmittingContact ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>Dispatched to Gemini server...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message & Trigger AI Responder</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 8. PRIVACY POLICY */}
      {/* ======================================= */}
      {currentPage === 'privacy' && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/5 pb-6 mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Privacy Policy</h1>
            <p className="text-xs font-mono text-slate-500 mt-2">Last Updated: July 5, 2026</p>
          </div>
          <div className="prose prose-invert text-slate-400 text-sm space-y-6 leading-relaxed">
            <p>
              At Aether AI, we hold our users' secure privacy in absolute high esteem. This Privacy Policy outlines the structural guidelines under which data is captured, vectorized, compiled, and synchronized across our multi-agent computational nodes.
            </p>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">1. Vector Memory Data Sovereignty</h3>
            <p>
              All contextual vectors, episodic memories, and system database integrations are hosted under strictly isolated containers. We never rent, trade, or analyze your model transaction schemas for external research purposes.
            </p>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">2. Secure Sandbox Isolation</h3>
            <p>
              Temporary files or logs generated inside our code execute sandboxes are instantly pruned and overwritten on task completions.
            </p>
          </div>
        </section>
      )}

      {/* ======================================= */}
      {/* 9. TERMS OF SERVICE */}
      {/* ======================================= */}
      {currentPage === 'terms' && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-white/5 pb-6 mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">Terms of Service</h1>
            <p className="text-xs font-mono text-slate-500 mt-2">Last Updated: July 5, 2026</p>
          </div>
          <div className="prose prose-invert text-slate-400 text-sm space-y-6 leading-relaxed">
            <p>
              Welcome to Aether AI. By utilizing our multi-agent orchestration dashboard, platform runtimes, and developer playgrounds, you agree to comply with the legal frameworks documented below.
            </p>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">1. Operations and Resource Credits</h3>
            <p>
              Credits consumed during pipeline executions are calculated precisely based on active model loops, perception tasks, and sandbox tool runs. Users agree to configure adequate billing limit alerts inside their Dashboard panels.
            </p>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">2. Acceptable Platform Usage</h3>
            <p>
              Users are strictly prohibited from utilizing code execute runtimes to launch malicious DDoS loops, vulnerability scanning targets, or unauthorized credential brute-force tasks.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
