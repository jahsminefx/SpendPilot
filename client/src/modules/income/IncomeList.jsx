import React, { useState } from 'react';
import { Plus, TrendingUp, ArrowDownRight, Search, Calendar, UserCheck } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AddIncomeModal } from './AddIncomeModal';
import { IncomeDetails } from './IncomeDetails';

export const IncomeList = ({ incomes = [], accounts = [], categories = [], onIncomeAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIncome, setSelectedIncome] = useState(null);
  const [search, setSearch] = useState('');

  const totalIncome = incomes.reduce((sum, i) => sum + Number(i.amount), 0);
  const recentCount = incomes.length;

  const filteredIncomes = incomes.filter((i) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      i.source?.toLowerCase().includes(term) ||
      i.customer?.toLowerCase().includes(term) ||
      i.referenceNumber?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Income & Revenue Management</h2>
          <p className="text-sm text-slate-400">Record sales revenue, client retainers, and track bank inflows</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-emerald-600/25 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Record Income
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Recorded Revenue"
          value={`₦${totalIncome.toLocaleString()}`}
          subtitle="YTD Total Bank & Cash Inflows"
          icon={TrendingUp}
          variant="emerald"
        />
        <MetricCard
          title="Income Records"
          value={recentCount}
          subtitle="Total verified sales receipts"
          icon={ArrowDownRight}
          variant="sky"
        />
        <MetricCard
          title="Ledger Integration"
          value="Auto-Posted"
          subtitle="DEBIT Cash / CREDIT Revenue"
          icon={UserCheck}
          variant="indigo"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search income by source, customer, or reference number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Income Table */}
      {filteredIncomes.length > 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
                <tr>
                  <th className="py-3.5 px-4">Source / Customer</th>
                  <th className="py-3.5 px-4">Amount (₦)</th>
                  <th className="py-3.5 px-4">Payment Method</th>
                  <th className="py-3.5 px-4">Reference No.</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredIncomes.map((inc) => (
                  <tr key={inc.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                          <ArrowDownRight className="w-4 h-4" />
                        </div>
                        <div>
                          <div>{inc.source}</div>
                          <div className="text-xs font-normal text-slate-400">{inc.customer || 'General Customer'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-emerald-400 font-mono">
                      +₦{Number(inc.amount).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">{inc.paymentMethod}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-sky-400">{inc.referenceNumber || 'N/A'}</td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {new Date(inc.incomeDate).toLocaleDateString('en-NG', { dateStyle: 'medium' })}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedIncome(inc)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg"
                      >
                        View Details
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
          title="No Income Records Logged"
          description="Record client revenue or store sales to track total money entering the business."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl"
            >
              Record First Revenue Inflow
            </button>
          }
        />
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <AddIncomeModal
          accounts={accounts}
          categories={categories}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            onIncomeAdded();
          }}
        />
      )}

      {/* Details Modal */}
      {selectedIncome && (
        <IncomeDetails income={selectedIncome} onClose={() => setSelectedIncome(null)} />
      )}
    </div>
  );
};
