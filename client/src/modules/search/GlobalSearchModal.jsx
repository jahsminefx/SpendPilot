import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

export const GlobalSearchModal = ({ isOpen, onClose, expenses = [], incomes = [], accounts = [], onNavigate }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const matchedExpenses = expenses.filter((e) => !query || e.title?.toLowerCase().includes(query.toLowerCase()));
  const matchedIncomes = incomes.filter((i) => !query || i.source?.toLowerCase().includes(query.toLowerCase()));
  const matchedAccounts = accounts.filter((a) => !query || a.name?.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-2xl p-4 space-y-4 shadow-2xl relative">
        <div className="relative flex items-center border-b border-slate-800 pb-3">
          <Search className="w-5 h-5 absolute left-3 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Universal Search across expenses, income, bank accounts, budgets... (Ctrl+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
          />
          <button onClick={onClose} className="absolute right-3 p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto text-sm">
          {matchedExpenses.length > 0 && (
            <div>
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Expenses ({matchedExpenses.length})</span>
              <div className="mt-2 space-y-1">
                {matchedExpenses.slice(0, 3).map((exp) => (
                  <div
                    key={exp.id}
                    onClick={() => {
                      onNavigate('expenses');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between hover:border-sky-500/50 cursor-pointer"
                  >
                    <span className="font-medium text-white">{exp.title}</span>
                    <span className="font-extrabold font-mono text-slate-200">₦{Number(exp.amount).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {matchedIncomes.length > 0 && (
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Income Inflows ({matchedIncomes.length})</span>
              <div className="mt-2 space-y-1">
                {matchedIncomes.slice(0, 3).map((inc) => (
                  <div
                    key={inc.id}
                    onClick={() => {
                      onNavigate('income');
                      onClose();
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between hover:border-emerald-500/50 cursor-pointer"
                  >
                    <span className="font-medium text-white">{inc.source}</span>
                    <span className="font-extrabold font-mono text-emerald-400">+₦{Number(inc.amount).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
