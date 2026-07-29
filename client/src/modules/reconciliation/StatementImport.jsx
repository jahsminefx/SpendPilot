import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, Loader2, X } from 'lucide-react';
import { api } from '../../api/axios';

export const StatementImport = ({ accounts = [], onClose, onSuccess }) => {
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [csvText, setCsvText] = useState(`2026-07-25,GTBank Transfer - Dangote Logistics,150000,CREDIT,REF-9021
2026-07-26,TotalEnergies Fuel Generator,-45000,DEBIT,REF-9022
2026-07-27,Office Monthly Rent Payment,-350000,DEBIT,REF-9023`);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Parse CSV lines
      const lines = csvText.trim().split('\n');
      const transactions = lines.map((line) => {
        const [date, description, amount, type, reference] = line.split(',');
        return {
          date: date?.trim() || new Date().toISOString(),
          description: description?.trim() || 'Bank Line Item',
          amount: Math.abs(parseFloat(amount?.trim() || '0')),
          type: type?.trim().toUpperCase() === 'CREDIT' ? 'CREDIT' : 'DEBIT',
          reference: reference?.trim() || '',
        };
      });

      await api.post('/reconciliation/import', {
        accountId,
        statementDate: new Date().toISOString(),
        transactions,
      });

      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to import bank statement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Import Bank Statement (CSV)</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleImport} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Target Cash / Bank Account</label>
            <select
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
            >
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} (₦{Number(a.balance).toLocaleString()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Bank Statement Lines (CSV Format: Date, Description, Amount, Type, Reference)
            </label>
            <textarea
              rows={5}
              required
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 font-mono focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-3 text-xs text-sky-400">
            ✓ Smart Auto-Matching algorithm will compare statement items against recorded expenses and revenue.
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Import & Auto-Match Statement
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
