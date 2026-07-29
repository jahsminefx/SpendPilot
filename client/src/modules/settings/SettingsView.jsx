import React, { useEffect, useState } from 'react';
import { Building2, Shield, History, Globe } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/axios';

export const SettingsView = () => {
  const { organization, user } = useAuth();
  const [auditLogs, setAuditLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('org');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get('/settings/audit-logs');
        const logData = res.data?.data || res.data;
        setAuditLogs(Array.isArray(logData) ? logData : []);
      } catch (err) {
        console.error('Failed to fetch audit logs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Organization & Settings</h2>
        <p className="text-sm text-slate-400">Manage tenant profile, team access control, and view immutable audit logs</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('org')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'org' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Organization Profile
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'audit' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-400 hover:text-white'
          }`}
        >
          Immutable Audit History
        </button>
      </div>

      {/* Organization Tab */}
      {activeTab === 'org' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <MetricCard
              title="Active Organization"
              value={organization?.name || 'SpendPilot SME'}
              subtitle="Tenant Domain Scoped"
              icon={Building2}
              variant="sky"
            />
            <MetricCard
              title="Operating Currency"
              value={organization?.currency || 'NGN'}
              subtitle="Base Ledger Currency"
              icon={Globe}
              variant="emerald"
            />
            <MetricCard
              title="RBAC Security Level"
              value="Enterprise Isolation"
              subtitle="Multi-Tenant Scoped"
              icon={Shield}
              variant="indigo"
            />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-white text-lg border-b border-slate-800 pb-3">Tenant Profile Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400 text-xs">Organization Name</span>
                <p className="font-bold text-white text-base mt-0.5">{organization?.name}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs">Primary Admin Email</span>
                <p className="font-bold text-white text-base mt-0.5">{user?.email}</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs">Fiscal Year Start</span>
                <p className="font-bold text-white text-base mt-0.5">January (Month 1)</p>
              </div>
              <div>
                <span className="text-slate-400 text-xs">Default Currency</span>
                <p className="font-bold text-sky-400 font-mono text-base mt-0.5">NGN (₦)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audit Logs Tab */}
      {activeTab === 'audit' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-sky-400 font-semibold text-base">
              <History className="w-5 h-5" />
              Administrative Audit History Log
            </div>
            <Badge variant="info">Immutable Audit Stream</Badge>
          </div>

          <div className="space-y-3">
            {auditLogs.length > 0 ? (
              auditLogs.map((log) => (
                <div key={log.id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-sky-400 font-bold">{log.action}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-300 font-medium">{log.entity}</span>
                    </div>
                    <p className="text-xs text-slate-500">Entity ID: {log.entityId}</p>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{new Date(log.createdAt).toLocaleString()}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 text-center py-6">No administrative audit logs recorded yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
