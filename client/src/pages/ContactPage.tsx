import React, { useState } from 'react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MarketingLayout
      title="Contact Us & Book a Demo - SpendPilot"
      description="Get in touch with the SpendPilot team at Jahz Group. Book a product demo or get technical support."
    >
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Get In Touch</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            We'd Love to Hear From You
          </h1>
          <p className="text-slate-400 text-lg">
            Have questions about enterprise plans, integrations, or demo bookings? Our team is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400"><Mail className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs text-slate-400">Email Support</p>
                    <p className="font-semibold text-white">support@spendpilot.app</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400"><Phone className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs text-slate-400">Phone & WhatsApp</p>
                    <p className="font-semibold text-white">+234 (0) 800 SPENDPILOT</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400"><MapPin className="w-5 h-5" /></div>
                  <div>
                    <p className="text-xs text-slate-400">Office Location</p>
                    <p className="font-semibold text-white">SpendPilot HQ, Victoria Island / Warri, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-2">
              <h4 className="font-bold text-white">Interactive Map Placeholder</h4>
              <p className="text-xs text-slate-400">Google Maps Integration for SpendPilot Offices.</p>
              <div className="h-40 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-xs text-slate-500 font-mono">
                [ Interactive Map Render ]
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
            <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>

            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 mx-auto" />
                <h4 className="font-bold text-lg">Message Received!</h4>
                <p className="text-xs text-slate-300">Thank you for reaching out. A SpendPilot specialist will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Business Email</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Warri Retail Ltd"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Message / Request</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help your business?"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
                >
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
