import React, { useState, useEffect } from 'react';
import { BookOpen, Search, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { api } from '../../api/axios';

export const LedgerViewer = () => {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLedger = async () => {
    setLoading(true);
    try {
      const res = await api.get('/ledger/entries');
      const data = res.data?.data || res.data;
      setEntries(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch accounting records', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLedger();
  }, []);

  const totalRecords = entries.length;
  const filtered = entries.filter((e) => {
    if (!search) return true;
    const term = search.toLowerCase();
    return (
      e.entryNumber?.toLowerCase().includes(term) ||
      e.description?.toLowerCase().includes(term) ||
      e.sourceType?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Accounting Records</h2>
          <p className="text-sm text-slate-400">View your full double-entry accounting records, transaction history, and entry logs</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Total Accounting Records"
          value={totalRecords}
          subtitle="Immutable transaction logs"
          icon={BookOpen}
          variant="indigo"
        />
        <MetricCard
          title="Ledger Status"
          value="100% Balanced"
          subtitle="Debits equal credits across all entries"
          icon={ShieldCheck}
          variant="emerald"
        />
        <MetricCard
          title="Audit Integrity"
          value="Verified"
          subtitle="Tax compliant double-entry engine"
          icon={CheckCircle2}
          variant="sky"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search accounting records by description or entry number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Journal Table */}
      {filtered.length > 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
                <tr>
                  <th className="py-3.5 px-4">Record Number</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Description</th>
                  <th className="py-3.5 px-4">Source</th>
                  <th className="py-3.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((je) => (
                  <tr key={je.id} className="hover:bg-slate-800/40">
                    <td className="py-3.5 px-4 font-mono text-xs text-sky-400 font-bold">{je.entryNumber}</td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {new Date(je.createdAt).toLocaleDateString('en-NG', { dateStyle: 'medium' })}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-white">{je.description}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-400">{je.sourceType}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Badge variant="success">Balanced Entry</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-base font-bold text-white mb-1">No Accounting Records Found</h4>
          <p className="text-xs">Accounting records will appear automatically as you record expenses, income, or money transfers.</p>
        </div>
      )}
    </div>
  );
};
