import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Scale, Printer } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { api } from '../../api/axios';

export const ReportsView = () => {
  const [pnl, setPnl] = useState(null);
  const [trialBalance, setTrialBalance] = useState(null);
  const [activeReport, setActiveReport] = useState('pnl');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [pnlRes, tbRes] = await Promise.all([
          api.get('/reports/pnl'),
          api.get('/reports/trial-balance'),
        ]);
        setPnl(pnlRes.data?.data || pnlRes.data);
        setTrialBalance(tbRes.data?.data || tbRes.data);
      } catch (err) {
        console.error('Failed to fetch financial reports', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Financial Reports & Statements</h2>
          <p className="text-sm text-slate-400">Audit-proof Profit & Loss statement and double-entry Trial Balance summary</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl transition-all border border-slate-700"
          >
            <Printer className="w-4 h-4 text-sky-400" />
            Print Report
          </button>
        </div>
      </div>

      {/* Report Switcher Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveReport('pnl')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeReport === 'pnl' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Profit & Loss Statement
        </button>
        <button
          onClick={() => setActiveReport('tb')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeReport === 'tb' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Double-Entry Trial Balance
        </button>
      </div>

      {/* P&L Report View */}
      {activeReport === 'pnl' && pnl && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <MetricCard
              title="Total Revenue"
              value={`₦${Number(pnl.totalRevenue || 0).toLocaleString()}`}
              subtitle="Total Invoiced / Collected Income"
              icon={TrendingUp}
              variant="emerald"
            />
            <MetricCard
              title="Total Operating Expenses"
              value={`₦${Number(pnl.totalExpenses || 0).toLocaleString()}`}
              subtitle="All category expenditures"
              icon={TrendingDown}
              variant="red"
            />
            <MetricCard
              title="Net Net Income"
              value={`₦${Number(pnl.netIncome || 0).toLocaleString()}`}
              subtitle={pnl.isProfitable ? 'Net Operating Profit' : 'Net Operating Loss'}
              icon={Scale}
              variant={pnl.isProfitable ? 'sky' : 'amber'}
            />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-bold text-white text-lg">Expense Category Breakdown</h3>
              <Badge variant="info">{pnl.period}</Badge>
            </div>

            <div className="space-y-3">
              {pnl.categoryBreakdown?.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-800/50 text-sm">
                  <span className="text-slate-300 font-medium">{cat.category}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-400 font-mono">{cat.percentage}% of total</span>
                    <span className="font-bold text-white font-mono">₦{Number(cat.amount).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Trial Balance Report View */}
      {activeReport === 'tb' && trialBalance && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-white text-lg">General Ledger Trial Balance</h3>
              <p className="text-xs text-slate-400">Verifies debit and credit equality across all chart of accounts</p>
            </div>
            <Badge variant={trialBalance.isBalanced ? 'success' : 'danger'}>
              {trialBalance.isBalanced ? 'Balanced: Debits = Credits' : 'Unbalanced Warning'}
            </Badge>
          </div>

          <div className="divide-y divide-slate-800/60">
            {trialBalance.accounts?.map((acc, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">{acc.code}</span>
                  <span className="font-medium text-white">{acc.name}</span>
                </div>
                <div className="flex items-center gap-8 font-mono">
                  <span className="text-slate-300 w-28 text-right">
                    {acc.debit > 0 ? `₦${Number(acc.debit).toLocaleString()}` : '-'}
                  </span>
                  <span className="text-slate-300 w-28 text-right">
                    {acc.credit > 0 ? `₦${Number(acc.credit).toLocaleString()}` : '-'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t-2 border-slate-700 flex justify-between font-bold text-base text-white">
            <span>Total Ledger Position</span>
            <div className="flex items-center gap-8 font-mono">
              <span className="text-emerald-400 w-28 text-right">₦{Number(trialBalance.totalDebits || 0).toLocaleString()}</span>
              <span className="text-sky-400 w-28 text-right">₦{Number(trialBalance.totalCredits || 0).toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
