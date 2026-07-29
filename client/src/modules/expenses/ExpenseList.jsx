import React, { useState } from 'react';
import { Plus, Search, Filter, Receipt, ShoppingBag, Tag } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { NairaInput } from '../../components/ui/NairaInput';
import { DataTable } from '../../components/ui/DataTable';
import { api } from '../../api/axios';

export const ExpenseList = ({ expenses = [], categories = [], onExpenseAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    categoryId: categories[0]?.id || '',
    vendor: '',
    paymentMethod: 'GTBank Operating Account',
    expenseDate: new Date().toISOString().split('T')[0],
    description: '',
  });

  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const filteredExpenses = expenses.filter((e) => {
    const matchesSearch =
      e.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.vendor?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || e.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/expenses', {
        ...formData,
        amount: parseFloat(formData.amount),
        expenseDate: new Date(formData.expenseDate).toISOString(),
      });
      setIsModalOpen(false);
      onExpenseAdded();
    } catch (err) {
      console.error('Failed to log expense', err);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      header: 'Expense & Description',
      accessor: (row) => (
        <div>
          <h4 className="font-bold text-white text-sm">{row.title}</h4>
          <p className="text-xs text-slate-400">{row.description || 'No notes'}</p>
        </div>
      ),
    },
    {
      header: 'Category',
      accessor: (row) => <Badge variant="info">{row.category?.name || 'General'}</Badge>,
    },
    {
      header: 'Vendor / Merchant',
      accessor: (row) => <span className="font-medium text-slate-300">{row.vendor}</span>,
    },
    {
      header: 'Payment Channel',
      accessor: (row) => <span className="text-xs font-mono text-slate-400">{row.paymentMethod}</span>,
    },
    {
      header: 'Date',
      accessor: (row) => <span className="text-xs font-mono text-slate-400">{new Date(row.expenseDate).toLocaleDateString()}</span>,
    },
    {
      header: 'Amount (₦)',
      accessor: (row) => (
        <span className="font-bold font-mono text-red-400 text-base">
          -₦{Number(row.amount).toLocaleString()}
        </span>
      ),
      className: 'text-right',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Expense Operations</h2>
          <p className="text-sm text-slate-400">Capture, filter, and track operational spending across your business</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={<Plus className="w-4 h-4" />}>
          Log Expense
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Expenditure"
          value={`₦${totalSpent.toLocaleString()}`}
          subtitle="Total logged expenses"
          icon={Receipt}
          variant="red"
        />
        <MetricCard
          title="Logged Transactions"
          value={expenses.length}
          subtitle="Active expense receipts"
          icon={ShoppingBag}
          variant="sky"
        />
        <MetricCard
          title="Category Distribution"
          value={categories.length}
          subtitle="Operating spending channels"
          icon={Tag}
          variant="emerald"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search vendor or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search className="w-4 h-4 text-slate-400" />}
          />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredExpenses}
        keyExtractor={(row) => row.id}
        emptyTitle="No Expenses Logged"
        emptyDescription="Create your first expense to begin tracking operational cash outflows."
      />

      {/* Log Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Log Operational Expense</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Expense Title"
                required
                placeholder="e.g. Generator Fuel Supply"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />

              <NairaInput
                label="Amount (₦)"
                required
                placeholder="45000"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <Input
                  label="Vendor / Supplier"
                  required
                  placeholder="e.g. TotalEnergies"
                  value={formData.vendor}
                  onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Payment Method</label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="GTBank Operating Account">GTBank Operating Account</option>
                  <option value="OPay POS Wallet">OPay POS Wallet</option>
                  <option value="Moniepoint POS">Moniepoint POS</option>
                  <option value="Petty Cash">Petty Cash</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" loading={loading}>
                  Save & Post Expense
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
