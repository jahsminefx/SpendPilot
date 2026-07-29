import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const MatchTransactions = ({ matchedItems = [] }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm space-y-4 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          Matched Bank Statement Items ({matchedItems.length})
        </h3>
        <Badge variant="success">Auto-Matched & Verified</Badge>
      </div>

      {matchedItems.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
              <tr>
                <th className="py-3 px-4">Statement Item</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Amount (₦)</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {matchedItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-semibold text-white">{item.description}</td>
                  <td className="py-3 px-4 font-mono text-xs">{item.type}</td>
                  <td className="py-3 px-4 font-bold font-mono text-emerald-400">₦{Math.abs(item.amount).toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Matched to {item.matchedType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-xs text-slate-500 italic py-4">No bank statement items have been matched yet.</p>
      )}
    </div>
  );
};
