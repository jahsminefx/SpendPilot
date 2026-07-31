// CommandPaletteParser.js - Smart command palette handler for slash commands (/expense, /transfer, /report, etc.)
export class CommandPaletteParser {
  static isCommand(text) {
    return text && text.trim().startsWith('/');
  }

  static parseCommand(text) {
    const trimmed = text.trim();
    const parts = trimmed.slice(1).split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    if (cmd === 'expense') {
      return { intent: 'EXPENSE', prompt: `Bought ${args || 'business item'}` };
    }
    if (cmd === 'revenue' || cmd === 'income') {
      return { intent: 'REVENUE', prompt: `Received ${args || 'customer payment'}` };
    }
    if (cmd === 'transfer') {
      return { intent: 'TRANSFER', prompt: `Move ${args || '250k from cash to Moniepoint'}` };
    }
    if (cmd === 'balance') {
      return { intent: 'BALANCE', prompt: 'What is my cash position?' };
    }
    if (cmd === 'report' || cmd === 'reports') {
      return { intent: 'REPORTS', prompt: 'Show this month reports' };
    }
    if (cmd === 'health') {
      return { intent: 'ANALYTICS', prompt: 'Show business health index' };
    }
    if (cmd === 'help') {
      return { intent: 'HELP', prompt: 'Show available AI commands' };
    }

    return { intent: 'UNKNOWN', prompt: args || text };
  }
}
