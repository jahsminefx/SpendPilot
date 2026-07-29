import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800/80">
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950/40 border border-slate-800 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <h3 className="text-2xl font-bold text-white tracking-tight">Stay ahead in SME Business Finance</h3>
            <p className="text-slate-400 text-sm">
              Subscribe to the SpendPilot FinOps Dispatch for weekly accounting tips, tax compliance guides, and cash flow strategies.
            </p>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="w-full sm:w-auto flex items-center gap-2">
            <input
              type="email"
              placeholder="Enter business email..."
              className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 w-full sm:w-72"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl text-sm transition-colors flex items-center gap-2 shrink-0"
            >
              Subscribe <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Brand info */}
        <div className="col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white">SpendPilot</span>
          </Link>
          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            The complete SME Financial Operations Platform. Powering expense tracking, double-entry accounting, budgeting, inventory, and automated reporting across Africa.
          </p>
          <p className="text-xs text-slate-500 font-mono">© {new Date().getFullYear()} SpendPilot Inc. All rights reserved.</p>
        </div>

        {/* Product Column */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">Product</p>
          <ul className="space-y-2">
            <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><Link to="/integrations" className="hover:text-white transition-colors">Integrations</Link></li>
            <li><Link to="/roadmap" className="hover:text-white transition-colors">Roadmap</Link></li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">Resources</p>
          <ul className="space-y-2">
            <li><Link to="/resources" className="hover:text-white transition-colors">Documentation</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">FinOps Blog</Link></li>
            <li><Link to="/security" className="hover:text-white transition-colors">Security & Trust</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
          </ul>
        </div>

        {/* Legal Column */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white">Legal & Company</p>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-white transition-colors">About SpendPilot</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
