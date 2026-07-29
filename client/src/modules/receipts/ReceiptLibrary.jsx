import React, { useState, useEffect } from 'react';
import { Upload, FileText, Image as ImageIcon, Download, Trash2, Search } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { UploadReceiptModal } from './UploadReceiptModal';
import { api } from '../../api/axios';

export const ReceiptLibrary = ({ expenses = [] }) => {
  const [receipts, setReceipts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchReceipts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/receipts');
      const data = res.data?.data || res.data;
      setReceipts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch receipts', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReceipts();
  }, []);

  const totalReceipts = receipts.length;
  const filtered = receipts.filter((r) => !search || r.filename?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Centralized Receipt Library</h2>
          <p className="text-sm text-slate-400">Digital vault for business invoice receipts, payment slips, and tax audit compliance</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
        >
          <Upload className="w-4 h-4" />
          Upload Receipt
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Digital Receipts Stored"
          value={totalReceipts}
          subtitle="Audit-compliant digital uploads"
          icon={FileText}
          variant="sky"
        />
        <MetricCard
          title="OCR Readiness"
          value="100% Enabled"
          subtitle="Image & PDF parsing pipeline"
          icon={ImageIcon}
          variant="emerald"
        />
        <MetricCard
          title="Attached Receipts"
          value={receipts.filter((r) => r.expenseId).length}
          subtitle="Linked directly to expense entries"
          icon={FileText}
          variant="indigo"
        />
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search receipts by filename..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {filtered.map((r) => (
            <div key={r.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="w-full h-32 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
                  {r.fileData?.startsWith('data:image') ? (
                    <img src={r.fileData} alt={r.filename} className="w-full h-full object-cover" />
                  ) : (
                    <FileText className="w-10 h-10 text-sky-400" />
                  )}
                </div>
                <h4 className="font-semibold text-white text-xs truncate">{r.filename}</h4>
                <p className="text-[10px] text-slate-400">{new Date(r.createdAt).toLocaleDateString('en-NG', { dateStyle: 'medium' })}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                <a
                  href={r.fileData}
                  download={r.filename}
                  className="inline-flex items-center gap-1 text-xs text-sky-400 hover:underline font-medium"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Receipts Stored in Library"
          description="Upload photo receipts or PDF invoices to maintain proof of business expenses."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl"
            >
              Upload First Receipt
            </button>
          }
        />
      )}

      {/* Modal */}
      {isModalOpen && (
        <UploadReceiptModal
          expenses={expenses}
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            fetchReceipts();
          }}
        />
      )}
    </div>
  );
};
