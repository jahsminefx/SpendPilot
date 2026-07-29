import React, { useState, useEffect } from 'react';
import { Upload, CheckCircle2, AlertCircle, Percent, Landmark } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { StatementImport } from './StatementImport';
import { MatchTransactions } from './MatchTransactions';
import { UnmatchedTransactions } from './UnmatchedTransactions';
import { api } from '../../api/axios';

export const ReconciliationDashboard = ({ accounts = [] }) => {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [overview, setOverview] = useState({
    totalItems: 0,
    matchedItems: 0,
    unmatchedItems: 0,
    percentReconciled: 100,
    statements: [],
  });
  const [loading, setLoading] = useState(false);

  const fetchOverview = async () => {
    setLoading(true);
    try {
      const res = await api.get('/reconciliation/overview');
      const data = res.data?.data || res.data;
      setOverview(data);
    } catch (err) {
      console.error('Failed to fetch reconciliation overview', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const allItems = overview.statements.flatMap((st) => st.items || []);
  const matched = allItems.filter((i) => i.status === 'MATCHED');
  const unmatched = allItems.filter((i) => i.status !== 'MATCHED');

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Bank & POS Reconciliation</h2>
          <p className="text-sm text-slate-400">Automated CSV statement matching against double-entry ledger</p>
        </div>
        <button
          onClick={() => setIsImportModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
        >
          <Upload className="w-4 h-4" />
          Import Bank Statement
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Reconciliation Rate"
          value={`${overview.percentReconciled || 100}%`}
          subtitle="Statement items verified against ledger"
          icon={Percent}
          variant="emerald"
        />
        <MetricCard
          title="Matched Transactions"
          value={matched.length}
          subtitle="Auto-reconciled debit & credit entries"
          icon={CheckCircle2}
          variant="sky"
        />
        <MetricCard
          title="Outstanding Items"
          value={unmatched.length}
          subtitle="Pending manual verification"
          icon={AlertCircle}
          variant={unmatched.length > 0 ? 'amber' : 'indigo'}
        />
      </div>

      {/* Tables Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MatchTransactions matchedItems={matched} />
        <UnmatchedTransactions unmatchedItems={unmatched} />
      </div>

      {/* Import Modal */}
      {isImportModalOpen && (
        <StatementImport
          accounts={accounts}
          onClose={() => setIsImportModalOpen(false)}
          onSuccess={() => {
            setIsImportModalOpen(false);
            fetchOverview();
          }}
        />
      )}
    </div>
  );
};
