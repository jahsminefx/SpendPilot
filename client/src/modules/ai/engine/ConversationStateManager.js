// ConversationStateManager.js - State Machine Manager for SpendPilot AI
const PENDING_STATE_KEY = 'spendpilot_ai_pending_state_v2';

export class ConversationStateManager {
  static getPendingState() {
    try {
      const raw = localStorage.getItem(PENDING_STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  static setPendingState(state) {
    try {
      if (!state) {
        localStorage.removeItem(PENDING_STATE_KEY);
      } else {
        localStorage.setItem(PENDING_STATE_KEY, JSON.stringify(state));
      }
    } catch (e) {}
  }

  static clearPendingState() {
    try {
      localStorage.removeItem(PENDING_STATE_KEY);
    } catch (e) {}
  }
}
