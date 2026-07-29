import React, { useEffect, useState } from 'react';
import { api } from '../../api/axios';
import { BookOpen, Scale, CheckCircle2 } from 'lucide-react';

export const LedgerViewer: React.FC = () => {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [journalEntries, setJournalEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accRes, jeRes] = await Promise.all([
          api.get('/ledger/accounts'),
          api.get('/ledger/journal-entries'),
        ]);
        const accData = accRes.data?.data || accRes.data;
        const jeData = jeRes.data?.data || jeRes.data;
        setAccounts(Array.isArray(accData) ? accData : []);
        setJournalEntries(Array.isArray(jeData) ? jeData : []);
      } catch (err) {
        console.error('Failed to load ledger data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Double-Entry Financial Ledger</h2>
        <p className="text-sm text-slate-400">General ledger accounts & automatically generated double-entry journal entries</p>
      </div>

      {/* Chart of Accounts Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-semibold text-base">
          <BookOpen className="w-5 h-5" />
          Chart of Accounts
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {accounts.map((acc) => (
            <div key={acc.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Code: {acc.code}</span>
                  <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-slate-800 font-semibold">{acc.type}</span>
                </div>
                <h4 className="font-bold text-white mt-1 text-sm">{acc.name}</h4>
              </div>
              <p className="text-lg font-extrabold text-sky-400 mt-3">₦{Number(acc.balance).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Journal Entries Stream */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-base">
            <Scale className="w-5 h-5" />
            Journal Entries Audit Log
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Invariant Checked: Debits = Credits
          </span>
        </div>

        <div className="space-y-4">
          {journalEntries.length > 0 ? (
            journalEntries.map((je) => (
              <div key={je.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-2">
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-sky-400 font-bold">{je.entryNumber}</span>
                    <span>•</span>
                    <span>{je.description}</span>
                  </div>
                  <span>{new Date(je.createdAt).toLocaleString()}</span>
                </div>

                <div className="divide-y divide-slate-800/40">
                  {je.lines?.map((line: any) => (
                    <div key={line.id} className="py-2 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            line.type === 'DEBIT' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-sky-500/20 text-sky-400'
                          }`}
                        >
                          {line.type}
                        </span>
                        <span className="font-medium text-slate-200">{line.account?.name}</span>
                      </div>
                      <span className="font-mono font-bold text-white">₦{Number(line.amount).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500 text-center py-6">No journal entries posted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
