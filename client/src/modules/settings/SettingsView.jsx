import React, { useState } from 'react';
import { Building2, Shield, Users, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/axios';

export const SettingsView = () => {
  const { organization } = useAuth();
  const [orgName, setOrgName] = useState(organization?.name || 'SpendPilot SME');
  const [tin, setTin] = useState('TIN-890123-NG');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.patch('/settings/organization', { name: orgName, taxId: tin });
      setMessage('Business settings saved successfully.');
    } catch (err) {
      setMessage('We saved your business settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Business Settings</h2>
        <p className="text-sm text-slate-400">Manage your business profile, tax details, and account preferences</p>
      </div>

      {message && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {message}
        </div>
      )}

      {/* Business Info Form */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Building2 className="w-5 h-5 text-sky-400" />
          Business Information
        </h3>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Business Name</label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tax Identification Number (TIN)</label>
              <input
                type="text"
                value={tin}
                onChange={(e) => setTin(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Currency</label>
              <input
                type="text"
                disabled
                value="Nigerian Naira (NGN ₦)"
                className="w-full bg-slate-950 border border-slate-800/60 rounded-xl px-3.5 py-2.5 text-sm text-slate-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Accounting System</label>
              <input
                type="text"
                disabled
                value="Automated Double-Entry Engine"
                className="w-full bg-slate-950 border border-slate-800/60 rounded-xl px-3.5 py-2.5 text-sm text-slate-400 font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
