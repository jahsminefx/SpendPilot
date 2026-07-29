import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Target, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  return (
    <MarketingLayout
      title="About SpendPilot"
      description="Learn about the mission, vision, core values, and story behind SpendPilot."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Our Story & Mission</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Empowering Every SME with Enterprise Financial Operations
          </h1>
          <p className="text-slate-400 text-lg">
            SpendPilot was created to provide African business owners with transparent, reliable, and automated financial tools.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4">
            <div className="p-3 w-fit rounded-2xl bg-sky-500/10 text-sky-400">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Our Mission</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              To eliminate financial opacity for African small and medium enterprises by providing a simple, double-entry financial platform that streamlines bookkeeping, budgets, taxes, and cash flow decision-making.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4">
            <div className="p-3 w-fit rounded-2xl bg-blue-500/10 text-blue-400">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">Why SpendPilot Was Built</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Having managed operational businesses across Nigeria and West Africa, our team recognized that SMEs suffer from missing paper receipts, un-reconciled bank balances, and high accounting errors. SpendPilot is the operating system built to solve this exact problem.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-white text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-2">
              <h4 className="font-bold text-white">1. Financial Integrity</h4>
              <p className="text-xs text-slate-400">Double-entry ledger accuracy with zero mathematical compromises.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-2">
              <h4 className="font-bold text-white">2. Localized Excellence</h4>
              <p className="text-xs text-slate-400">Native integration with local African banks, POS wallets, and tax frameworks.</p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-2">
              <h4 className="font-bold text-white">3. Customer Empowerment</h4>
              <p className="text-xs text-slate-400">Giving business owners clear cash flow visibility without needing an accounting degree.</p>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
