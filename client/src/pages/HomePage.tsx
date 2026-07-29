import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { ArrowRight, CheckCircle2, TrendingUp, Shield, BarChart3, ChevronDown, ChevronUp, Sparkles, Building, Wallet, Layers, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const HomePage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What makes SpendPilot different from basic expense trackers?',
      a: 'SpendPilot is built with a double-entry general ledger foundation tailored for African SMEs. Every expense or revenue automatically generates debits and credits, providing automated financial statements without requiring an accountant.',
    },
    {
      q: 'Can I track transactions from Nigerian banks and wallets?',
      a: 'Yes! SpendPilot natively supports GTBank, Access Bank, Moniepoint, OPay, POS wallets, and cash tracking for local business operations.',
    },
    {
      q: 'Is my financial data secure?',
      a: 'SpendPilot uses AES-256 encryption at rest, TLS 1.3 in transit, automated daily backups, role-based access control, and complete audit logging.',
    },
    {
      q: 'How does the free tier work?',
      a: 'The Free tier allows up to 2 team members, unlimited expense recording, default chart of accounts, and monthly financial summaries with no credit card required.',
    },
  ];

  return (
    <MarketingLayout
      title="Pilot Your Business Finances with Confidence"
      description="SpendPilot is the all-in-one Financial Operations Platform for African SMEs. Track expenses, manage double-entry accounting, control budgets, and forecast cash flow."
    >
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-sky-500/20 via-blue-600/10 to-indigo-600/20 blur-3xl opacity-60 pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          {/* Announcement Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-400">
            <Sparkles className="w-3.5 h-3.5" />
            Introducing SpendPilot 2.0 FinOps Engine
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Pilot Your Business Finances with <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">Confidence</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">
            Track expenses, manage budgets, automate double-entry accounting, monitor cash flow, and make smarter financial decisions—all in one secure platform.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-base rounded-2xl transition-all shadow-xl shadow-sky-500/25 flex items-center justify-center gap-2 group active:scale-95"
            >
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-base rounded-2xl transition-colors"
            >
              Book a Demo
            </Link>
          </div>

          {/* Realistic Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-10 max-w-5xl mx-auto"
          >
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl space-y-6">
              {/* Fake Window Controls */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="text-xs text-slate-400 font-mono ml-2">spendpilot.app/dashboard</span>
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  ● Live Ledger Active
                </span>
              </div>

              {/* Mock Dashboard Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Total Monthly Spend</p>
                  <p className="text-2xl font-bold text-white mt-2">₦4,850,000.00</p>
                  <p className="text-xs text-emerald-400 mt-1">↓ 12% vs last month</p>
                </div>
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Cash Balance (GTBank)</p>
                  <p className="text-2xl font-bold text-sky-400 mt-2">₦18,240,000.00</p>
                  <p className="text-xs text-slate-400 mt-1">Reconciled 10 mins ago</p>
                </div>
                <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Active Budget</p>
                  <p className="text-2xl font-bold text-amber-400 mt-2">78% Utilized</p>
                  <p className="text-xs text-amber-400/80 mt-1">₦350,000 remaining</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED BY SECTION */}
      <section className="py-12 border-y border-slate-800/60 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Trusted by 500+ growing African SMEs, Retailers & Logistics Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all">
            <span className="font-bold text-lg text-slate-300">ABC Ventures</span>
            <span className="font-bold text-lg text-slate-300">Warri Logistics</span>
            <span className="font-bold text-lg text-slate-300">Lagos Foods</span>
            <span className="font-bold text-lg text-slate-300">Benin Mart</span>
            <span className="font-bold text-lg text-slate-300">Kano Tech Hub</span>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Stop Losing Control of Your Business Cash Flow
          </h2>
          <p className="text-slate-400 text-base">
            Managing business finances with paper receipts and manual spreadsheets leads to cash leaks and stressful tax seasons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center font-bold">✕</div>
            <h3 className="text-lg font-bold text-white">Lost Paper Receipts</h3>
            <p className="text-sm text-slate-400">Cash expenses go unrecorded, resulting in inaccurate profit calculations and unaccounted leaks.</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">✕</div>
            <h3 className="text-lg font-bold text-white">Spreadsheet Overload</h3>
            <p className="text-sm text-slate-400">Disconnected Excel files break as teams grow, leading to formula errors and missing transactions.</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">✕</div>
            <h3 className="text-lg font-bold text-white">No Real-time Visibility</h3>
            <p className="text-sm text-slate-400">Business owners find out they ran out of cash weeks after it happened due to delayed month-end books.</p>
          </div>
        </div>
      </section>

      {/* HOW SPENDPILOT WORKS */}
      <section className="py-20 bg-slate-900/40 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">Simple 3-Step Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How SpendPilot Operates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 space-y-4 relative">
              <span className="text-5xl font-extrabold text-sky-500/20">01</span>
              <h3 className="text-xl font-bold text-white">Record & Capture</h3>
              <p className="text-sm text-slate-400">Log expenses or upload receipts via mobile camera. Categorize by vendor, account, and branch instantly.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 space-y-4 relative">
              <span className="text-5xl font-extrabold text-blue-500/20">02</span>
              <h3 className="text-xl font-bold text-white">Automate Ledger</h3>
              <p className="text-sm text-slate-400">The double-entry engine posts debit/credit journal entries automatically without requiring accounting expertise.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 space-y-4 relative">
              <span className="text-5xl font-extrabold text-indigo-500/20">03</span>
              <h3 className="text-xl font-bold text-white">Analyze & Scale</h3>
              <p className="text-sm text-slate-400">Monitor cash flow dashboards, generate monthly reports, track budget overruns, and scale your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 text-base">Start free and upgrade as your SME grows.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h3 className="text-xl font-bold text-white">Free Starter</h3>
            <p className="text-3xl font-extrabold text-white">₦0 <span className="text-sm font-normal text-slate-400">/mo</span></p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Up to 2 Team Members</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Expense Tracking & Search</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Basic Chart of Accounts</li>
            </ul>
            <Link to="/register" className="block text-center w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-sm transition-colors">Get Started Free</Link>
          </div>

          <div className="bg-slate-900 border-2 border-sky-500 rounded-3xl p-8 space-y-6 relative shadow-2xl shadow-sky-500/10">
            <span className="absolute -top-3.5 right-6 bg-sky-500 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">Most Popular</span>
            <h3 className="text-xl font-bold text-white">Professional</h3>
            <p className="text-3xl font-extrabold text-white">₦15,000 <span className="text-sm font-normal text-slate-400">/mo</span></p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400" /> Up to 10 Team Members</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400" /> Double-Entry Ledger Engine</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400" /> Departmental Budgets & Alerts</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-400" /> Receipt Uploads & Storage</li>
            </ul>
            <Link to="/register" className="block text-center w-full py-3 bg-sky-500 hover:bg-sky-400 text-white font-semibold rounded-xl text-sm transition-colors">Start 14-Day Free Trial</Link>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h3 className="text-xl font-bold text-white">Enterprise</h3>
            <p className="text-3xl font-extrabold text-white">Custom</p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited Team & Branches</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dedicated Account Manager</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Multi-Branch Consolidated Ledger</li>
            </ul>
            <Link to="/contact" className="block text-center w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl text-sm transition-colors">Contact Sales</Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</h2>
            <p className="text-slate-400 text-sm">Got questions about SpendPilot? We've got answers.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between font-bold text-white text-base"
                >
                  {faq.q}
                  {openFaq === idx ? <ChevronUp className="w-5 h-5 text-sky-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-sm text-slate-400 border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 text-center">
        <div className="bg-gradient-to-r from-sky-900/40 via-blue-900/30 to-indigo-900/40 border border-sky-500/30 rounded-3xl p-12 lg:p-16 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
            Ready to Take Control of Your Business Finances?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base">
            Join hundreds of business owners simplifying their expenses and general ledger with SpendPilot.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/register"
              className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold text-base rounded-2xl transition-all shadow-xl shadow-sky-500/25"
            >
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-base rounded-2xl"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
