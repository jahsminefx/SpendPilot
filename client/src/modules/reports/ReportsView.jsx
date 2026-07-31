import React, { useState } from 'react';
import { FileText, Download, TrendingUp, DollarSign, PieChart, ShieldCheck } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { api } from '../../api/axios';

export const ReportsView = () => {
  const [loading, setLoading] = useState(false);

  const reports = [
    {
      id: 'performance',
      title: 'Business Performance Report',
      subtitle: 'Profit & Loss overview showing total sales revenue versus total expenses',
      icon: TrendingUp,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      id: 'cash-movement',
      title: 'Cash Movement Report',
      subtitle: 'Tracks all money entering and leaving your bank accounts and POS wallets',
      icon: DollarSign,
      color: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    },
    {
      id: 'budget-progress',
      title: 'Budget Progress Report',
      subtitle: 'Compares your actual monthly spending against your set budget limits',
      icon: PieChart,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
    {
      id: 'accounting-check',
      title: 'Accounting Check Report',
      subtitle: 'Verifies that all account debits and credits match across your business records',
      icon: ShieldCheck,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
  ];

  const handleDownloadReport = (reportId) => {
    alert(`Downloading your ${reportId} report...`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business Reports</h2>
          <p className="text-sm text-slate-400">Clear financial summaries of your business performance, cash movement, and spending</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Ready Reports"
          value="4 Reports"
          subtitle="Updated in real time"
          icon={FileText}
          variant="sky"
        />
        <MetricCard
          title="Tax Readiness"
          value="100% Compliant"
          subtitle="Ready for audit & tax filing"
          icon={ShieldCheck}
          variant="emerald"
        />
        <MetricCard
          title="Export Formats"
          value="PDF / Excel / CSV"
          subtitle="One-click report downloads"
          icon={Download}
          variant="indigo"
        />
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {reports.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${r.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{r.title}</h4>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed pt-1">{r.subtitle}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => handleDownloadReport(r.title)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl transition-all border border-slate-700"
                >
                  <Download className="w-3.5 h-3.5" /> Download Report
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
