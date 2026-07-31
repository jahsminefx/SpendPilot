// Shared Persistent AI Chat History Manager for SpendPilot AI
const CHAT_HISTORY_KEY = 'spendpilot_ai_chat_history_v1';

const defaultWelcomeMessage = {
  id: 'msg_welcome',
  sender: 'ai',
  text: 'Welcome to SpendPilot AI! I am your 24/7 Virtual CFO. Ask me anything about your business performance, ways to lower spending, or tell me about payments made or received.',
  timestamp: new Date().toISOString(),
};

export const getAiChatHistory = () => {
  try {
    const raw = localStorage.getItem(CHAT_HISTORY_KEY);
    if (!raw) {
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify([defaultWelcomeMessage]));
      return [defaultWelcomeMessage];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [defaultWelcomeMessage];
  } catch (e) {
    return [defaultWelcomeMessage];
  }
};

export const saveAiChatMessage = (message) => {
  try {
    const history = getAiChatHistory();
    const newHistory = [...history, { ...message, id: message.id || `msg_${Date.now()}`, timestamp: new Date().toISOString() }];
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(newHistory));
    return newHistory;
  } catch (e) {
    return [];
  }
};

export const clearAiChatHistory = () => {
  try {
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify([defaultWelcomeMessage]));
    return [defaultWelcomeMessage];
  } catch (e) {
    return [defaultWelcomeMessage];
  }
};
