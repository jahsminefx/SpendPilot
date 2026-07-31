// CfoPersonalityFormatter.js - Formats AI responses with rich CFO business impact & runway commentary
export class CfoPersonalityFormatter {
  static formatExpenseImpact(description, amount, accountName, newCashBalance, runwayMonths) {
    return `Done! I've recorded the ₦${Number(amount).toLocaleString()} expense for "${description}" paid from your ${accountName}.\n\nYour available cash is now ₦${Number(newCashBalance).toLocaleString()}, and your projected cash runway is approximately ~${runwayMonths} months. Your business dashboard has been updated.`;
  }

  static formatRevenueImpact(description, amount, accountName, newCashBalance, runwayMonths) {
    return `Done! I've recorded the ₦${Number(amount).toLocaleString()} customer payment ("${description}") deposited into your ${accountName}.\n\nYour available cash increased to ₦${Number(newCashBalance).toLocaleString()}, and your projected cash runway improved to ~${runwayMonths} months. Your business dashboard has been updated.`;
  }

  static formatTransferImpact(amount, fromAccount, toAccount, newCashBalance) {
    return `Done! I've executed the internal transfer of ₦${Number(amount).toLocaleString()} from ${fromAccount} to ${toAccount}.\n\nYour total available cash remains ₦${Number(newCashBalance).toLocaleString()} across all accounts, and your bank ledger balance has been updated.`;
  }
}
