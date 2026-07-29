import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, X, Building2, Landmark, Tag } from 'lucide-react';

export const SetupWizardModal = ({ isOpen, onClose, onComplete }) => {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 space-y-6 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2.5 py-1 rounded-full">
              Step {step} of 3
            </span>
            <h3 className="text-lg font-bold text-white">SpendPilot Setup Wizard</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-bold text-white text-base">1. Configure Organization Profile</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Set up your business registration details, Tax Identification Number (TIN), and default operating currency.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs text-slate-300 font-semibold">Verified Defaults:</span>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>✓ Default Currency: <strong>NGN (₦)</strong></li>
                <li>✓ Double-Entry Chart of Accounts: <strong>Initialized (1000 - 5030)</strong></li>
              </ul>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-bold text-white text-base">2. Confirm Cash Accounts & POS Wallets</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Verify your default GTBank operating account, Petty Cash vault, and OPay / Moniepoint POS wallets.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs text-slate-300 font-semibold">Active Liquidity Balances:</span>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>✓ GTBank Main Account: ₦1,850,000</li>
                <li>✓ POS Wallet / OPay: ₦320,000</li>
                <li>✓ Petty Cash Vault: ₦50,000</li>
              </ul>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-bold text-white text-base">3. Setup Completed!</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your business is ready for automated expense logging, double-entry ledger tracking, and bank reconciliation.
            </p>
          </div>
        )}

        <div className="flex justify-between items-center pt-3 border-t border-slate-800">
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-white font-semibold"
          >
            Skip Setup
          </button>
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm rounded-xl"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl"
            >
              <CheckCircle2 className="w-4 h-4" /> Finish Setup & Launch
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
