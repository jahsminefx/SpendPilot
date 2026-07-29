import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { BookOpen, Video, FileText, HelpCircle, Download, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ResourcesPage: React.FC = () => {
  const cards = [
    { title: 'Documentation & Architecture', icon: BookOpen, desc: 'Step-by-step guides on setting up your SME chart of accounts and double-entry ledger.' },
    { title: 'Video Tutorials & Webinars', icon: Video, desc: 'Watch walk-through videos on managing expenses, creating budgets, and exporting tax reports.' },
    { title: 'SME Accounting Guides', icon: FileText, desc: 'Downloadable PDF guides on African SME tax compliance (VAT, PAYE, WHT) and cash flow management.' },
    { title: 'Help Center & Knowledge Base', icon: HelpCircle, desc: 'Search our comprehensive knowledge base for answers to common configuration questions.' },
    { title: 'API Documentation (v1)', icon: Code, desc: 'Developer docs for connecting SpendPilot REST endpoints to your custom ERP or e-commerce store.' },
    { title: 'Financial Templates & Spreadsheets', icon: Download, desc: 'Free Excel templates for cash flow projection, petty cash logs, and inventory valuation.' },
  ];

  return (
    <MarketingLayout
      title="Resources & Learning Hub - SpendPilot"
      description="Documentation, guides, video tutorials, API docs, and financial templates for growing businesses."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Knowledge Hub</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Resources to Master SME FinOps
          </h1>
          <p className="text-slate-400 text-lg">
            Everything you need to optimize business cash flow and streamline financial operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-sky-500/50 transition-colors">
                <div className="p-3 w-fit rounded-2xl bg-sky-500/10 text-sky-400">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{card.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                <Link to="#" className="text-xs font-semibold text-sky-400 hover:underline inline-block pt-2">
                  Explore Resource →
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </MarketingLayout>
  );
};
