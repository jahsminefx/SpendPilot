import React, { useState } from 'react';
import { Plus, ArrowLeftRight, Landmark, Wallet, CreditCard, Building2 } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { api } from '../../api/axios';

export const AccountList = ({ accounts, onAccountAdded }) => {
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accountError, setAccountError] = useState('');
  const [transferError, setTransferError] = useState('');

  const [accountForm, setAccountForm] = useState({
    code: '10' + Math.floor(10 + Math.random() * 90),
    name: '',
    type: 'ASSET',
    initialBalance: '',
  });

  const [transferForm, setTransferForm] = useState({
    fromAccountId: accounts[0]?.id || '',
    toAccountId: accounts[1]?.id || '',
    amount: '',
    description: '',
  });

  const totalAssetBalance = accounts
    .filter((a) => a.type === 'ASSET')
    .reduce((sum, a) => sum + Number(a.balance), 0);

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAccountError('');
    try {
      await api.post('/accounts', {
        ...accountForm,
        initialBalance: parseFloat(accountForm.initialBalance || '0'),
      });
      setIsAccountModalOpen(false);
      onAccountAdded();
    } catch (err) {
      setAccountError(err.response?.data?.error || err.response?.data?.message || 'Failed to create cash account');
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTransferError('');
    try {
      await api.post('/accounts/transfer', {
        ...transferForm,
        amount: parseFloat(transferForm.amount),
      });
      setIsTransferModalOpen(false);
      onAccountAdded();
    } catch (err) {
      setTransferError(err.response?.data?.error || err.response?.data?.message || 'Failed to execute account transfer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Cash & Bank Accounts</h2>
          <p className="text-sm text-slate-400">Manage bank balances (GTBank, Access), POS wallets (OPay, Moniepoint), and internal transfers</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm rounded-xl transition-all border border-slate-700"
          >
            <ArrowLeftRight className="w-4 h-4 text-sky-400" />
            Transfer Funds
          </button>
          <button
            onClick={() => setIsAccountModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Account
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Cash Liquidity"
          value={`₦${totalAssetBalance.toLocaleString()}`}
          subtitle="Combined bank & wallet balance"
          icon={Landmark}
          variant="sky"
        />
        <MetricCard
          title="Active Accounts"
          value={accounts.length}
          subtitle="Bank, POS & Cash Wallets"
          icon={Wallet}
          variant="emerald"
        />
        <MetricCard
          title="Ledger Protection"
          value="100% Synced"
          subtitle="Double-entry journal auto-posting"
          icon={CreditCard}
          variant="indigo"
        />
      </div>

      {/* Accounts Grid */}
      {accounts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {accounts.map((acc) => (
            <div key={acc.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">Code: {acc.code}</span>
                  <Badge variant={acc.type === 'ASSET' ? 'success' : 'default'}>{acc.type}</Badge>
                </div>
                <h4 className="font-bold text-white text-base mt-2 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-400" />
                  {acc.name}
                </h4>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-xs text-slate-400">Current Balance</span>
                <p className="text-2xl font-extrabold text-sky-400 font-mono">₦{Number(acc.balance).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Bank or Cash Accounts"
          description="Add your business bank account (e.g. GTBank) or POS wallet to begin tracking cash."
          action={
            <button
              onClick={() => setIsAccountModalOpen(true)}
              className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl"
            >
              Add First Account
            </button>
          }
        />
      )}

      {/* Create Account Modal */}
      {isAccountModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Add Cash or Bank Account</h3>
            {accountError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {accountError}
              </div>
            )}
            <form onSubmit={handleCreateAccount} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Account Code</label>
                <input
                  type="text"
                  required
                  value={accountForm.code}
                  onChange={(e) => setAccountForm({ ...accountForm, code: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Account Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GTBank Main Operating Account"
                  value={accountForm.name}
                  onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Initial Opening Balance (₦)</label>
                <input
                  type="number"
                  placeholder="250000"
                  value={accountForm.initialBalance}
                  onChange={(e) => setAccountForm({ ...accountForm, initialBalance: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsAccountModalOpen(false)} className="px-4 py-2 text-sm text-slate-400">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Funds Modal */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Execute Internal Cash Transfer</h3>
            {transferError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
                {transferError}
              </div>
            )}
            <form onSubmit={handleTransfer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">From Source Account</label>
                <select
                  value={transferForm.fromAccountId}
                  onChange={(e) => setTransferForm({ ...transferForm, fromAccountId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>{a.name} (₦{Number(a.balance).toLocaleString()})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">To Target Account</label>
                <select
                  value={transferForm.toAccountId}
                  onChange={(e) => setTransferForm({ ...transferForm, toAccountId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>{a.name} (₦{Number(a.balance).toLocaleString()})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Transfer Amount (₦)</label>
                <input
                  type="number"
                  required
                  placeholder="50000"
                  value={transferForm.amount}
                  onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Reason / Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sweeping cash from POS wallet to GTBank"
                  value={transferForm.description}
                  onChange={(e) => setTransferForm({ ...transferForm, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsTransferModalOpen(false)} className="px-4 py-2 text-sm text-slate-400">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm rounded-xl">
                  Transfer & Post to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
