import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, X } from 'lucide-react';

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
            <h3 className="text-lg font-bold text-white">Let's set up your business</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-bold text-white text-base">1. Tell us about your business</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We have set up your business profile with default NGN currency and tax readiness.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs text-slate-300 font-semibold">Your Default Settings:</span>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>✓ Default Currency: <strong>Nigerian Naira (NGN ₦)</strong></li>
                <li>✓ Business Accounts: <strong>GTBank, POS Wallet, Petty Cash</strong></li>
              </ul>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-bold text-white text-base">2. Confirm your bank accounts and POS wallets</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Check your available cash accounts so SpendPilot can keep your business money organized.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs text-slate-300 font-semibold">Available Cash Balances:</span>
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
            <h4 className="font-bold text-white text-base">3. You're all set up!</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your business is ready. You can now record money spent, track customer payments, and monitor your available cash.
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
              <CheckCircle2 className="w-4 h-4" /> Finish Setup & Get Started
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
