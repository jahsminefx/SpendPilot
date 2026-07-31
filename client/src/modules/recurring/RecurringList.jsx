import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw, Calendar, CheckCircle2, PauseCircle, PlayCircle } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AddRecurringModal } from './AddRecurringModal';
import { api } from '../../api/axios';

export const RecurringList = () => {
  const [recurringItems, setRecurringItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchRecurring = async () => {
    setLoading(true);
    try {
      const res = await api.get('/recurring');
      const data = res.data?.data || res.data;
      setRecurringItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch recurring payments', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecurring();
  }, []);

  const toggleStatus = async (item) => {
    const newStatus = item.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    try {
      await api.patch(`/recurring/${item.id}/status`, { status: newStatus });
      fetchRecurring();
    } catch (err) {
      console.error('Failed to toggle status', err);
    }
  };

  const activeCount = recurringItems.filter((r) => r.status === 'ACTIVE').length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Recurring Payments</h2>
          <p className="text-sm text-slate-400">Automate recurring office rent, salaries, internet subscriptions, and client retainers</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-indigo-600/25 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Set Up Recurring Payment
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Active Payments"
          value={activeCount}
          subtitle="Automatic recording active"
          icon={RefreshCw}
          variant="indigo"
        />
        <MetricCard
          title="Total Scheduled"
          value={recurringItems.length}
          subtitle="Monthly & quarterly payments"
          icon={Calendar}
          variant="sky"
        />
        <MetricCard
          title="Status"
          value="100% Active"
          subtitle="Auto-recording active on due dates"
          icon={CheckCircle2}
          variant="emerald"
        />
      </div>

      {/* Recurring Table */}
      {recurringItems.length > 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
                <tr>
                  <th className="py-3.5 px-4">Payment Description</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">How Often</th>
                  <th className="py-3.5 px-4">Amount (₦)</th>
                  <th className="py-3.5 px-4">Next Due Date</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recurringItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-semibold text-white">{item.title}</td>
                    <td className="py-3.5 px-4 font-mono text-xs">
                      <Badge variant={item.type === 'INCOME' ? 'success' : 'default'}>{item.type === 'INCOME' ? 'Money In' : 'Money Out'}</Badge>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-mono">{item.frequency}</td>
                    <td className={`py-3.5 px-4 font-extrabold font-mono ${item.type === 'INCOME' ? 'text-emerald-400' : 'text-slate-200'}`}>
                      ₦{Number(item.amount).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-sky-400 font-mono">
                      {new Date(item.nextRunDate).toLocaleDateString('en-NG', { dateStyle: 'medium' })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => toggleStatus(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                          item.status === 'ACTIVE'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                        }`}
                      >
                        {item.status === 'ACTIVE' ? (
                          <>
                            <PauseCircle className="w-3.5 h-3.5" /> Pause
                          </>
                        ) : (
                          <>
                            <PlayCircle className="w-3.5 h-3.5" /> Resume
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          title="No recurring payments set up yet"
          description="Set up automatic recurring payments for office rent, staff salaries, or monthly client retainers."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl"
            >
              Set Up First Recurring Payment
            </button>
          }
        />
      )}

      {/* Modal */}
      {isModalOpen && (
        <AddRecurringModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            fetchRecurring();
          }}
        />
      )}
    </div>
  );
};
