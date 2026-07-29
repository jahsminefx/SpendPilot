import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Sparkles, Receipt, BookOpen, PieChart, Users, Lock, Bot, Layers, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FeaturesPage: React.FC = () => {
  const categories = [
    {
      title: 'Expense Management & Capture',
      icon: Receipt,
      description: 'Record, search, and categorize expenses effortlessly across all vendors and payment accounts.',
      features: [
        'Multi-field expense search (Vendor, Title, Description, Date)',
        'Payment method filtering (GTBank, OPay, POS Wallet, Cash)',
        'Receipt uploads with Cloud storage integration',
        'Split expense allocations',
      ],
    },
    {
      title: 'Double-Entry General Ledger',
      icon: BookOpen,
      description: 'Foundation for complete financial statements (P&L, Balance Sheet, Cash Flow, Trial Balance).',
      features: [
        'Automatic debit and credit journal entry generation',
        'Custom Chart of Accounts (Assets, Liabilities, Revenue, Expenses)',
        'Balanced journal line enforcement (Debits = Credits)',
        'Immutable transaction audit trail',
      ],
    },
    {
      title: 'Departmental Budgeting',
      icon: PieChart,
      description: 'Set spending caps per category and receive real-time threshold notifications.',
      features: [
        'Monthly & Quarterly category budgets',
        '80%, 90%, 100% threshold alert notifications',
        'Variance analysis vs actual spend',
      ],
    },
    {
      title: 'AI Financial Advisor & OCR',
      icon: Bot,
      description: 'Smart AI assistance to categorize expenses, extract receipt metrics, and forecast cash flow.',
      features: [
        'Automated receipt parsing (Vendor, Amount, Tax)',
        'Anomalous expense spending detection',
        'Conversational financial insights ("How much did fuel cost last month?")',
      ],
    },
  ];

  return (
    <MarketingLayout
      title="Features Overview - Powerful SME Financial Management"
      description="Explore SpendPilot's features: Double-Entry Ledger, Expense Tracking, Budget Alerts, AI Receipt OCR, Multi-Branch Support, and Automated Reports."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Complete Feature Breakdown</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Built for Financial Control and Operations
          </h1>
          <p className="text-slate-400 text-lg">
            Everything your growing business needs to maintain financial integrity, track cash flow, and simplify bookkeeping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{cat.description}</p>
                <ul className="space-y-2.5">
                  {cat.features.map((f, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-sky-900/40 to-blue-900/40 border border-sky-500/30 rounded-3xl p-10 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Experience SpendPilot Features Live</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Test expense creation, double-entry ledger postings, and analytics in your free organization account.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
          >
            Start Free Trial <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </MarketingLayout>
  );
};
