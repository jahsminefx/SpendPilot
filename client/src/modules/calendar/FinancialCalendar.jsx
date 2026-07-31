import React from 'react';
import { Calendar } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const FinancialCalendar = () => {
  const events = [
    { date: '2026-08-01', title: 'Monthly Office Rent Due', type: 'Money Out', amount: 350000, status: 'Upcoming' },
    { date: '2026-08-10', title: 'PAYE & WHT Tax Filing Deadline', type: 'Tax Filing', amount: 0, status: 'Compliance' },
    { date: '2026-08-15', title: 'Client Retainer Payment (Dangote)', type: 'Money In', amount: 650000, status: 'Expected' },
    { date: '2026-08-25', title: 'Staff Monthly Payroll Disbursement', type: 'Payroll', amount: 250000, status: 'Upcoming' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Business Calendar</h2>
          <p className="text-sm text-slate-400">Schedule tax deadlines, recurring bill payments, and expected customer retainers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {events.map((evt, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-sky-400 font-bold flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {evt.date}
              </span>
              <Badge variant={evt.type === 'Money In' ? 'success' : evt.type === 'Tax Filing' ? 'warning' : 'default'}>{evt.type}</Badge>
            </div>
            <h4 className="font-bold text-white text-base">{evt.title}</h4>
            {evt.amount > 0 && (
              <p className="text-lg font-extrabold font-mono text-slate-200">₦{evt.amount.toLocaleString()}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
