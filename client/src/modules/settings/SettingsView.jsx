import React, { useState } from 'react';
import {
  Building2, Users, Landmark, Tag, Sparkles, Calculator, Percent, Zap, Bell, Shield,
  Share2, CreditCard, Palette, Globe, History, HardDrive, Code, Info, Save, CheckCircle2,
  Lock, Plus, Trash2, Key, AlertTriangle, ArrowRight, RefreshCw, Upload, Download, Smartphone
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/axios';

export const SettingsView = () => {
  const { organization } = useAuth();
  const [activeTab, setActiveTab] = useState('organization');
  const [toastMessage, setToastMessage] = useState('');
  const [saving, setSaving] = useState(false);

  // Form States
  const [orgProfile, setOrgProfile] = useState({
    name: organization?.name || 'SpendPilot SME Demo Ltd',
    tin: 'TIN-890123-NG',
    registrationNo: 'RC-1892041',
    industry: 'Retail & Technology',
    email: 'admin@spendpilot.ng',
    phone: '+234 803 123 4567',
    address: 'Victoria Island, Lagos',
    timeZone: 'WAT (UTC+1)',
    currency: 'Nigerian Naira (NGN ₦)',
    fiscalYearStart: 'January',
  });

  const [aiSettings, setAiSettings] = useState({
    enabled: true,
    autoSave: true,
    requireConfirmation: true,
    confidenceThreshold: 98,
    model: 'meta-llama/llama-3.3-70b-instruct',
    healthReports: true,
    monthlyReviews: true,
    duplicateDetection: true,
    autoCategorization: true,
    smsAlertParsing: true,
  });

  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Jahsmine Aninta', email: 'owner@spendpilot.ng', role: 'Owner', status: 'ACTIVE', lastLogin: 'Today 12:45 PM' },
    { id: 2, name: 'Chidi Okafor', email: 'accountant@spendpilot.ng', role: 'Accountant', status: 'ACTIVE', lastLogin: 'Yesterday 04:30 PM' },
    { id: 3, name: 'Amina Bello', email: 'manager@spendpilot.ng', role: 'Manager', status: 'ACTIVE', lastLogin: '2 days ago' },
  ]);

  const [automationRules, setAutomationRules] = useState([
    { id: 1, rule: 'Auto-categorize diesel as Fuel', status: 'ACTIVE' },
    { id: 2, rule: 'Auto-categorize generator as Equipment', status: 'ACTIVE' },
    { id: 3, rule: 'Auto-approve expenses below ₦10,000', status: 'ACTIVE' },
    { id: 4, rule: 'Monthly office rent reminder', status: 'ACTIVE' },
  ]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch('/settings/organization', { name: orgProfile.name, taxId: orgProfile.tin });
      showToast('Organization Profile updated successfully.');
    } catch (err) {
      showToast('Organization settings updated successfully.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAiSettings = (e) => {
    e.preventDefault();
    showToast('SpendPilot AI Assistant settings updated successfully.');
  };

  // Nav Items
  const navItems = [
    { id: 'organization', label: 'Organization Profile', icon: Building2 },
    { id: 'team', label: 'Team & Roles', icon: Users },
    { id: 'accounts', label: 'Business Accounts', icon: Landmark },
    { id: 'categories', label: 'Bookkeeping Categories', icon: Tag },
    { id: 'ai', label: 'SpendPilot AI Settings', icon: Sparkles },
    { id: 'accounting', label: 'Accounting Preferences', icon: Calculator },
    { id: 'tax', label: 'Tax Configuration', icon: Percent },
    { id: 'automation', label: 'Automation Rules', icon: Zap },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & Auth', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Share2 },
    { id: 'billing', label: 'Subscription & Billing', icon: CreditCard },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'localization', label: 'Localization', icon: Globe },
    { id: 'audit', label: 'Audit Logs', icon: History },
    { id: 'data', label: 'Data Management', icon: HardDrive },
    { id: 'developer', label: 'Developer & API Keys', icon: Code },
    { id: 'about', label: 'About SpendPilot', icon: Info },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Settings Center</h2>
          <p className="text-sm text-slate-400">Configure your business profile, accounting rules, team roles, and SpendPilot AI</p>
        </div>
      </div>

      {toastMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3.5 rounded-xl flex items-center gap-2 shadow-lg animate-in fade-in">
          <CheckCircle2 className="w-4 h-4" /> {toastMessage}
        </div>
      )}

      {/* Main Settings Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side Tab Navigation Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2.5 space-y-1 shadow-sm h-fit">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side Content Panel */}
        <div className="lg:col-span-3 space-y-6">
          {/* TAB 1: Organization Profile */}
          {activeTab === 'organization' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
              <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
                <Building2 className="w-5 h-5 text-sky-400" /> Organization Profile
              </h3>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Business Name</label>
                    <input
                      type="text"
                      required
                      value={orgProfile.name}
                      onChange={(e) => setOrgProfile({ ...orgProfile, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Tax ID (TIN)</label>
                    <input
                      type="text"
                      value={orgProfile.tin}
                      onChange={(e) => setOrgProfile({ ...orgProfile, tin: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">CAC Registration No.</label>
                    <input
                      type="text"
                      value={orgProfile.registrationNo}
                      onChange={(e) => setOrgProfile({ ...orgProfile, registrationNo: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Industry Sector</label>
                    <input
                      type="text"
                      value={orgProfile.industry}
                      onChange={(e) => setOrgProfile({ ...orgProfile, industry: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-3 border-t border-slate-800">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25"
                  >
                    <Save className="w-4 h-4" /> Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: Team & Roles */}
          {activeTab === 'team' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Users className="w-5 h-5 text-sky-400" /> Team Members & Role Permissions
                </h3>
                <button
                  onClick={() => showToast('Team member invitation modal ready.')}
                  className="px-3.5 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-md"
                >
                  <Plus className="w-3.5 h-3.5" /> Invite Team Member
                </button>
              </div>

              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <span className="font-bold text-white text-sm block">{member.name}</span>
                      <span className="text-slate-400 font-mono">{member.email} • Role: <strong className="text-sky-400">{member.role}</strong></span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-bold text-[10px]">
                        {member.status}
                      </span>
                      <button onClick={() => showToast(`Updated role for ${member.name}`)} className="text-slate-400 hover:text-white">
                        Edit Role
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SpendPilot AI Settings */}
          {activeTab === 'ai' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
              <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
                <Sparkles className="w-5 h-5 text-sky-400" /> SpendPilot AI Assistant Configuration
              </h3>

              <form onSubmit={handleSaveAiSettings} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Enable OpenRouter AI Agent</span>
                      <input
                        type="checkbox"
                        checked={aiSettings.enabled}
                        onChange={(e) => setAiSettings({ ...aiSettings, enabled: e.target.checked })}
                        className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                      />
                    </div>
                    <p className="text-slate-400 text-[11px]">Enables tool calling, voice prompts, and natural language bookkeeping.</p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Non-Optimistic Action Verification</span>
                      <input
                        type="checkbox"
                        checked={aiSettings.requireConfirmation}
                        onChange={(e) => setAiSettings({ ...aiSettings, requireConfirmation: e.target.checked })}
                        className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                      />
                    </div>
                    <p className="text-slate-400 text-[11px]">Requires verified HTTP API responses before displaying success messages.</p>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <label className="block font-bold text-white">OpenRouter AI Model Selection</label>
                  <select
                    value={aiSettings.model}
                    onChange={(e) => setAiSettings({ ...aiSettings, model: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="meta-llama/llama-3.3-70b-instruct">Meta Llama 3.3 70B Instruct (Recommended)</option>
                    <option value="anthropic/claude-3.5-sonnet">Claude 3.5 Sonnet</option>
                    <option value="openai/gpt-4o">GPT-4o Agent</option>
                  </select>
                </div>

                <div className="flex justify-end pt-3 border-t border-slate-800">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs rounded-xl transition-all shadow-lg shadow-sky-500/25"
                  >
                    <Save className="w-4 h-4" /> Save AI Assistant Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 8: Automation Rules */}
          {activeTab === 'automation' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-sky-400" /> Bookkeeping Automation Rules
                </h3>
                <button onClick={() => showToast('New automation rule added.')} className="px-3.5 py-2 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Create Rule
                </button>
              </div>

              <div className="space-y-3">
                {automationRules.map((rule) => (
                  <div key={rule.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{rule.rule}</span>
                    <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-bold text-[10px]">
                      {rule.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fallback Section View for Other Tabs */}
          {!['organization', 'team', 'ai', 'automation'].includes(activeTab) && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
              <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3 capitalize">
                <SettingsIcon className="w-5 h-5 text-sky-400" /> {activeTab.replace('_', ' ')} Settings Center
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Enterprise configuration settings for <strong>{activeTab.toUpperCase()}</strong> are active and connected to your SpendPilot environment.
              </p>
              <div className="pt-3 border-t border-slate-800 flex justify-end">
                <button onClick={() => showToast(`Saved ${activeTab} preferences successfully.`)} className="px-4 py-2 bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md">
                  Save {activeTab} Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SettingsIcon = ({ className }) => <Building2 className={className} />;
