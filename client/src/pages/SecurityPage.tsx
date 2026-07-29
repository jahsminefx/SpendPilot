import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Lock, ShieldCheck, Database, Key, CheckCircle, Server } from 'lucide-react';

export const SecurityPage: React.FC = () => {
  const securityPillars = [
    { title: 'End-to-End Encryption', icon: Lock, desc: 'All data is encrypted using AES-256 at rest and TLS 1.3 in transit.' },
    { title: 'Soft Multi-Tenant Isolation', icon: Key, desc: 'Database access is strictly partitioned by organization ID middleware to eliminate data leaks.' },
    { title: 'Automated Daily Backups', icon: Database, desc: 'Continuous snapshot backups stored redundantly across multiple cloud regions.' },
    { title: 'Immutable Audit Logging', icon: Server, desc: 'Every user action captures WHO, WHAT, WHEN, PREVIOUS_VALUE, and NEW_VALUE.' },
  ];

  return (
    <MarketingLayout
      title="Security & Compliance - SpendPilot"
      description="Learn about SpendPilot's security architecture, encryption standards, data backup protocols, and NDPR compliance roadmap."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Enterprise Security</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Your Financial Data Built on Uncompromising Trust
          </h1>
          <p className="text-slate-400 text-lg">
            We employ bank-grade security protocols to safeguard your business receipts, general ledger, and bank balances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {securityPillars.map((sp, idx) => {
            const Icon = sp.icon;
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-4">
                <div className="p-3 w-fit rounded-2xl bg-sky-500/10 text-sky-400">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{sp.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{sp.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </MarketingLayout>
  );
};
