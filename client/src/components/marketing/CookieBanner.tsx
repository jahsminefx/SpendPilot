import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('spendpilot_cookie_consent');
    if (!consent) setAccepted(false);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('spendpilot_cookie_consent', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 z-50 max-w-md bg-slate-900/95 border border-slate-800 backdrop-blur-xl p-4 rounded-2xl shadow-2xl flex items-start gap-3">
      <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
        <Cookie className="w-5 h-5" />
      </div>
      <div className="flex-1 text-xs text-slate-300">
        <p className="font-semibold text-white mb-1">Cookie & Privacy Notice</p>
        <p className="text-slate-400 leading-relaxed mb-3">
          SpendPilot uses essential cookies and analytics to enhance your experience and secure financial transactions.
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={handleAccept}
            className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white font-medium rounded-lg text-xs transition-colors"
          >
            Accept All
          </button>
          <a href="/privacy" className="px-3 py-1.5 text-slate-400 hover:text-white font-medium text-xs">
            Learn More
          </a>
        </div>
      </div>
      <button onClick={handleAccept} className="text-slate-500 hover:text-slate-300">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
