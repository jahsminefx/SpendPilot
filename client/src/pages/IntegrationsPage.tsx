import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Layers, CheckCircle2, Clock } from 'lucide-react';

export const IntegrationsPage: React.FC = () => {
  const integrations = [
    { name: 'Paystack', category: 'Payment Gateway', status: 'Active', desc: 'Sync online customer payments directly into revenue accounts.' },
    { name: 'Flutterwave', category: 'Payment Gateway', status: 'Active', desc: 'Automate multi-currency invoice collection.' },
    { name: 'Moniepoint', category: 'POS & Banking', status: 'Active', desc: 'Reconcile daily POS merchant terminal collections.' },
    { name: 'OPay', category: 'Wallet & POS', status: 'Active', desc: 'Track wallet transfers and agent terminal payouts.' },
    { name: 'GTBank & Access Bank', category: 'Commercial Banking', status: 'Planned', desc: 'Automated bank feed synchronization.' },
    { name: 'Microsoft Excel & CSV', category: 'Reporting Export', status: 'Active', desc: 'Export monthly general ledger and expense statements.' },
    { name: 'Google Drive', category: 'Document Backup', status: 'Planned', desc: 'Automatic cloud backup of uploaded receipt images and PDFs.' },
    { name: 'Webhooks & REST API', category: 'Developer Tools', status: 'Planned', desc: 'Real-time event webhooks (`ExpenseCreated`, `InvoicePaid`).' },
  ];

  return (
    <MarketingLayout
      title="Integrations - SpendPilot FinOps"
      description="Connect SpendPilot with Paystack, Flutterwave, Moniepoint, OPay, Excel, and local African commercial banks."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Ecosystem Integration</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Connect Your SME Tools Seamlessly
          </h1>
          <p className="text-slate-400 text-lg">
            SpendPilot bridges local payment gateways, bank feeds, and reporting software into one unified general ledger.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((item, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-800 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  {item.status === 'Active' ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Live
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                      <Clock className="w-3 h-3" /> Planned
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </MarketingLayout>
  );
};
