import React, { useState, useEffect } from 'react';
import { Plus, Building2, Phone, Mail, FileText, Search } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { AddVendorModal } from './AddVendorModal';
import { api } from '../../api/axios';

export const VendorList = () => {
  const [vendors, setVendors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchVendors = async () => {
    setLoading(true);
    try {
      const res = await api.get('/vendors');
      const data = res.data?.data || res.data;
      setVendors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch suppliers', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const totalVendors = vendors.length;
  const totalVendorSpend = vendors.reduce((sum, v) => sum + Number(v.totalSpend || 0), 0);
  const topVendor = vendors.length > 0 ? [...vendors].sort((a, b) => b.totalSpend - a.totalSpend)[0] : null;

  const filtered = vendors.filter((v) => {
    if (!search) return true;
    return v.name?.toLowerCase().includes(search.toLowerCase()) || v.category?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Suppliers & Vendors</h2>
          <p className="text-sm text-slate-400">Manage supplier profiles, payment history, tax IDs, and total spend</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Add Supplier
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <MetricCard
          title="Active Suppliers"
          value={totalVendors}
          subtitle="Registered suppliers & contractors"
          icon={Building2}
          variant="sky"
        />
        <MetricCard
          title="Total Paid to Suppliers"
          value={`₦${totalVendorSpend.toLocaleString()}`}
          subtitle="Combined payout spend"
          icon={FileText}
          variant="emerald"
        />
        <MetricCard
          title="Top Supplier"
          value={topVendor ? topVendor.name : 'N/A'}
          subtitle={topVendor ? `₦${Number(topVendor.totalSpend).toLocaleString()} paid` : 'No payments yet'}
          icon={Building2}
          variant="indigo"
        />
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search suppliers by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Vendors Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filtered.map((v) => (
            <div key={v.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="default">{v.category || 'Supplier'}</Badge>
                  <span className="text-xs text-slate-500 font-mono">{v.taxId || 'No Tax ID'}</span>
                </div>
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-400" />
                  {v.name}
                </h4>
                {v.email && (
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-500" /> {v.email}
                  </p>
                )}
                {v.phone && (
                  <p className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-500" /> {v.phone}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-500">Total Money Paid</span>
                  <p className="text-lg font-extrabold text-white font-mono">₦{Number(v.totalSpend || 0).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500">Payments</span>
                  <p className="text-sm font-bold text-sky-400">{v.transactionCount || 0}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No suppliers added yet."
          description="Add your suppliers and contractors to keep track of payment history and contact details."
          action={
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl"
            >
              Add First Supplier
            </button>
          }
        />
      )}

      {/* Modal */}
      {isModalOpen && (
        <AddVendorModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            setIsModalOpen(false);
            fetchVendors();
          }}
        />
      )}
    </div>
  );
};
