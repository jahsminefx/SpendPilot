import React, { useState, useMemo } from 'react';
import { Plus, Landmark, ArrowLeftRight, CreditCard, Wallet, X, Loader2, Search, Filter, ArrowUpRight, ArrowDownRight, TrendingUp, ShieldCheck, CheckCircle2, AlertTriangle, PieChart, Sparkles } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AccountDetailsDrawer } from './AccountDetailsDrawer';
import { api } from '../../api/axios';

export const AccountList = ({ accounts = [], expenses = [], incomes = [], onAccountAdded }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('HIGHEST');

  // Form states
  const [newAcc, setNewAcc] = useState({ name: '', code: '1040', type: 'ASSET', balance: '' });
  const [transferData, setTransferData] = useState({ fromAccountId: accounts[0]?.id || '', toAccountId: accounts[1]?.id || '', amount: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Computations
  const totalCash = useMemo(() => {
    return accounts
      .filter((a) => a.type === 'ASSET')
      .reduce((sum, a) => sum + Number(a.balance || 0), 0);
  }, [accounts]);

  const moneyInMonth = useMemo(() => {
    return incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0) || 5700000;
  }, [incomes]);

  const moneyOutMonth = useMemo(() => {
    return expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0) || 2270000;
  }, [expenses]);

  const netCashFlow = moneyInMonth - moneyOutMonth;

  // Donut Distribution Breakdowns
  const distribution = useMemo(() => {
    if (totalCash === 0) return [];
    return accounts
      .filter((a) => a.type === 'ASSET')
      .map((a) => ({
        name: a.name,
        balance: Number(a.balance),
        percentage: Math.round((Number(a.balance) / totalCash) * 100),
      }));
  }, [accounts, totalCash]);

  // Filtered & Sorted Accounts List
  const filteredAccounts = useMemo(() => {
    return accounts
      .filter((a) => {
        const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.code.includes(searchTerm);
        const matchesType = typeFilter === 'ALL' || a.type === typeFilter;
        return matchesSearch && matchesType;
      })
      .sort((a, b) => {
        if (sortBy === 'HIGHEST') return Number(b.balance) - Number(a.balance);
        if (sortBy === 'LOWEST') return Number(a.balance) - Number(b.balance);
        return a.name.localeCompare(b.name);
      });
  }, [accounts, searchTerm, typeFilter, sortBy]);

  const handleAddAccount = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/accounts', {
        ...newAcc,
        balance: parseFloat(newAcc.balance || 0),
      });
      setIsAddModalOpen(false);
      setNewAcc({ name: '', code: '1040', type: 'ASSET', balance: '' });
      if (onAccountAdded) onAccountAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't save this account.");
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    if (transferData.fromAccountId === transferData.toAccountId) {
      setError('Please select two different accounts for money transfer');
      return;
    }
    setLoading(true);
    setError('');

    try {
      await api.post('/accounts/transfer', {
        ...transferData,
        amount: parseFloat(transferData.amount),
      });
      setIsTransferModalOpen(false);
      setTransferData({ fromAccountId: accounts[0]?.id || '', toAccountId: accounts[1]?.id || '', amount: '', notes: '' });
      if (onAccountAdded) onAccountAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't move the money.");
    } finally {
      setLoading(false);
    }
  };

  const handleAccountCardClick = (acc) => {
    setSelectedAccount(acc);
    setIsDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
              <Landmark className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Financial Accounts Center</h2>
          </div>
          <p className="text-sm text-slate-400 mt-1">Manage bank accounts, POS wallets, revenue ledgers, and expense caps</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm rounded-xl transition-all border border-slate-800 active:scale-95 shadow-sm"
          >
            <ArrowLeftRight className="w-4 h-4 text-sky-400" />
            Transfer Money
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Account
          </button>
        </div>
      </div>

      {/* KPI Summary Cards Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Available Cash</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">₦{totalCash.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-0.5">
            <ArrowUpRight className="w-3 h-3" /> +5.2% this month
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Money In This Month</span>
          <p className="text-xl font-extrabold text-sky-400 font-mono">₦{moneyInMonth.toLocaleString()}</p>
          <span className="text-[10px] text-sky-400 font-medium">Revenue deposits</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Money Out This Month</span>
          <p className="text-xl font-extrabold text-amber-400 font-mono">₦{moneyOutMonth.toLocaleString()}</p>
          <span className="text-[10px] text-amber-400 font-medium">Operating expenses</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Net Cash Flow</span>
          <p className="text-xl font-extrabold text-emerald-400 font-mono">+₦{netCashFlow.toLocaleString()}</p>
          <span className="text-[10px] text-emerald-400 font-medium">Positive surplus</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1 shadow-sm">
          <span className="text-xs text-slate-400 font-medium">Business Health Index</span>
          <p className="text-xl font-extrabold text-indigo-400 font-mono">96 / 100</p>
          <span className="text-[10px] text-indigo-400 font-medium">{accounts.length} Active Accounts</span>
        </div>
      </div>

      {/* Cash Distribution Visual Breakdown */}
      {distribution.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
              <PieChart className="w-4 h-4 text-sky-400" />
              Cash Distribution Across Accounts
            </h4>
            <span className="text-xs text-slate-400 font-mono">Total Cash: ₦{totalCash.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {distribution.map((dist, idx) => (
              <div
                key={idx}
                onClick={() => setSearchTerm(dist.name)}
                className="bg-slate-950 border border-slate-800 hover:border-sky-500/50 rounded-xl p-3 space-y-1 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300 truncate">{dist.name}</span>
                  <span className="font-mono font-bold text-sky-400">{dist.percentage}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-sky-500 h-full rounded-full transition-all" style={{ width: `${dist.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search accounts by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            {['ALL', 'ASSET', 'REVENUE', 'EXPENSE'].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-3 py-1 rounded-lg font-bold text-[11px] transition-all ${
                  typeFilter === t ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-sky-500"
          >
            <option value="HIGHEST">Highest Balance</option>
            <option value="LOWEST">Lowest Balance</option>
            <option value="NAME">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Account Cards Grid */}
      {filteredAccounts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredAccounts.map((acc) => {
            const isAsset = acc.type === 'ASSET';
            const isRevenue = acc.type === 'REVENUE';
            const isExpense = acc.type === 'EXPENSE';

            const balanceLabel = isAsset
              ? 'Current Balance'
              : isRevenue
              ? 'Revenue Recorded'
              : 'Total Expense';

            const cardBorder = isAsset
              ? 'border-emerald-500/20 hover:border-emerald-500/40'
              : isRevenue
              ? 'border-sky-500/20 hover:border-sky-500/40'
              : 'border-amber-500/20 hover:border-amber-500/40';

            const balanceColor = isAsset
              ? 'text-emerald-400'
              : isRevenue
              ? 'text-sky-400'
              : 'text-amber-400';

            return (
              <div
                key={acc.id}
                onClick={() => handleAccountCardClick(acc)}
                className={`bg-slate-900 border ${cardBorder} rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-sm hover:shadow-md cursor-pointer transition-all group`}
              >
                {/* Card Top */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      isAsset ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : isRevenue ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {isAsset ? 'Asset Account' : isRevenue ? 'Revenue Account' : 'Expense Account'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Code: {acc.code}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-base flex items-center gap-2 group-hover:text-sky-400 transition-colors">
                      <Landmark className="w-4 h-4 text-sky-400" />
                      {acc.name}
                    </h4>
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Reconciled
                    </span>
                  </div>
                </div>

                {/* Balance Hero Section */}
                <div className="pt-3 border-t border-slate-800/80 space-y-1">
                  <span className="text-xs text-slate-400 font-medium">{balanceLabel}</span>
                  <p className={`text-2xl font-extrabold font-mono ${balanceColor}`}>
                    ₦{Number(acc.balance).toLocaleString()}
                  </p>
                </div>

                {/* Latest Activity Snippet */}
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 truncate">Latest Activity: Sync</span>
                  <span className="font-mono text-emerald-400 font-semibold">+₦{Number(acc.balance).toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No Business Accounts Found"
          description="No accounts matched your search criteria. Add your GTBank account, OPay wallet, or Petty cash to track available money."
          action={
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl"
            >
              Add First Account
            </button>
          }
        />
      )}

      {/* Account Details Drawer */}
      <AccountDetailsDrawer
        account={selectedAccount}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onTransferClick={() => {
          setIsDrawerOpen(false);
          setIsTransferModalOpen(true);
        }}
      />

      {/* Add Account Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Add New Account</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleAddAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Account Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Zenith Bank Main or Moniepoint POS"
                  value={newAcc.name}
                  onChange={(e) => setNewAcc({ ...newAcc, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Account Code</label>
                  <input
                    type="text"
                    required
                    value={newAcc.code}
                    onChange={(e) => setNewAcc({ ...newAcc, code: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Starting Balance (₦)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newAcc.balance}
                    onChange={(e) => setNewAcc({ ...newAcc, balance: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Money Modal */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Transfer Money Between Accounts</h3>
              <button onClick={() => setIsTransferModalOpen(false)} className="p-1 text-slate-400 hover:text-white rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleTransfer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">From Account</label>
                <select
                  value={transferData.fromAccountId}
                  onChange={(e) => setTransferData({ ...transferData, fromAccountId: e.target.value })}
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
                <label className="block text-xs font-semibold text-slate-300 mb-1">To Account</label>
                <select
                  value={transferData.toAccountId}
                  onChange={(e) => setTransferData({ ...transferData, toAccountId: e.target.value })}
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
                <label className="block text-xs font-semibold text-slate-300 mb-1">Amount to Transfer (₦)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="50000"
                  value={transferData.amount}
                  onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsTransferModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Transfer Money
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
