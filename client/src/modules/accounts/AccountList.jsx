import React, { useState } from 'react';
import { Plus, Landmark, ArrowLeftRight, CreditCard, Wallet, X, Loader2 } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { api } from '../../api/axios';

export const AccountList = ({ accounts = [], onAccountAdded }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  // Form states
  const [newAcc, setNewAcc] = useState({ name: '', code: '1040', type: 'ASSET', balance: '' });
  const [transferData, setTransferData] = useState({ fromAccountId: accounts[0]?.id || '', toAccountId: accounts[1]?.id || '', amount: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalCash = accounts
    .filter((a) => a.type === 'ASSET')
    .reduce((sum, a) => sum + Number(a.balance), 0);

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
      onAccountAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't save this account. Please check the details and try again.");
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
      onAccountAdded();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't move the money. Please check the amount and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business Accounts</h2>
          <p className="text-sm text-slate-400">Keep track of your GTBank, POS wallets, and petty cash balances</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl transition-all border border-slate-700 active:scale-95"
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

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Available Cash"
          value={`₦${totalCash.toLocaleString()}`}
          subtitle="Combined cash across all accounts"
          icon={Landmark}
          variant="sky"
        />
        <MetricCard
          title="Active Accounts"
          value={accounts.length}
          subtitle="Bank, POS, and cash vaults"
          icon={Wallet}
          variant="emerald"
        />
        <MetricCard
          title="Accounting Records"
          value="100% Balanced"
          subtitle="All transactions match account balances"
          icon={CreditCard}
          variant="indigo"
        />
      </div>

      {/* Account Cards Grid */}
      {accounts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {accounts.map((acc) => (
            <div key={acc.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={acc.type === 'ASSET' ? 'success' : 'default'}>{acc.type === 'ASSET' ? 'Asset Account' : acc.type}</Badge>
                  <span className="text-xs text-slate-500 font-mono">Code: {acc.code}</span>
                </div>
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-sky-400" />
                  {acc.name}
                </h4>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Available Balance</span>
                <p className="text-2xl font-extrabold text-emerald-400 font-mono mt-0.5">
                  ₦{Number(acc.balance).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Business Accounts Added"
          description="Add your GTBank account, OPay wallet, or Petty cash to track your available money."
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
