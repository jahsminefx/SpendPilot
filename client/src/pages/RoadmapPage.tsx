import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';

export const RoadmapPage: React.FC = () => {
  const milestones = [
    { phase: 'Phase 0 & 1', title: 'MVP & Double-Entry Ledger Core', status: 'Completed', items: ['Identity & Multi-Tenancy', 'Expense Capture & Categories', 'Double-Entry Ledger Engine', 'Executive Dashboard with Recharts'] },
    { phase: 'Phase 2', title: 'Income & Bank Reconciliation', status: 'In Progress', items: ['GTBank / Moniepoint Feed Import', 'Income Sales Tracking', 'Cash Flow Forecast Widgets'] },
    { phase: 'Phase 3', title: 'Invoicing & Vendor Management', status: 'Upcoming', items: ['Custom Invoice PDF Generation', 'Recurring Invoices & Reminders', 'Purchase Orders'] },
    { phase: 'Phase 4', title: 'Payroll & Statutory Tax', status: 'Upcoming', items: ['Salary Structure Management', 'PAYE, NHF, Pension Auto-deductions', 'Digital Payslips'] },
    { phase: 'Phase 5', title: 'AI OCR & Mobile App', status: 'Future', items: ['Receipt Camera Scanner', 'AI Financial Advisory Chat', 'Offline PWA Sync'] },
  ];

  return (
    <MarketingLayout
      title="Public Product Roadmap - SpendPilot"
      description="View SpendPilot's development roadmap from Double-Entry Ledger Core to Invoicing, Payroll, AI OCR, and Mobile Apps."
    >
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Public Product Roadmap</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Our Vision for SME Financial Operations
          </h1>
          <p className="text-slate-400 text-lg">
            Follow our progress as we build the complete operating system for African businesses.
          </p>
        </div>

        <div className="space-y-8 relative border-l-2 border-slate-800 ml-4 lg:ml-32 pl-8">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative space-y-3">
              <span className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border-4 border-sky-500" />
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-sky-400">{m.phase}</span>
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                  m.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  m.status === 'In Progress' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'bg-slate-800 text-slate-400'
                }`}>
                  {m.status}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white">{m.title}</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {m.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-slate-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
};
