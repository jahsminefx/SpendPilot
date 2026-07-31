// UndoEngine.js - Handles transaction reversals and undo operations
import { api } from '../../../api/axios';

export class UndoEngine {
  static isUndoCommand(prompt) {
    if (!prompt) return false;
    const lower = prompt.toLowerCase();
    return (
      lower === 'undo' ||
      lower.includes('reverse last') ||
      lower.includes('cancel previous') ||
      lower.includes('restore deleted') ||
      lower.includes('delete last')
    );
  }

  static async reverseLastTransaction(expenses = [], incomes = [], accounts = []) {
    // Find most recent expense or income
    const lastExp = expenses[0];
    const lastInc = incomes[0];

    if (!lastExp && !lastInc) {
      return { success: false, message: 'No recent transactions found to undo.' };
    }

    let isExp = true;
    let targetItem = lastExp;

    if (lastInc && (!lastExp || new Date(lastInc.createdAt || Date.now()) > new Date(lastExp.createdAt || Date.now()))) {
      isExp = false;
      targetItem = lastInc;
    }

    // Restore account balance by reversing entry
    const accountsDb = accounts;
    const targetAccount = accountsDb.find((a) => a.id === targetItem.accountId || a.name?.toLowerCase().includes('gtbank')) || accountsDb[1];

    if (targetAccount) {
      if (isExp) {
        // Reverse expense: add money back to asset account
        targetAccount.balance = Number(targetAccount.balance) + Number(targetItem.amount);
      } else {
        // Reverse income: deduct money from asset account
        targetAccount.balance = Math.max(0, Number(targetAccount.balance) - Number(targetItem.amount));
      }
    }

    return {
      success: true,
      message: `🔄 Reversal Executed:\nUndone ${isExp ? 'Expense' : 'Income'} of ₦${Number(targetItem.amount).toLocaleString()} ("${targetItem.title || targetItem.source}"). Account balance restored.`,
    };
  }
}
