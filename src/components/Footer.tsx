import { PageType } from '../types';
import { Cpu, Github, Twitter, Linkedin, MessageSquareCode } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const links = {
    product: [
      { label: "Features", page: "features" as PageType },
      { label: "Solutions", page: "solutions" as PageType },
      { label: "Pricing", page: "pricing" as PageType }
    ],
    company: [
      { label: "About Us", page: "about" as PageType },
      { label: "Blog", page: "blog" as PageType },
      { label: "Careers", page: "careers" as PageType }
    ],
    legal: [
      { label: "Privacy Policy", page: "privacy" as PageType },
      { label: "Terms of Service", page: "terms" as PageType }
    ]
  };

  return (
    <footer id="footer" className="bg-[#040407] border-t border-white/5 py-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 p-[1px]">
                <div className="flex items-center justify-center w-full h-full bg-[#09090e] rounded-lg">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                Aether <span className="text-indigo-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-sm">
              The world-class autonomous agentic platform orchestration matrix, built for enterprise systems demanding extreme uptime, context memory vectors, and self-healing pipelines.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all">
                <MessageSquareCode className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links columns */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono text-white uppercase tracking-widest font-semibold">Product</h4>
            <ul className="space-y-2.5 text-sm">
              {links.product.map((item, idx) => (
                <li key={idx}>
                  <button onClick={() => { setCurrentPage(item.page); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors text-left">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono text-white uppercase tracking-widest font-semibold">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {links.company.map((item, idx) => (
                <li key={idx}>
                  <button onClick={() => { setCurrentPage(item.page); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors text-left">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono text-white uppercase tracking-widest font-semibold">Newsletter</h4>
            <p className="text-xs text-slate-500">Subscribe for technical deep dives on autonomous consensus and state synchronization under 10ms.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input 
                type="email" 
                placeholder="you@domain.com" 
                className="flex-1 px-3 py-2 text-xs rounded-lg bg-white/[0.02] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors" 
              />
              <button type="submit" className="px-3 py-2 text-xs font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Legal and systems metadata */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-600 gap-4">
          <div className="flex flex-wrap gap-4 md:gap-8 justify-center">
            <span>© 2026 Aether AI, Inc. All rights reserved.</span>
            {links.legal.map((item, idx) => (
              <button key={idx} onClick={() => { setCurrentPage(item.page); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-slate-400 transition-colors">
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Systems Online - Global Cluster</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
