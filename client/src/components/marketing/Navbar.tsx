import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, X, ChevronDown, Sparkles, Building2, Layers, Cpu, CreditCard, HelpCircle, FileText, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<'product' | 'solutions' | null>(null);
  const { token } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-white tracking-tight">SpendPilot</span>
              <span className="block text-[10px] text-sky-400 font-semibold tracking-wider uppercase -mt-1">
                FinOps Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Mega Menu: Product */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenu('product')}
              onMouseLeave={() => setMegaMenu(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  megaMenu === 'product' || isActive('/features') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                Product <ChevronDown className="w-4 h-4" />
              </button>

              {megaMenu === 'product' && (
                <div className="absolute top-full left-0 w-96 bg-slate-900/95 border border-slate-800 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl space-y-2 animate-in fade-in slide-in-from-top-2">
                  <Link to="/features" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800/60 transition-colors">
                    <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400"><Sparkles className="w-5 h-5" /></div>
                    <div>
                      <p className="text-sm font-semibold text-white">Features Overview</p>
                      <p className="text-xs text-slate-400">Expenses, Budgets, Ledger & Analytics</p>
                    </div>
                  </Link>
                  <Link to="/integrations" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800/60 transition-colors">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400"><Layers className="w-5 h-5" /></div>
                    <div>
                      <p className="text-sm font-semibold text-white">Integrations</p>
                      <p className="text-xs text-slate-400">Paystack, Flutterwave, Moniepoint, OPay</p>
                    </div>
                  </Link>
                  <Link to="/security" className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-800/60 transition-colors">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400"><Cpu className="w-5 h-5" /></div>
                    <div>
                      <p className="text-sm font-semibold text-white">Security & Audit</p>
                      <p className="text-xs text-slate-400">Enterprise encryption & NDPR compliance</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Mega Menu: Solutions */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenu('solutions')}
              onMouseLeave={() => setMegaMenu(null)}
            >
              <button
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  megaMenu === 'solutions' || isActive('/solutions') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'
                }`}
              >
                Solutions <ChevronDown className="w-4 h-4" />
              </button>

              {megaMenu === 'solutions' && (
                <div className="absolute top-full left-0 w-80 bg-slate-900/95 border border-slate-800 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl space-y-2 animate-in fade-in slide-in-from-top-2">
                  <Link to="/solutions#retail" className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800/60 text-sm font-medium text-slate-200 hover:text-white">
                    <Building2 className="w-4 h-4 text-sky-400" /> Retail & E-Commerce
                  </Link>
                  <Link to="/solutions#logistics" className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800/60 text-sm font-medium text-slate-200 hover:text-white">
                    <CreditCard className="w-4 h-4 text-emerald-400" /> Restaurants & Services
                  </Link>
                  <Link to="/solutions#construction" className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-800/60 text-sm font-medium text-slate-200 hover:text-white">
                    <Layers className="w-4 h-4 text-amber-400" /> Construction & Projects
                  </Link>
                </div>
              )}
            </div>

            <Link to="/pricing" className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isActive('/pricing') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'}`}>
              Pricing
            </Link>

            <Link to="/resources" className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isActive('/resources') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'}`}>
              Resources
            </Link>

            <Link to="/roadmap" className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isActive('/roadmap') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'}`}>
              Roadmap
            </Link>

            <Link to="/about" className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${isActive('/about') ? 'text-sky-400 bg-sky-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-900'}`}>
              About
            </Link>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {token ? (
              <Link
                to="/app"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-slate-800 p-6 space-y-4 animate-in slide-in-from-top">
          <nav className="space-y-2">
            <Link to="/features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Features
            </Link>
            <Link to="/solutions" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Solutions
            </Link>
            <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Pricing
            </Link>
            <Link to="/integrations" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Integrations
            </Link>
            <Link to="/resources" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Resources
            </Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              Blog
            </Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-medium text-slate-200">
              About
            </Link>
          </nav>
          <div className="border-t border-slate-800 pt-4 flex flex-col gap-3">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-slate-900 text-white font-semibold text-sm rounded-xl"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-sky-500 text-white font-semibold text-sm rounded-xl"
            >
              Start Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
