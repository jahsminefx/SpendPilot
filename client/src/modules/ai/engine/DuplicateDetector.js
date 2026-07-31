// DuplicateDetector.js - Prevents accidental duplicate transactions
export class DuplicateDetector {
  static checkDuplicate(amount, title, expenses = [], incomes = []) {
    if (!amount) return false;

    // Check if expense with same amount was recorded today
    const today = new Date().toISOString().split('T')[0];

    const duplicateExp = expenses.find((e) => {
      const eDate = new Date(e.expenseDate || e.createdAt || Date.now()).toISOString().split('T')[0];
      return Number(e.amount) === Number(amount) && eDate === today;
    });

    if (duplicateExp) {
      return {
        isDuplicate: true,
        type: 'Expense',
        existingItem: duplicateExp,
        warning: `⚠️ Duplicate Warning: A similar expense of ₦${Number(amount).toLocaleString()} ("${duplicateExp.title}") was recorded today. Would you still like to save another one?`,
      };
    }

    const duplicateInc = incomes.find((i) => {
      const iDate = new Date(i.incomeDate || i.createdAt || Date.now()).toISOString().split('T')[0];
      return Number(i.amount) === Number(amount) && iDate === today;
    });

    if (duplicateInc) {
      return {
        isDuplicate: true,
        type: 'Income',
        existingItem: duplicateInc,
        warning: `⚠️ Duplicate Warning: A similar payment of ₦${Number(amount).toLocaleString()} ("${duplicateInc.source}") was recorded today. Would you still like to save another one?`,
      };
    }

    return { isDuplicate: false };
  }
}
