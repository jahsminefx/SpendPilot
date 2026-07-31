import React, { useState } from 'react';
import { Sparkles, X, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { api } from '../../api/axios';

export const AiAssistantModal = ({ onClose, onSuccess }) => {
  const [inputText, setInputText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setAnalyzing(true);
    setError('');

    try {
      const res = await api.post('/ai/parse-transaction', { text: inputText });
      const parsed = res.data?.data || res.data;
      setResult(parsed);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to analyze text with AI');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveTransaction = async () => {
    if (!result) return;
    setSaving(true);
    try {
      if (result.type === 'INCOME') {
        await api.post('/income', {
          source: result.title,
          customer: result.vendorOrCustomer || 'General Customer',
          amount: parseFloat(result.amount || 0),
          paymentMethod: result.paymentMethod || 'GTBank Transfer',
          incomeDate: new Date().toISOString().split('T')[0],
          notes: result.notes || 'Recorded via SpendPilot AI Assistant',
        });
      } else {
        await api.post('/expenses', {
          title: result.title,
          amount: parseFloat(result.amount || 0),
          vendor: result.vendorOrCustomer || 'Supplier',
          paymentMethod: result.paymentMethod || 'GTBank Transfer',
          expenseDate: new Date().toISOString().split('T')[0],
          notes: result.notes || 'Recorded via SpendPilot AI Assistant',
        });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save transaction');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 space-y-5 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">SpendPilot AI Assistant</h3>
              <p className="text-[10px] text-slate-400">Powered by OpenRouter AI</p>
            </div>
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

        {!result ? (
          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Type or paste what happened in plain English
              </label>
              <textarea
                rows={4}
                required
                placeholder='e.g. "I paid ₦45,000 for generator diesel fuel at Total Station using GTBank transfer" or "Dangote paid us ₦650,000 retainer today"'
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
                Cancel
              </button>
              <button
                type="submit"
                disabled={analyzing || !inputText.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-emerald-600/25"
              >
                {analyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Analyze with AI
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-slate-400">Transaction Type</span>
                <span className={`font-bold font-mono px-2 py-0.5 rounded ${result.type === 'INCOME' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  {result.type === 'INCOME' ? 'Money Received' : 'Money Spent'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Title / Item</span>
                <span className="font-semibold text-white">{result.title}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Amount</span>
                <span className="font-extrabold font-mono text-emerald-400">₦{Number(result.amount || 0).toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">{result.type === 'INCOME' ? 'Customer' : 'Supplier'}</span>
                <span className="font-medium text-white">{result.vendorOrCustomer}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Payment Method</span>
                <span className="font-medium text-white">{result.paymentMethod}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => setResult(null)}
                className="text-xs text-slate-400 hover:text-white font-semibold"
              >
                Re-analyze Different Text
              </button>
              <button
                onClick={handleSaveTransaction}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                Save Record
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
