// AccountingExplainer.js - Explains financial principles & debits/credits in plain English
export class AccountingExplainer {
  static explain(prompt) {
    const lower = prompt.toLowerCase();

    if (lower.includes('why did my cash reduce') || lower.includes('cash reduce')) {
      return `💡 Accounting Explanation:\n\nYour cash balance decreased because an expense or transfer was posted. In double-entry bookkeeping, when you spend money, your Asset account (Cash/Bank) is CREDITED (decreased), and your Expense account is DEBITED (increased).`;
    }

    if (lower.includes('why is this a debit') || lower.includes('what is a debit')) {
      return `💡 Accounting Explanation:\n\nIn business accounting, a DEBIT increases Expense and Asset accounts, but decreases Revenue and Liability accounts. When you buy diesel or equipment, the expense account is debited to record the cost.`;
    }

    return `💡 Accounting Explanation:\n\nSpendPilot uses double-entry bookkeeping. Every financial transaction has two sides (a Debit and a Credit) ensuring your total assets always equal your liabilities plus equity.`;
  }
}
