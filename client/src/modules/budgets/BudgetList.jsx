import React, { useState } from 'react';
import { Plus, PieChart, AlertTriangle, TrendingUp } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { api } from '../../api/axios';

export const BudgetList = ({ budgets, categories, onBudgetAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    categoryId: categories[0]?.id || '',
    amount: '',
    period: 'MONTHLY',
    notifyThreshold: 80,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalBudgeted = budgets.reduce((sum, b) => sum + Number(b.amount), 0);
  const totalSpent = budgets.reduce((sum, b) => sum + Number(b.spent), 0);
  const warningCount = budgets.filter((b) => b.isWarning).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/budgets', {
        ...formData,
        amount: parseFloat(formData.amount),
        notifyThreshold: Number(formData.notifyThreshold),
      });
      setIsModalOpen(false);
      onBudgetAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to create budget cap');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Departmental Budgeting</h2>
          <p className="text-sm text-slate-400">Set spending caps, monitor category variance, and receive alert warnings</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Create Budget
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Budgeted"
          value={`₦${totalBudgeted.toLocaleString()}`}
          subtitle="Allocated across categories"
          icon={PieChart}
          variant="sky"
        />
        <MetricCard
          title="Total Utilized"
          value={`₦${totalSpent.toLocaleString()}`}
          subtitle={`${totalBudgeted > 0 ? Math.round((totalSpent / totalBudgeted) * 100) : 0}% of budget spent`}
          icon={TrendingUp}
          variant="emerald"
        />
        <MetricCard
          title="Threshold Warnings"
          value={warningCount}
          subtitle="Categories approaching or exceeding cap"
          icon={AlertTriangle}
          variant={warningCount > 0 ? 'red' : 'emerald'}
        />
      </div>

      {/* Budgets Grid */}
      {budgets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {budgets.map((b) => (
            <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-base">{b.category?.name}</h4>
                  <p className="text-xs text-slate-400 font-mono uppercase">{b.period} Budget</p>
                </div>
                {b.isExceeded ? (
                  <Badge variant="danger">100% Exceeded</Badge>
                ) : b.isWarning ? (
                  <Badge variant="warning">{b.percentUsed}% Utilized</Badge>
                ) : (
                  <Badge variant="success">{b.percentUsed}% Utilized</Badge>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Spent: ₦{Number(b.spent).toLocaleString()}</span>
                  <span>Cap: ₦{Number(b.amount).toLocaleString()}</span>
                </div>
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      b.isExceeded ? 'bg-red-500' : b.isWarning ? 'bg-amber-500' : 'bg-sky-500'
                    }`}
                    style={{ width: `${Math.min(100, b.percentUsed)}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                <span>Remaining: <strong className="text-white font-mono">₦{Number(b.remaining).toLocaleString()}</strong></span>
                <span>Alert Threshold: <strong className="text-sky-400">{b.notifyThreshold || 80}%</strong></span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Category Budgets Created"
          description="Create your first budget cap to monitor expense threshold overruns."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl"
            >
              Create First Budget
            </button>
          }
        />
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Set Category Budget Cap</h3>
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Category</label>
                <select
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Budget Amount (₦)</label>
                <input
                  type="number"
                  required
                  placeholder="500000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Period</label>
                  <select
                    value={formData.period}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                  >
                    <option value="MONTHLY">Monthly</option>
                    <option value="QUARTERLY">Quarterly</option>
                    <option value="YEARLY">Yearly</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Alert Threshold (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={formData.notifyThreshold}
                    onChange={(e) => setFormData({ ...formData, notifyThreshold: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-400">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl">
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
