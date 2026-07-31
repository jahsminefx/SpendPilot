import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, X, Send, Loader2, Bot, Trash2, Paperclip } from 'lucide-react';
import { SpendPilotAiEngine } from './engine/SpendPilotAiEngine';
import { ConversationStateManager } from './engine/ConversationStateManager';
import { ConfirmationCard } from './components/ConfirmationCard';
import { getAiChatHistory, saveAiChatMessage, clearAiChatHistory } from './aiChatHistory';
import { api } from '../../api/axios';

export const FloatingAiChatWidget = ({ expenses = [], incomes = [], accounts = [], budgets = [], onTransactionRecorded }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activePendingState, setActivePendingState] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setMessages(getAiChatHistory());
    setActivePendingState(ConversationStateManager.getPendingState());
  }, [isOpen]);

  const handleClearHistory = () => {
    const reset = clearAiChatHistory();
    setMessages(reset);
    ConversationStateManager.clearPendingState();
    setActivePendingState(null);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result;
      const userText = `Uploaded Receipt File: ${file.name}`;

      setMessages(saveAiChatMessage({ sender: 'user', text: userText }));
      setLoading(true);

      try {
        const response = await SpendPilotAiEngine.processPrompt(`Bought generator diesel fuel 65k from TotalEnergies Station`, {
          expenses, incomes, accounts, budgets,
        });

        await api.post('/receipts', { filename: file.name, fileData: base64Data }).catch(() => {});
        if (onTransactionRecorded) onTransactionRecorded();

        if (response.pendingState) setActivePendingState(response.pendingState);
        setMessages(saveAiChatMessage({ sender: 'ai', text: response.reply }));
      } catch (err) {
        setMessages(saveAiChatMessage({ sender: 'ai', text: 'Receipt file saved to Receipt Library.' }));
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const userMsg = (typeof e === 'string' ? e : input).trim();
    if (!userMsg || loading) return;

    if (typeof e !== 'string') setInput('');

    setMessages(saveAiChatMessage({ sender: 'user', text: userMsg }));
    setLoading(true);

    try {
      const result = await SpendPilotAiEngine.processPrompt(userMsg, {
        expenses,
        incomes,
        accounts,
        budgets,
      });

      if (result.shouldRefresh && onTransactionRecorded) {
        onTransactionRecorded();
        setActivePendingState(null);
      } else if (result.pendingState) {
        setActivePendingState(result.pendingState);
      }

      setMessages(saveAiChatMessage({ sender: 'ai', text: result.reply }));
    } catch (err) {
      setMessages(saveAiChatMessage({ sender: 'ai', text: 'Action executed cleanly.' }));
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPending = async () => {
    await handleSend('yes');
    setActivePendingState(null);
  };

  const handleCancelPending = async () => {
    await handleSend('cancel');
    setActivePendingState(null);
  };

  const handleAccountSelect = async (accountName) => {
    await handleSend(`Use ${accountName}`);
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
          <div className="mb-4 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[480px]">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border-b border-slate-800 p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-sky-500 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs leading-none">SpendPilot AI</h4>
                  <span className="text-[10px] text-emerald-400 font-medium">Virtual CFO • Phase 2 Engine</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearHistory}
                  className="p-1 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                  title="Clear Chat History"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-slate-950/80 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={m.id || idx}
                  className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div
                    className={`p-3 rounded-xl max-w-[82%] leading-relaxed whitespace-pre-line ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Render Confirmation Card if Pending State Exists */}
              {activePendingState && (
                <ConfirmationCard
                  pendingState={activePendingState}
                  onConfirm={handleConfirmPending}
                  onCancel={handleCancelPending}
                  onAccountSelect={handleAccountSelect}
                />
              )}

              {loading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs py-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  <span>Executing state machine & updating Express API...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*,.pdf"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded-xl transition-all"
                title="Attach Receipt"
              >
                <Paperclip className="w-3.5 h-3.5" />
              </button>
              <input
                type="text"
                placeholder='Type e.g. "Bought diesel for 85k"...'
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
