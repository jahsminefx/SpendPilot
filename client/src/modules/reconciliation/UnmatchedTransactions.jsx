import React from 'react';
import { AlertCircle } from 'lucide-react';

export const UnmatchedTransactions = ({ unmatchedItems = [] }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm space-y-4 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-amber-400" />
          Unmatched Bank Statement Items ({unmatchedItems.length})
        </h3>
      </div>

      {unmatchedItems.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400 font-mono">
              <tr>
                <th className="py-3 px-4">Statement Line</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Amount (₦)</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {unmatchedItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-semibold text-white">{item.description}</td>
                  <td className="py-3 px-4 font-mono text-xs">{item.type}</td>
                  <td className="py-3 px-4 font-bold font-mono text-amber-400">₦{Math.abs(item.amount).toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full font-medium">
                      Unmatched
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-xs text-slate-500 italic py-4">All statement lines are fully reconciled!</p>
      )}
    </div>
  );
};
