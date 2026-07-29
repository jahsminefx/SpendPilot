import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { ShoppingBag, Utensils, GraduationCap, Building2, HeartHandshake, HardHat, Briefcase, Stethoscope, Factory, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SolutionsPage: React.FC = () => {
  const industries = [
    { id: 'retail', title: 'Retail & E-Commerce', icon: ShoppingBag, desc: 'Track daily cash drawer sales, supplier purchase orders, and multi-location store expenses.' },
    { id: 'logistics', title: 'Restaurants & Hospitality', icon: Utensils, desc: 'Monitor daily food inventory purchases, kitchen fuel costs, and staff shift wages.' },
    { id: 'schools', title: 'Schools & Education', icon: GraduationCap, desc: 'Manage departmental budgets, tuition income accounts, and monthly payroll distributions.' },
    { id: 'churches', title: 'Churches & Religious Bodies', icon: Building2, desc: 'Track offerings, tithes, project donations, and transparent audit logging for board reporting.' },
    { id: 'ngos', title: 'NGOs & Non-Profits', icon: HeartHandshake, desc: 'Grant-restricted budget tracking, multi-currency reporting, and donor audit compliance.' },
    { id: 'construction', title: 'Construction & Real Estate', icon: HardHat, desc: 'Track site-by-site material expenses, subcontractor payouts, and project cost overruns.' },
    { id: 'professional', title: 'Professional Services', icon: Briefcase, desc: 'Client retainer tracking, project expense reimbursement, and quarterly tax reporting.' },
    { id: 'healthcare', title: 'Healthcare & Clinics', icon: Stethoscope, desc: 'Pharmaceutical supplier invoicing, medical equipment maintenance, and branch accounts.' },
    { id: 'manufacturing', title: 'Manufacturing', icon: Factory, desc: 'Raw material procurement, factory utility tracking, and product inventory valuation.' },
    { id: 'logistics-co', title: 'Logistics & Fleet', icon: Truck, desc: 'Driver fuel expenses, vehicle maintenance logs, POS wallet reconciliation, and fleet cost analysis.' },
  ];

  return (
    <MarketingLayout
      title="Industry Solutions - SpendPilot FinOps"
      description="SpendPilot is tailored for Retail, Restaurants, Schools, Construction, Logistics, Healthcare, and Professional Services across Africa."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Tailored SME Solutions</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Built for Every Industry Operating in Africa
          </h1>
          <p className="text-slate-400 text-lg">
            Discover how SpendPilot solves specific financial operational challenges across different sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div id={ind.id} key={ind.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-sky-500/50 transition-colors">
                <div className="p-3 w-fit rounded-2xl bg-sky-500/10 text-sky-400">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{ind.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{ind.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-8">
          <Link to="/register" className="px-8 py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl shadow-xl shadow-sky-500/25 inline-block">
            Start Free for Your Industry
          </Link>
        </div>
      </section>
    </MarketingLayout>
  );
};
