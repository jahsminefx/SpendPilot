import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { DashboardOverview } from './modules/dashboard/DashboardOverview';
import { ExpenseList } from './modules/expenses/ExpenseList';
import { IncomeList } from './modules/income/IncomeList';
import { ReconciliationDashboard } from './modules/reconciliation/ReconciliationDashboard';
import { RecurringList } from './modules/recurring/RecurringList';
import { VendorList } from './modules/vendors/VendorList';
import { ReceiptLibrary } from './modules/receipts/ReceiptLibrary';
import { LedgerViewer } from './modules/ledger/LedgerViewer';
import { BudgetList } from './modules/budgets/BudgetList';
import { AccountList } from './modules/accounts/AccountList';
import { ReportsView } from './modules/reports/ReportsView';
import { SettingsView } from './modules/settings/SettingsView';
import { ActivityTimeline } from './modules/activity/ActivityTimeline';
import { FinancialCalendar } from './modules/calendar/FinancialCalendar';
import { GlobalSearchModal } from './modules/search/GlobalSearchModal';
import { ExportCenterModal } from './modules/export/ExportCenterModal';
import { SetupWizardModal } from './modules/onboarding/SetupWizardModal';
import { PeriodLockModal } from './modules/periodlock/PeriodLockModal';
import { NotificationCenter } from './modules/alerts/NotificationCenter';
import { AddExpenseModal } from './modules/expenses/AddExpenseModal';
import { AddIncomeModal } from './modules/income/AddIncomeModal';
import { AiAssistantModal } from './modules/ai/AiAssistantModal';
import { SpendPilotAiView } from './modules/ai/SpendPilotAiView';
import { FloatingAiChatWidget } from './modules/ai/FloatingAiChatWidget';
import { AuthView } from './modules/auth/AuthView';
import { api } from './api/axios';
import { Search, Bell, Download, Lock, HelpCircle, Sparkles } from 'lucide-react';

// Marketing Pages
import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { PricingPage } from './pages/PricingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { BlogPage } from './pages/BlogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SecurityPage } from './pages/SecurityPage';
import { IntegrationsPage } from './pages/IntegrationsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LegalPage } from './pages/LegalPage';

// Protected App Workspace Layout
export const AppWorkspace = () => {
  const { token, organization } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Global Modals State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const fetchAppData = async () => {
    if (!token || !organization) return;
    setLoading(true);
    try {
      const [expRes, incRes, catRes, bdgRes, accRes] = await Promise.all([
        api.get('/expenses'),
        api.get('/income'),
        api.get('/expenses/categories'),
        api.get('/budgets'),
        api.get('/accounts'),
      ]);

      const expData = expRes.data?.data || expRes.data;
      const incData = incRes.data?.data || incRes.data;
      const catData = catRes.data?.data || catRes.data;
      const bdgData = bdgRes.data?.data || bdgRes.data;
      const accData = accRes.data?.data || accRes.data;

      setExpenses(Array.isArray(expData) ? expData : []);
      setIncomes(Array.isArray(incData) ? incData : []);
      setCategories(Array.isArray(catData) ? catData : []);
      setBudgets(Array.isArray(bdgData) ? bdgData : []);
      setAccounts(Array.isArray(accData) ? accData : []);
    } catch (err) {
      console.error('Failed to fetch app data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppData();
  }, [token, organization]);

  const handleQuickAction = (action) => {
    if (action === 'add-expense') setIsAddExpenseOpen(true);
    else if (action === 'add-income') setIsAddIncomeOpen(true);
    else if (action === 'transfer') setActiveTab('accounts');
    else if (action === 'create-budget') setActiveTab('budgets');
    else if (action === 'add-vendor') setActiveTab('vendors');
    else if (action === 'import-statement') setActiveTab('reconciliation');
    else if (action === 'open-export') setIsExportOpen(true);
    else if (action === 'lock-period') setIsLockModalOpen(true);
  };

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar with Global Tools */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/60 backdrop-blur-md px-8 flex items-center justify-between">
          {/* Global Search Bar Button (Ctrl+K) */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-3 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 px-3.5 py-1.5 rounded-xl text-xs w-72 transition-colors"
          >
            <Search className="w-4 h-4 text-slate-500" />
            <span>Search transactions, accounts...</span>
            <kbd className="ml-auto bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded text-[10px] font-mono">Ctrl+K</kbd>
          </button>

          {/* Action Icons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 rounded-xl text-xs font-bold transition-all shadow-sm"
              title="SpendPilot AI Modal"
            >
              <Sparkles className="w-4 h-4" /> SpendPilot AI
            </button>
            <button
              onClick={() => setIsWizardOpen(true)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
              title="Setup Wizard"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsExportOpen(true)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
              title="Export Center"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsLockModalOpen(true)}
              className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-xl transition-colors"
              title="Close & Lock Period"
            >
              <Lock className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsNotifOpen(true)}
              className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
            </button>
          </div>
        </header>

        {/* View Router */}
        <main className="flex-1 p-8 overflow-y-auto max-w-7xl">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              expenses={expenses}
              incomes={incomes}
              accounts={accounts}
              budgets={budgets}
              onQuickAction={handleQuickAction}
            />
          )}
          {activeTab === 'ai-assistant' && (
            <SpendPilotAiView
              expenses={expenses}
              incomes={incomes}
              accounts={accounts}
              budgets={budgets}
              onTransactionRecorded={fetchAppData}
            />
          )}
          {activeTab === 'income' && (
            <IncomeList
              incomes={incomes}
              accounts={accounts}
              categories={categories}
              onIncomeAdded={fetchAppData}
            />
          )}
          {activeTab === 'expenses' && (
            <ExpenseList
              expenses={expenses}
              categories={categories}
              accounts={accounts}
              onExpenseAdded={fetchAppData}
            />
          )}
          {activeTab === 'accounts' && (
            <AccountList accounts={accounts} expenses={expenses} incomes={incomes} onAccountAdded={fetchAppData} />
          )}
          {activeTab === 'reconciliation' && (
            <ReconciliationDashboard accounts={accounts} />
          )}
          {activeTab === 'recurring' && <RecurringList />}
          {activeTab === 'vendors' && <VendorList />}
          {activeTab === 'receipts' && <ReceiptLibrary expenses={expenses} />}
          {activeTab === 'ledger' && <LedgerViewer />}
          {activeTab === 'budgets' && (
            <BudgetList budgets={budgets} categories={categories} onBudgetAdded={fetchAppData} />
          )}
          {activeTab === 'calendar' && <FinancialCalendar />}
          {activeTab === 'activity' && <ActivityTimeline />}
          {activeTab === 'reports' && <ReportsView />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Global Movable Floating AI Chat Widget across all pages */}
      <FloatingAiChatWidget
        expenses={expenses}
        incomes={incomes}
        accounts={accounts}
        budgets={budgets}
        onTransactionRecorded={fetchAppData}
      />

      {/* Global Modals & Drawers */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        expenses={expenses}
        incomes={incomes}
        accounts={accounts}
        onNavigate={(tab) => setActiveTab(tab)}
      />

      {isExportOpen && (
        <ExportCenterModal
          expenses={expenses}
          incomes={incomes}
          accounts={accounts}
          onClose={() => setIsExportOpen(false)}
        />
      )}

      <SetupWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onComplete={() => setIsWizardOpen(false)}
      />

      {isLockModalOpen && (
        <PeriodLockModal
          onClose={() => setIsLockModalOpen(false)}
          onSuccess={() => setIsLockModalOpen(false)}
        />
      )}

      {isNotifOpen && <NotificationCenter onClose={() => setIsNotifOpen(false)} />}

      {isAddExpenseOpen && (
        <AddExpenseModal
          categories={categories}
          accounts={accounts}
          onClose={() => setIsAddExpenseOpen(false)}
          onSuccess={() => {
            setIsAddExpenseOpen(false);
            fetchAppData();
          }}
        />
      )}

      {isAddIncomeOpen && (
        <AddIncomeModal
          categories={categories}
          accounts={accounts}
          onClose={() => setIsAddIncomeOpen(false)}
          onSuccess={() => {
            setIsAddIncomeOpen(false);
            fetchAppData();
          }}
        />
      )}

      {isAiModalOpen && (
        <AiAssistantModal
          onClose={() => setIsAiModalOpen(false)}
          onSuccess={() => {
            setIsAiModalOpen(false);
            fetchAppData();
          }}
        />
      )}
    </div>
  );
};

// Main App Router Setup
export const App = () => {
  return (
    <Routes>
      {/* Public Marketing Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/solutions" element={<SolutionsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/security" element={<SecurityPage />} />
      <Route path="/integrations" element={<IntegrationsPage />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="/privacy" element={<LegalPage type="privacy" />} />
      <Route path="/terms" element={<LegalPage type="terms" />} />

      {/* Auth Routes */}
      <Route path="/login" element={<AuthView />} />
      <Route path="/register" element={<AuthView />} />

      {/* Protected SaaS App Workspace */}
      <Route path="/app" element={<AppWorkspace />} />
      <Route path="/dashboard" element={<AppWorkspace />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
