import React from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';

  return (
    <MarketingLayout title={`${title} - SpendPilot`} description={`Read the official ${title} for SpendPilot.`}>
      <section className="py-20 max-w-4xl mx-auto px-4 space-y-8">
        <div className="space-y-2 border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-extrabold text-white">{title}</h1>
          <p className="text-xs text-slate-400">Last updated: July 2026 • Compliance & Security</p>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 text-sm space-y-6 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                At SpendPilot, we respect your privacy and are committed to protecting your organizational financial data and personal information in compliance with NDPR and international data protection laws.
              </p>
              <h3 className="text-lg font-bold text-white">1. Information We Collect</h3>
              <p>
                We collect information you provide directly, including user names, business registration details, receipt uploads, transaction entries, and bank account metadata required for accounting calculations.
              </p>
              <h3 className="text-lg font-bold text-white">2. How We Use Financial Data</h3>
              <p>
                Financial transaction data is processed exclusively to generate your double-entry general ledger, expense analytics, budgets, and reporting summaries. We do not sell your financial data.
              </p>
            </>
          ) : (
            <>
              <p>
                These Terms of Service govern your access to and use of the SpendPilot platform. By creating an organization account, you agree to these terms.
              </p>
              <h3 className="text-lg font-bold text-white">1. Organization Accounts & Responsibilities</h3>
              <p>
                You are responsible for maintaining the confidentiality of your login credentials and for all activities conducted under your organization tenant account.
              </p>
              <h3 className="text-lg font-bold text-white">2. Subscription Terms & Cancellations</h3>
              <p>
                Paid plans are billed on a monthly or annual subscription basis. You may upgrade, downgrade, or cancel your subscription at any time via your billing settings.
              </p>
            </>
          )}
        </div>
      </section>
    </MarketingLayout>
  );
};
