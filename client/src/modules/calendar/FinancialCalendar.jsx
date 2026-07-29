import React from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const FinancialCalendar = () => {
  const events = [
    { date: '2026-08-01', title: 'Monthly Office Rent Due', type: 'EXPENSE', amount: 350000, status: 'Upcoming' },
    { date: '2026-08-10', title: 'PAYE & WHT Tax Filing Deadline', type: 'TAX', amount: 0, status: 'Compliance' },
    { date: '2026-08-15', title: 'Client Retainer Inflow (Dangote)', type: 'INCOME', amount: 150000, status: 'Scheduled' },
    { date: '2026-08-25', title: 'Staff Monthly Payroll Disbursement', type: 'PAYROLL', amount: 250000, status: 'Upcoming' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">SME Financial Calendar</h2>
          <p className="text-sm text-slate-400">Schedule tax deadlines, recurring bill payments, and retainer receivables</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {events.map((evt, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-sky-400 font-bold flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> {evt.date}
              </span>
              <Badge variant={evt.type === 'INCOME' ? 'success' : evt.type === 'TAX' ? 'warning' : 'default'}>{evt.type}</Badge>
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
