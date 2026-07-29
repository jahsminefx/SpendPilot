import React, { useState, useEffect } from 'react';
import { Bell, X, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { api } from '../../api/axios';

export const NotificationCenter = ({ onClose }) => {
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Budget Alert Threshold', message: 'Rent expense reached 87% of monthly allocated cap.', type: 'WARNING', time: '10m ago' },
    { id: '2', title: 'Income Recorded', message: '₦150,000 received from Dangote Logistics auto-posted to ledger.', type: 'SUCCESS', time: '1h ago' },
  ]);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-end p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-sm h-full max-h-[90vh] rounded-2xl p-5 space-y-4 shadow-2xl flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-sky-400" />
              <h3 className="text-base font-bold text-white">Smart FinOps Notifications</h3>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[70vh]">
            {notifications.map((n) => (
              <div key={n.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    {n.type === 'WARNING' ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    {n.title}
                  </span>
                  <span className="text-[10px] text-slate-500">{n.time}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{n.message}</p>
              </div>
            ))}
          </div>
        </div>

        <button onClick={onClose} className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl">
          Close Notifications
        </button>
      </div>
    </div>
  );
};
