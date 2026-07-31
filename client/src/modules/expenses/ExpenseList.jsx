import React, { useState } from 'react';
import { Plus, Wallet, Search, ArrowUpRight } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AddExpenseModal } from './AddExpenseModal';

export const ExpenseList = ({ expenses = [], categories = [], accounts = [], onExpenseAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const recentCount = expenses.length;

  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch =
      !search ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.vendor?.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || e.categoryId === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Money Spent</h2>
          <p className="text-sm text-slate-400">Record generator diesel, office rent, salaries, and daily business payments</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-red-600/25 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Add Expense
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Money Spent"
          value={`₦${totalSpent.toLocaleString()}`}
          subtitle="Total recorded expenses"
          icon={Wallet}
          variant="rose"
        />
        <MetricCard
          title="Expenses Recorded"
          value={recentCount}
          subtitle="Total verified payouts"
          icon={ArrowUpRight}
          variant="amber"
        />
        <MetricCard
          title="Accounting Records"
          value="Auto-Saved"
          subtitle="Automatically posted to your accounts"
          icon={Wallet}
          variant="indigo"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search expenses by item or supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-red-500"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full sm:w-48 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-red-500"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Expenses Table */}
      {filteredExpenses.length > 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
                <tr>
                  <th className="py-3.5 px-4">Item / Supplier</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Amount Spent (₦)</th>
                  <th className="py-3.5 px-4">Payment Method</th>
                  <th className="py-3.5 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">
                      <div>{exp.title}</div>
                      <div className="text-xs font-normal text-slate-400">{exp.vendor || 'General Supplier'}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <Badge variant="default">{exp.category?.name || 'General'}</Badge>
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-100 font-mono">
                      ₦{Number(exp.amount).toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">{exp.paymentMethod || 'Bank Transfer'}</td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {new Date(exp.expenseDate).toLocaleDateString('en-NG', { dateStyle: 'medium' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          title="You haven't recorded any expenses yet."
          description="Start by recording your first business expense."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold text-sm rounded-xl"
            >
              Add First Expense
            </button>
          }
        />
      )}

      {/* Add Modal */}
      {isModalOpen && (
        <AddExpenseModal
          categories={categories}
          accounts={accounts}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            onExpenseAdded();
          }}
        />
      )}
    </div>
  );
};
