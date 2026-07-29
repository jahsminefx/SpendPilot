import React, { useState, useEffect } from 'react';
import { Activity, Clock, Shield, Search } from 'lucide-react';
import { api } from '../../api/axios';

export const ActivityTimeline = () => {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/settings/audit-logs');
      const data = res.data?.data || res.data;
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch audit logs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const filtered = logs.filter((l) => !search || l.action?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Organization Activity Timeline</h2>
          <p className="text-sm text-slate-400">Immutable audit log of all financial transactions, settings changes, and user actions</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search activity by action or entity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="space-y-6 relative border-l-2 border-slate-800 pl-6">
          {filtered.length > 0 ? (
            filtered.map((log) => (
              <div key={log.id} className="relative space-y-1">
                <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-slate-950" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono">{log.action}</span>
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" /> {new Date(log.createdAt).toLocaleString('en-NG')}
                  </span>
                </div>
                <p className="text-xs text-slate-400">Entity: <strong className="text-slate-200">{log.entity}</strong> (ID: {log.entityId})</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-500 italic">No activity logged yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};
