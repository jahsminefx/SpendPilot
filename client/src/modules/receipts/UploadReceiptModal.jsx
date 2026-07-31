import React, { useState } from 'react';
import { X, Loader2, Upload } from 'lucide-react';
import { api } from '../../api/axios';

export const UploadReceiptModal = ({ expenses = [], onClose, onSuccess }) => {
  const [filename, setFilename] = useState('');
  const [expenseId, setExpenseId] = useState('');
  const [fileData, setFileData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFilename(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setFileData(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fileData) {
      setError('Please select an image or PDF file to upload.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      await api.post('/receipts', {
        filename: filename || 'ReceiptDoc.png',
        fileData,
        expenseId: expenseId || null,
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "We couldn't upload this receipt. Please check the file and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Upload Receipt</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Select Receipt File (PNG, JPG, PDF)</label>
            <input
              type="file"
              accept="image/*,.pdf"
              required
              onChange={handleFileChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-300 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-500/10 file:text-sky-400 hover:file:bg-sky-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Attach to Logged Expense (Optional)</label>
            <select
              value={expenseId}
              onChange={(e) => setExpenseId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-sky-500"
            >
              <option value="">Do not attach to specific expense</option>
              {expenses.map((exp) => (
                <option key={exp.id} value={exp.id}>
                  {exp.title} (₦{Number(exp.amount).toLocaleString()})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-3 text-xs text-sky-400">
            ✓ Uploaded receipts can be downloaded anytime for proof of purchase and tax readiness.
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Upload Receipt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
