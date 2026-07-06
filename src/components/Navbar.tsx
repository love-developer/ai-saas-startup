import React from 'react';
import { PageType } from '../types';
import { 
  Cpu, 
  Menu, 
  X, 
  ArrowUpRight, 
  ChevronDown, 
  Building2, 
  Briefcase, 
  BookOpen, 
  Mail, 
  Sparkles, 
  Layers 
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

interface NavSubItem {
  label: string;
  description: string;
  page: PageType;
  icon: React.ComponentType<{ className?: string }>;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<'product' | 'company' | 'resources' | null>(null);
  const [mobileOpenGroups, setMobileOpenGroups] = React.useState<Record<string, boolean>>({
    product: false,
    company: false,
    resources: false,
  });

  const productItems: NavSubItem[] = [
    { label: 'Features', description: 'Advanced AI orchestrator capabilities', page: 'features', icon: Cpu },
    { label: 'Solutions', description: 'Bespoke corporate system integrations', page: 'solutions', icon: Layers },
    { label: 'Pricing', description: 'Flexible plans & scalable credits', page: 'pricing', icon: Sparkles },
  ];

  const companyItems: NavSubItem[] = [
    { label: 'About Us', description: 'Our history, mission, & technology', page: 'about', icon: Building2 },
    { label: 'Careers', description: 'Join our high-performance AI team', page: 'careers', icon: Briefcase },
  ];

  const resourceItems: NavSubItem[] = [
    { label: 'Blog', description: 'Engineering, design, & AI insights', page: 'blog', icon: BookOpen },
    { label: 'Contact', description: 'Connect with support & partnerships', page: 'contact', icon: Mail },
  ];

  const groups: { key: 'product' | 'company' | 'resources'; label: string; items: NavSubItem[] }[] = [
    { key: 'product', label: 'Product', items: productItems },
    { key: 'company', label: 'Company', items: companyItems },
    { key: 'resources', label: 'Resources', items: resourceItems },
  ];

  const toggleMobileGroup = (key: string) => {
    setMobileOpenGroups(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <nav id="navbar" className="fixed top-0 left-0 w-full z-50 bg-[#07070a]/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[1px]">
              <div className="flex items-center justify-center w-full h-full bg-[#09090e] rounded-xl">
                <Cpu className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="absolute inset-0 bg-indigo-500/30 blur-md rounded-xl -z-10 animate-pulse" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Aether <span className="text-indigo-400">AI</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 h-full">
            <button
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1.5 cursor-pointer ${
                currentPage === 'home' ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Home
              {currentPage === 'home' && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
              )}
            </button>

            {groups.map((group) => {
              const isGroupActive = group.items.some(item => item.page === currentPage);
              const isOpen = activeDropdown === group.key;

              return (
                <div
                  key={group.key}
                  className="relative py-6 flex items-center"
                  onMouseEnter={() => setActiveDropdown(group.key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                      isGroupActive || isOpen ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {isOpen && (
                    <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-80 bg-[#09090e]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-[0_10px_40px_rgba(0,0,0,0.5),0_0_50px_rgba(99,102,241,0.1)] transition-all duration-300 transform origin-top">
                      <div className="space-y-1">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const isItemActive = currentPage === item.page;
                          return (
                            <button
                              key={item.page}
                              onClick={() => {
                                setCurrentPage(item.page);
                                setActiveDropdown(null);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer group/item ${
                                isItemActive 
                                  ? 'bg-indigo-600/10 border-l-2 border-indigo-500 text-white' 
                                  : 'hover:bg-white/5 text-slate-300 hover:text-white'
                              }`}
                            >
                              <div className={`p-2 rounded-lg transition-colors duration-200 ${
                                isItemActive 
                                  ? 'bg-indigo-500/20 text-indigo-400' 
                                  : 'bg-white/5 text-slate-400 group-hover/item:bg-indigo-500/10 group-hover/item:text-indigo-400'
                              }`}>
                                <Icon className="w-4 h-4" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-semibold tracking-wide">{item.label}</p>
                                <p className="text-xs text-slate-400 font-medium leading-relaxed mt-0.5">{item.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium text-sm transition-all border border-white/10 hover:border-white/20 active:scale-95 cursor-pointer"
            >
              Log In
            </button>
            <button 
              onClick={() => setCurrentPage('pricing')}
              className="relative group overflow-hidden px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-sm transition-all hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#07070a] border-b border-white/5 px-4 pt-2 pb-6 space-y-3">
          {/* Home */}
          <button
            onClick={() => {
              setCurrentPage('home');
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'bg-indigo-600/10 text-indigo-400 border-l-2 border-indigo-500 font-bold'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            Home
          </button>

          {/* Accordion Groups */}
          {groups.map((group) => {
            const isGroupOpen = mobileOpenGroups[group.key];
            const isAnySubActive = group.items.some(item => item.page === currentPage);

            return (
              <div key={group.key} className="space-y-1">
                <button
                  onClick={() => toggleMobileGroup(group.key)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
                    isAnySubActive 
                      ? 'text-white bg-white/5' 
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 text-slate-400 ${isGroupOpen ? 'rotate-180 text-white' : ''}`} />
                </button>

                {isGroupOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 border-l border-white/5 ml-4">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isItemActive = currentPage === item.page;
                      return (
                        <button
                          key={item.page}
                          onClick={() => {
                            setCurrentPage(item.page);
                            setIsOpen(false);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer ${
                            isItemActive 
                              ? 'bg-indigo-600/10 text-indigo-400 font-bold' 
                              : 'text-slate-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <Icon className="w-4 h-4 mt-1 shrink-0" />
                          <div>
                            <p className="text-sm font-semibold">{item.label}</p>
                            <p className="text-xs text-slate-500 font-medium mt-0.5 leading-relaxed">{item.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Mobile Buttons */}
          <div className="pt-4 flex flex-col gap-3 px-4 border-t border-white/5 mt-4">
            <button 
              onClick={() => { setCurrentPage('contact'); setIsOpen(false); }}
              className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-center border border-white/10 transition-all cursor-pointer"
            >
              Log In
            </button>
            <button 
              onClick={() => { setCurrentPage('pricing'); setIsOpen(false); }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-center shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

