import React from 'react';
import { X, CheckCircle, AlertTriangle, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export const AiInboxModal = ({ isOpen, onClose, expenses = [], incomes = [] }) => {
  if (!isOpen) return null;

  const activities = [
    { type: 'EXPENSE', title: 'Generator Diesel Purchase Recorded', amount: 85000, date: 'Today', status: 'Success' },
    { type: 'REVENUE', title: 'Customer Retainer Payment Received', amount: 1200000, date: 'Today', status: 'Success' },
    { type: 'ALERT', title: 'Fuel Budget Threshold Alert (86%)', amount: null, date: 'Today', status: 'Warning' },
    { type: 'HEALTH', title: 'Business Health Index Score Updated (86/100)', amount: null, date: 'Yesterday', status: 'Info' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl space-y-4">
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-white text-sm">SpendPilot AI Activity Inbox</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 max-h-96 overflow-y-auto text-xs">
          {activities.map((act, idx) => (
            <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              {act.status === 'Warning' ? (
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">{act.title}</span>
                  <span className="text-[10px] text-slate-500 font-mono">{act.date}</span>
                </div>
                {act.amount && (
                  <span className="text-emerald-400 font-mono font-bold text-[11px] block">
                    ₦{Number(act.amount).toLocaleString()}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
