// ConversationMemory.js - In-memory daily conversation cache for instant response memory
const DAILY_CACHE_KEY = 'spendpilot_ai_daily_memory_v1';

export class ConversationMemory {
  static getDailyMemory() {
    try {
      const raw = localStorage.getItem(DAILY_CACHE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  static addEntry(entry) {
    try {
      const current = this.getDailyMemory();
      const updated = [entry, ...current].slice(0, 50);
      localStorage.setItem(DAILY_CACHE_KEY, JSON.stringify(updated));
    } catch (e) {}
  }

  static getTodayTotalSpent() {
    const entries = this.getDailyMemory().filter((e) => e.type === 'EXPENSE');
    return entries.reduce((s, e) => s + Number(e.amount || 0), 0);
  }

  static getTodayTotalReceived() {
    const entries = this.getDailyMemory().filter((e) => e.type === 'REVENUE');
    return entries.reduce((s, e) => s + Number(e.amount || 0), 0);
  }
}
