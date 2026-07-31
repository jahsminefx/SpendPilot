import React from 'react';
import { CheckCircle2, XCircle, Edit3, ShieldCheck, Zap } from 'lucide-react';

export const ConfirmationCard = ({ pendingState, onConfirm, onCancel, onAccountSelect }) => {
  if (!pendingState) return null;

  const isExpense = pendingState.intent === 'EXPENSE';
  const isRevenue = pendingState.intent === 'REVENUE';
  const isTransfer = pendingState.intent === 'TRANSFER';

  const amountStr = Number(pendingState.amount || 0).toLocaleString();
  const accountName = pendingState.account?.name || pendingState.fromAccount?.name || 'GTBank Main Account';
  const categoryName = pendingState.category || 'General';

  // Calculate confidence score (default 98% if parameters present)
  const confidencePct = pendingState.amount ? 98 : 75;

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-4 shadow-xl my-2 max-w-md">
      {/* Header with Confidence Badge */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
        <span className="text-xs font-bold text-white flex items-center gap-1.5 font-mono uppercase">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          {isExpense ? 'Expense Summary' : isRevenue ? 'Money Received Summary' : 'Internal Transfer Summary'}
        </span>
        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono flex items-center gap-1">
          <Zap className="w-3 h-3" /> Confidence {confidencePct}%
        </span>
      </div>

      {/* Itemized Grid */}
      <div className="space-y-2 text-xs">
        {isTransfer ? (
          <>
            <div className="flex justify-between">
              <span className="text-slate-400">From Account</span>
              <span className="font-semibold text-white">{pendingState.fromAccount?.name || 'Cash Vault'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">To Account</span>
              <span className="font-semibold text-emerald-400">{pendingState.toAccount?.name || 'Moniepoint POS'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Transfer Amount</span>
              <span className="font-extrabold font-mono text-emerald-400">₦{amountStr}</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex justify-between">
              <span className="text-slate-400">Category</span>
              <span className="font-semibold text-white">{categoryName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Description</span>
              <span className="font-semibold text-white">{pendingState.description || 'Business Transaction'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Amount</span>
              <span className="font-extrabold font-mono text-emerald-400">₦{amountStr}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">{isExpense ? 'Paid From' : 'Deposited To'}</span>
              <span className="font-semibold text-sky-400">{accountName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Effective Date</span>
              <span className="font-medium text-slate-300">Today</span>
            </div>
          </>
        )}
      </div>

      {/* Double-Entry Journal Entry Preview */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-[11px] space-y-1 font-mono">
        <span className="text-[10px] text-slate-400 font-bold block mb-1">JOURNAL ENTRY PREVIEW:</span>
        {isExpense && (
          <>
            <div className="text-emerald-400">DEBIT  [{categoryName}] ₦{amountStr}</div>
            <div className="text-sky-400">CREDIT [{accountName}] ₦{amountStr}</div>
          </>
        )}
        {isRevenue && (
          <>
            <div className="text-sky-400">DEBIT  [{accountName}] ₦{amountStr}</div>
            <div className="text-emerald-400">CREDIT [Sales Revenue] ₦{amountStr}</div>
          </>
        )}
        {isTransfer && (
          <>
            <div className="text-emerald-400">DEBIT  [{pendingState.toAccount?.name || 'Moniepoint'}] ₦{amountStr}</div>
            <div className="text-sky-400">CREDIT [{pendingState.fromAccount?.name || 'Cash Vault'}] ₦{amountStr}</div>
          </>
        )}
      </div>

      {/* Account Suggestion Quick Buttons */}
      <div className="space-y-1.5 pt-1">
        <span className="text-[10px] text-slate-400">Click to switch account:</span>
        <div className="flex flex-wrap gap-1.5">
          {['GTBank', 'Cash Vault', 'Moniepoint', 'OPay'].map((acc) => (
            <button
              key={acc}
              onClick={() => onAccountSelect(acc)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-all border ${
                accountName.toLowerCase().includes(acc.toLowerCase().split(' ')[0])
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300'
              }`}
            >
              {acc}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
        <button
          onClick={onConfirm}
          className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-600/20"
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> Confirm & Save
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-800 rounded-xl font-bold text-xs transition-all flex items-center gap-1"
        >
          <XCircle className="w-3.5 h-3.5" /> Cancel
        </button>
      </div>
    </div>
  );
};
