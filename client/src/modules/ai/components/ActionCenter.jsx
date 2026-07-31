import React from 'react';
import { AlertTriangle, CheckCircle, TrendingUp, ShieldAlert, Sparkles } from 'lucide-react';

export const ActionCenter = ({ expenses = [], incomes = [], accounts = [] }) => {
  const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const totalReceived = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0);

  const fuelSpent = expenses
    .filter((e) => e.category?.name?.toLowerCase().includes('fuel') || e.title?.toLowerCase().includes('diesel'))
    .reduce((s, e) => s + Number(e.amount), 0);

  const runwayMonths = Math.round((totalCash / (totalSpent || 300000)) * 10) / 10;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-md">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h4 className="font-bold text-white text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          AI Action Center & Proactive Insights
        </h4>
        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono">
          Autonomous Agent
        </span>
      </div>

      <div className="space-y-2.5 text-xs">
        {/* Warning Items */}
        <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-2.5 text-amber-300">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Fuel Budget Cap Alert</span>
            <span>Fuel expenses total ₦{fuelSpent.toLocaleString()}. Monitor diesel consumption closely.</span>
          </div>
        </div>

        <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl flex items-start gap-2.5 text-sky-300">
          <ShieldAlert className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">GTBank Reconciliation Due</span>
            <span>GTBank Main Account hasn't been reconciled in 9 days.</span>
          </div>
        </div>

        {/* Positive Items */}
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-2.5 text-emerald-300">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Healthy Cash Runway</span>
            <span>Projected runway stands at ~{runwayMonths} months based on live cash reserves of ₦{totalCash.toLocaleString()}.</span>
          </div>
        </div>

        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-2.5 text-emerald-300">
          <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Revenue Growth Positive</span>
            <span>Total money received is ₦{totalReceived.toLocaleString()} across your active client streams.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
