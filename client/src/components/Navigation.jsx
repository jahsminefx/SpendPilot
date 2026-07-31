import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Receipt,
  TrendingUp,
  ShieldCheck,
  RefreshCw,
  Building2,
  Image as ImageIcon,
  BookOpen,
  PieChart,
  Landmark,
  FileText,
  Activity,
  Calendar,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navigation = ({ activeTab, setActiveTab }) => {
  const { user, organization, logout } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-assistant', label: 'SpendPilot AI', icon: Sparkles, badge: 'AI CFO' },
    { id: 'income', label: 'Money Received', icon: TrendingUp },
    { id: 'expenses', label: 'Money Spent', icon: Receipt },
    { id: 'accounts', label: 'Business Accounts', icon: Landmark },
    { id: 'reconciliation', label: 'Bank Matching', icon: ShieldCheck },
    { id: 'recurring', label: 'Recurring Payments', icon: RefreshCw },
    { id: 'vendors', label: 'Suppliers & Vendors', icon: Building2 },
    { id: 'receipts', label: 'Receipt Library', icon: ImageIcon },
    { id: 'ledger', label: 'Accounting Records', icon: BookOpen },
    { id: 'budgets', label: 'Budgets & Limits', icon: PieChart },
    { id: 'calendar', label: 'Business Calendar', icon: Calendar },
    { id: 'activity', label: 'Activity Log', icon: Activity },
    { id: 'reports', label: 'Business Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-4 min-h-screen">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-tight">SpendPilot</h1>
            <p className="text-xs text-emerald-400 font-medium">Smart Business Assistant</p>
          </div>
        </div>

        {/* Business Name Badge */}
        {organization && (
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 mb-4 flex items-center gap-3">
            <Building2 className="w-5 h-5 text-slate-400" />
            <div className="overflow-hidden">
              <p className="text-xs text-slate-400">Your Business</p>
              <p className="text-sm font-semibold text-white truncate">{organization.name}</p>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="space-y-1 max-h-[70vh] overflow-y-auto pr-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] font-extrabold bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 px-1.5 py-0.5 rounded font-mono">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Footer */}
      <div className="border-t border-slate-800 pt-3 mt-auto">
        <div className="flex items-center justify-between px-2">
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">{user?.fullName}</p>
            <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
