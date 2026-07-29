import React, { useState } from 'react';
import { Download, X, FileSpreadsheet, FileText, CheckCircle2 } from 'lucide-react';

export const ExportCenterModal = ({ expenses = [], incomes = [], accounts = [], onClose }) => {
  const [exportType, setExportType] = useState('expenses');
  const [format, setFormat] = useState('CSV');

  const handleDownload = () => {
    let dataToExport = [];
    if (exportType === 'expenses') dataToExport = expenses;
    else if (exportType === 'income') dataToExport = incomes;
    else dataToExport = accounts;

    const jsonStr = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SpendPilot_${exportType}_export.${format.toLowerCase()}`;
    a.click();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Centralized Export Center</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Select Dataset to Export</label>
            <select
              value={exportType}
              onChange={(e) => setExportType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="expenses">Expense Records ({expenses.length})</option>
              <option value="income">Revenue & Income Inflows ({incomes.length})</option>
              <option value="accounts">Bank & Cash Accounts ({accounts.length})</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Export Format</label>
            <div className="grid grid-cols-3 gap-2">
              {['CSV', 'Excel', 'PDF'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setFormat(fmt)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    format === fmt
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
              Cancel
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-emerald-600/25"
            >
              <Download className="w-4 h-4" /> Export File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
