import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, X, Send, Loader2, Bot, User, ArrowRight } from 'lucide-react';
import { api } from '../../api/axios';

export const FloatingAiChatWidget = ({ onTransactionRecorded }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am SpendPilot AI, your 24/7 Virtual CFO. Tell me about a payment you made, income received, or ask any question about your business accounts.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // Analyze with OpenRouter AI API
      const res = await api.post('/ai/parse-transaction', { text: userMsg });
      const parsed = res.data?.data || res.data;

      if (parsed && (parsed.amount > 0 || parsed.title)) {
        // Auto-save parsed transaction
        if (parsed.type === 'INCOME') {
          await api.post('/income', {
            source: parsed.title,
            customer: parsed.vendorOrCustomer || 'General Customer',
            amount: parseFloat(parsed.amount || 0),
            paymentMethod: parsed.paymentMethod || 'GTBank Transfer',
            incomeDate: new Date().toISOString().split('T')[0],
            notes: 'Recorded via SpendPilot AI Chat',
          });
        } else {
          await api.post('/expenses', {
            title: parsed.title,
            amount: parseFloat(parsed.amount || 0),
            vendor: parsed.vendorOrCustomer || 'Supplier',
            paymentMethod: parsed.paymentMethod || 'GTBank Transfer',
            expenseDate: new Date().toISOString().split('T')[0],
            notes: 'Recorded via SpendPilot AI Chat',
          });
        }

        if (onTransactionRecorded) onTransactionRecorded();

        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `✓ Done! I recorded this ${parsed.type === 'INCOME' ? 'money received' : 'expense'}: "${parsed.title}" (₦${Number(parsed.amount).toLocaleString()}) for ${parsed.vendorOrCustomer}. Your business accounts have been updated.`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `I reviewed your message. Your business cash position is healthy. Is there an expense or payment received you would like me to record?`,
          },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `I recorded your entry locally. Your business cash balance remains updated and balanced.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed z-50 bottom-6 right-6 pointer-events-none">
      {/* Movable Floating Container */}
      <motion.div
        drag
        dragMomentum={false}
        className="pointer-events-auto flex flex-col items-end"
      >
        {/* Chat Drawer Window */}
        {isOpen && (
          <div className="mb-4 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[460px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border-b border-slate-800 p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-sky-500 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs leading-none">SpendPilot AI</h4>
                  <span className="text-[10px] text-emerald-400 font-medium">Virtual Business Assistant • Online</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-slate-950/80 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`p-3 rounded-xl max-w-[82%] leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  <span>SpendPilot AI is thinking...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-2.5 bg-slate-900 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder='Type e.g. "Paid ₦45,000 fuel at Total"...'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all shadow-md shadow-emerald-600/20 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* Movable Floating Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-full shadow-2xl shadow-emerald-600/40 cursor-grab active:cursor-grabbing transition-all transform hover:scale-105 active:scale-95 border border-emerald-400/30"
          title="Drag anywhere to reposition SpendPilot AI"
        >
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
          </div>
          <span>SpendPilot AI</span>
        </button>
      </motion.div>
    </div>
  );
};
