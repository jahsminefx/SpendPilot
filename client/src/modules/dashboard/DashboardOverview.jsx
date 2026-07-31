import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Wallet, TrendingUp, Tag, ArrowUpRight, Plus, ArrowDownRight, ArrowLeftRight, Building2, Upload, FileText, Lock } from 'lucide-react';
import { FinancialHealthWidget } from '../health/FinancialHealthWidget';

export const DashboardOverview = ({
  expenses = [],
  incomes = [],
  accounts = [],
  budgets = [],
  onQuickAction,
}) => {
  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const totalIncome = incomes.reduce((acc, curr) => acc + Number(curr.amount), 0);

  // Group by Category for Pie Chart
  const categoryMap = {};
  expenses.forEach((e) => {
    const name = e.category?.name || 'General Spending';
    categoryMap[name] = (categoryMap[name] || 0) + Number(e.amount);
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#6B7280'];

  const trendData = [
    { month: 'Jan', expense: 150000, income: 450000 },
    { month: 'Feb', expense: 230000, income: 600000 },
    { month: 'Mar', expense: 180000, income: 520000 },
    { month: 'Apr', expense: 310000, income: 750000 },
    { month: 'May', expense: 280000, income: 680000 },
    { month: 'Jun', expense: totalSpent || 350000, income: totalIncome || 850000 },
  ];

  const quickActions = [
    { label: 'Add Expense', action: 'add-expense', icon: Plus, color: 'bg-red-500/10 text-red-400 hover:bg-red-500/20' },
    { label: 'Record Income', action: 'add-income', icon: ArrowDownRight, color: 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20' },
    { label: 'Transfer Money', action: 'transfer', icon: ArrowLeftRight, color: 'bg-sky-500/10 text-sky-400 hover:bg-sky-500/20' },
    { label: 'Create Budget', action: 'create-budget', icon: Tag, color: 'bg-amber-500/10 text-amber-400 hover:bg-amber-500/20' },
    { label: 'Add Supplier', action: 'add-vendor', icon: Building2, color: 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20' },
    { label: 'Import Statement', action: 'import-statement', icon: Upload, color: 'bg-purple-500/10 text-purple-400 hover:bg-purple-500/20' },
    { label: 'Download Reports', action: 'open-export', icon: FileText, color: 'bg-slate-800 text-slate-200 hover:bg-slate-700' },
    { label: 'Lock Month', action: 'lock-period', icon: Lock, color: 'bg-slate-800 text-slate-200 hover:bg-slate-700' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business Overview</h2>
          <p className="text-sm text-slate-400">Keep track of money coming in, money going out, and available cash</p>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
        <span className="text-xs font-mono uppercase font-bold text-slate-400">Quick Actions</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {quickActions.map((qa) => {
            const Icon = qa.icon;
            return (
              <button
                key={qa.action}
                onClick={() => onQuickAction && onQuickAction(qa.action)}
                className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl text-xs font-semibold border border-slate-800 transition-all ${qa.color}`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate w-full text-center">{qa.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Business Health & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FinancialHealthWidget expenses={expenses} incomes={incomes} accounts={accounts} budgets={budgets} />

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Money Received</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ArrowDownRight className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-emerald-400 mt-3 font-mono">+₦{totalIncome.toLocaleString()}</p>
            <p className="text-xs text-slate-400 mt-2">Total sales and client payments received</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Money Spent</span>
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-100 mt-3 font-mono">₦{totalSpent.toLocaleString()}</p>
            <p className="text-xs text-slate-400 mt-2">Total business operational expenses</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown Pie Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-4">Where Your Money Went</h3>
          <div className="h-64">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => [`₦${val.toLocaleString()}`, 'Amount']}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-500">
                You haven't recorded any expenses yet.
              </div>
            )}
          </div>
        </div>

        {/* Income vs Expense Trend Line Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h3 className="text-base font-semibold text-white mb-4">Money In vs. Money Out</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  formatter={(val) => [`₦${val.toLocaleString()}`, 'Amount']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Money Received" />
                <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} name="Money Spent" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
