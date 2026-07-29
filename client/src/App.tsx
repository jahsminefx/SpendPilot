import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Navigation } from './components/Navigation';
import { DashboardOverview } from './modules/dashboard/DashboardOverview';
import { ExpenseList } from './modules/expenses/ExpenseList';
import { LedgerViewer } from './modules/ledger/LedgerViewer';
import { BudgetList } from './modules/budgets/BudgetList';
import { AuthView } from './modules/auth/AuthView';
import { api } from './api/axios';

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
export const AppWorkspace: React.FC = () => {
  const { token, organization } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses' | 'ledger' | 'budgets'>('dashboard');
  const [expenses, setExpenses] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAppData = async () => {
    if (!token || !organization) return;
    setLoading(true);
    try {
      const [expRes, catRes, bdgRes] = await Promise.all([
        api.get('/expenses'),
        api.get('/expenses/categories'),
        api.get('/budgets'),
      ]);

      const expData = expRes.data?.data || expRes.data;
      const catData = catRes.data?.data || catRes.data;
      const bdgData = bdgRes.data?.data || bdgRes.data;

      setExpenses(Array.isArray(expData) ? expData : []);
      setCategories(Array.isArray(catData) ? catData : []);
      setBudgets(Array.isArray(bdgData) ? bdgData : []);
    } catch (err) {
      console.error('Failed to fetch app data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppData();
  }, [token, organization]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 overflow-y-auto max-w-7xl">
        {activeTab === 'dashboard' && <DashboardOverview expenses={expenses} />}
        {activeTab === 'expenses' && (
          <ExpenseList expenses={expenses} categories={categories} onExpenseAdded={fetchAppData} />
        )}
        {activeTab === 'ledger' && <LedgerViewer />}
        {activeTab === 'budgets' && (
          <BudgetList budgets={budgets} categories={categories} onBudgetAdded={fetchAppData} />
        )}
      </main>
    </div>
  );
};

// Main App Router Setup
export const App: React.FC = () => {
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
