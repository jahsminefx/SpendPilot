import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PricingPage: React.FC = () => {
  const comparison = [
    { feature: 'Team Members', free: '2', starter: '5', pro: '15', ent: 'Unlimited' },
    { feature: 'Double-Entry Ledger Engine', free: 'Basic', starter: 'Full', pro: 'Full', ent: 'Custom' },
    { feature: 'Monthly Expense Limit', free: 'Unlimited', starter: 'Unlimited', pro: 'Unlimited', ent: 'Unlimited' },
    { feature: 'Receipt Uploads', free: '50 / mo', starter: '500 / mo', pro: 'Unlimited', ent: 'Unlimited' },
    { feature: 'Departmental Budgets', free: '✕', starter: '3 Budgets', pro: 'Unlimited', ent: 'Unlimited' },
    { feature: 'Bank & POS Reconciliation', free: '✕', starter: '✓', pro: '✓', ent: '✓' },
    { feature: 'Multi-Branch Support', free: '✕', starter: '✕', pro: 'Up to 3', ent: 'Unlimited' },
    { feature: 'AI OCR & Advisor', free: '✕', starter: '100 OCRs', pro: '1,000 OCRs', ent: 'Custom' },
    { feature: 'API & Webhooks', free: '✕', starter: '✕', pro: '✓', ent: '✓' },
    { feature: 'Priority Support', free: 'Community', starter: 'Email', pro: '24/7 Chat', ent: 'Dedicated Rep' },
  ];

  return (
    <MarketingLayout
      title="Pricing Plans & Comparison - SpendPilot"
      description="Transparent pricing plans for African businesses. Choose between Free, Starter, Professional, and Enterprise tiers."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Flexible SaaS Plans</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Simple Pricing for Growing SMEs
          </h1>
          <p className="text-slate-400 text-lg">
            No hidden fees. Change or cancel your subscription at any time.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Free Starter</h3>
            <p className="text-3xl font-extrabold text-white">₦0</p>
            <p className="text-xs text-slate-400">For sole proprietors and micro businesses getting started.</p>
            <Link to="/register" className="block text-center py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl">Get Started Free</Link>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Starter</h3>
            <p className="text-3xl font-extrabold text-white">₦7,500 <span className="text-xs text-slate-400">/mo</span></p>
            <p className="text-xs text-slate-400">For small teams needing budget controls and bank tracking.</p>
            <Link to="/register" className="block text-center py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl">Start Trial</Link>
          </div>
          <div className="bg-slate-900 border-2 border-sky-500 rounded-3xl p-6 space-y-4 relative shadow-xl shadow-sky-500/10">
            <span className="absolute -top-3 right-4 bg-sky-500 text-white text-[9px] uppercase font-bold px-2.5 py-0.5 rounded-full">Popular</span>
            <h3 className="text-lg font-bold text-white">Professional</h3>
            <p className="text-3xl font-extrabold text-white">₦15,000 <span className="text-xs text-slate-400">/mo</span></p>
            <p className="text-xs text-slate-400">For expanding businesses requiring multi-branch ledger & AI.</p>
            <Link to="/register" className="block text-center py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl">Start Trial</Link>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Enterprise</h3>
            <p className="text-3xl font-extrabold text-white">Custom</p>
            <p className="text-xs text-slate-400">For multi-entity organizations with custom API integrations.</p>
            <Link to="/contact" className="block text-center py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl">Contact Sales</Link>
          </div>
        </div>

        {/* Feature Matrix Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-x-auto space-y-4">
          <h3 className="text-xl font-bold text-white">Detailed Feature Matrix</h3>
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-400">
              <tr>
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4">Free</th>
                <th className="py-3 px-4">Starter</th>
                <th className="py-3 px-4 text-sky-400">Pro</th>
                <th className="py-3 px-4">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {comparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 font-semibold text-white">{row.feature}</td>
                  <td className="py-3 px-4">{row.free}</td>
                  <td className="py-3 px-4">{row.starter}</td>
                  <td className="py-3 px-4 font-bold text-sky-400">{row.pro}</td>
                  <td className="py-3 px-4">{row.ent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </MarketingLayout>
  );
};
