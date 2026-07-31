import React from 'react';
import { X, Landmark, ArrowRightLeft, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, Receipt, Plus } from 'lucide-react';

export const AccountDetailsDrawer = ({ account, isOpen, onClose, onTransferClick }) => {
  if (!isOpen || !account) return null;

  const isAsset = account.type === 'ASSET';
  const isRevenue = account.type === 'REVENUE';
  const isExpense = account.type === 'EXPENSE';

  const balanceTitle = isAsset
    ? 'Current Balance'
    : isRevenue
    ? 'Revenue Recorded'
    : 'Total Expense';

  const balanceColor = isAsset
    ? 'text-emerald-400'
    : isRevenue
    ? 'text-sky-400'
    : 'text-amber-400';

  const aiInsight = isAsset
    ? `${account.name} handles the primary liquidity for your business operations.`
    : isRevenue
    ? `Revenue recorded in ${account.name} contributes directly to net cash flow.`
    : `Expenses recorded under ${account.name} are monitored against monthly budget caps.`;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-lg h-full overflow-y-auto p-6 space-y-6 shadow-2xl relative animate-in slide-in-from-right duration-200">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">{account.name}</h3>
              <span className="text-xs text-slate-400 font-mono">Code: {account.code} • {account.type}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Balance Hero Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-2">
          <span className="text-xs text-slate-400 font-medium">{balanceTitle}</span>
          <p className={`text-3xl font-extrabold font-mono ${balanceColor}`}>
            ₦{Number(account.balance).toLocaleString()}
          </p>
          <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" /> Reconciled
            </span>
            <span className="text-slate-400">Status: Active</span>
          </div>
        </div>

        {/* AI Insight Box */}
        <div className="bg-gradient-to-tr from-slate-950 to-emerald-950/30 border border-emerald-500/20 rounded-2xl p-4 space-y-1.5 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-emerald-400">
            <Sparkles className="w-4 h-4" /> AI Account Insight
          </div>
          <p className="text-slate-300 leading-relaxed">{aiInsight}</p>
        </div>

        {/* Recent Transactions List */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-xs uppercase tracking-wider text-slate-400">Recent Account Activity</h4>
          <div className="space-y-2">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="font-semibold text-white block">Opening Balance Sync</span>
                <span className="text-[10px] text-slate-500 font-mono">2026-07-01</span>
              </div>
              <span className="font-mono font-bold text-emerald-400">+₦{Number(account.balance).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <h4 className="font-bold text-slate-400 text-xs uppercase tracking-wider mb-3">Quick Operations</h4>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onTransferClick}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-700 transition-all"
            >
              <ArrowRightLeft className="w-3.5 h-3.5 text-sky-400" /> Transfer Money
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-sky-500/20"
            >
              <Receipt className="w-3.5 h-3.5" /> View Ledger
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
