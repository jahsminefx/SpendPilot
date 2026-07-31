import React from 'react';
import { Activity, CheckCircle2, TrendingUp } from 'lucide-react';

export const FinancialHealthWidget = ({ expenses = [], incomes = [], accounts = [], budgets = [] }) => {
  const totalIncome = incomes.reduce((sum, i) => sum + Number(i.amount), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const cashBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0);

  // Score Calculations (0 - 100)
  let score = 70; // Base score
  if (cashBalance > 500000) score += 10;
  if (totalIncome > totalExpenses) score += 10;
  if (budgets.some((b) => b.isExceeded)) score -= 15;

  const finalScore = Math.min(100, Math.max(10, score));

  let status = 'Healthy Business';
  let color = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
  if (finalScore < 50) {
    status = 'Needs Attention';
    color = 'text-amber-400 border-amber-500/30 bg-amber-500/10';
  } else if (finalScore < 30) {
    status = 'Action Required';
    color = 'text-red-400 border-red-500/30 bg-red-500/10';
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Business Health Score</h3>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${color}`}>{status}</span>
      </div>

      <div className="flex items-center justify-between pt-1">
        <div>
          <span className="text-4xl font-extrabold text-white font-mono">{finalScore}</span>
          <span className="text-slate-400 text-sm font-semibold"> / 100</span>
        </div>
        <div className="w-36 h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${finalScore}%` }} />
        </div>
      </div>

      <div className="text-xs text-slate-400 space-y-1.5 pt-2 border-t border-slate-800">
        <p className="flex items-center gap-1.5 text-slate-300">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          You have healthy cash available in your business accounts.
        </p>
        {totalIncome >= totalExpenses && (
          <p className="flex items-center gap-1.5 text-slate-300">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            You are bringing in more money than you spend this month.
          </p>
        )}
      </div>
    </div>
  );
};
