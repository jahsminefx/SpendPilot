import React from 'react';
import { X, ArrowDownRight, Building2, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const IncomeDetails = ({ income, onClose }) => {
  if (!income) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-5 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Revenue Entry Details</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-1">
            <span className="text-xs text-slate-400 font-mono">Amount Received</span>
            <p className="text-3xl font-extrabold text-emerald-400 font-mono">₦{Number(income.amount).toLocaleString()}</p>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Income Source</span>
              <span className="font-bold text-white">{income.source}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Customer / Client</span>
              <span className="font-medium text-white">{income.customer || 'General Customer'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Payment Method</span>
              <span className="font-medium text-white">{income.paymentMethod}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Reference No.</span>
              <span className="font-mono text-xs text-sky-400">{income.referenceNumber || 'N/A'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Date Received</span>
              <span className="font-medium text-white">{new Date(income.incomeDate).toLocaleDateString('en-NG', { dateStyle: 'medium' })}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/60">
              <span className="text-slate-400">Ledger Status</span>
              <Badge variant="success">Balanced Journal Posted</Badge>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm rounded-xl"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
