import React, { useState } from 'react';
import { Plus, Tag, AlertTriangle, CheckCircle2, X, Loader2 } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { api } from '../../api/axios';

export const BudgetList = ({ budgets = [], categories = [], onBudgetAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    categoryId: categories[0]?.id || '',
    amount: '',
    period: 'MONTHLY',
    notifyThreshold: 80,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalBudgeted = budgets.reduce((sum, b) => sum + Number(b.amount), 0);
  const exceededCount = budgets.filter((b) => b.isExceeded).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/budgets', {
        ...formData,
        amount: parseFloat(formData.amount),
        notifyThreshold: parseInt(formData.notifyThreshold, 10),
      });
      setIsModalOpen(false);
      onBudgetAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't save this budget. Please check the amount and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Budgets & Spending Limits</h2>
          <p className="text-sm text-slate-400">Set monthly spending caps for fuel, rent, salaries, and utilities</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Set Budget
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Monthly Budgets"
          value={`₦${totalBudgeted.toLocaleString()}`}
          subtitle="Total allocated spending limits"
          icon={Tag}
          variant="amber"
        />
        <MetricCard
          title="Active Budgets"
          value={budgets.length}
          subtitle="Monitored spending categories"
          icon={CheckCircle2}
          variant="sky"
        />
        <MetricCard
          title="Over Budget Alert"
          value={exceededCount}
          subtitle={exceededCount > 0 ? 'Categories over limit' : 'All categories within budget'}
          icon={AlertTriangle}
          variant={exceededCount > 0 ? 'rose' : 'emerald'}
        />
      </div>

      {/* Budgets Grid */}
      {budgets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {budgets.map((b) => {
            const spent = Number(b.spent || 0);
            const cap = Number(b.amount || 0);
            const percent = cap > 0 ? Math.min(100, Math.round((spent / cap) * 100)) : 0;
            const isOver = spent > cap;

            return (
              <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-base">{b.category?.name || 'Category'}</span>
                  <Badge variant={isOver ? 'danger' : 'success'}>{isOver ? 'Over Budget' : 'Under Budget'}</Badge>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Spent: ₦{spent.toLocaleString()}</span>
                    <span className="text-slate-400 font-semibold">Cap: ₦{cap.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all ${isOver ? 'bg-red-500' : 'bg-amber-500'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                  <span className="text-slate-500 font-mono">Alert Threshold: {b.notifyThreshold}%</span>
                  <span className={`font-bold ${isOver ? 'text-red-400' : 'text-emerald-400'}`}>
                    {percent}% Spent
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No budgets set yet"
          description="Set spending limits to help you control how much your business spends each month."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl"
            >
              Set First Budget
            </button>
          }
        />
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Set Budget Limit</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Which category is this budget for?</label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Monthly Spending Limit (₦)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="100000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Alert me when spending reaches (% of budget)</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.notifyThreshold}
                  onChange={(e) => setFormData({ ...formData, notifyThreshold: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-amber-500/20"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
