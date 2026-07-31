// ResponseFormatter.js - Natural, friendly business language response formatting
export class ResponseFormatter {
  static formatSummary({ type = 'Expense', category, description, amount, account, date = 'Today' }) {
    return `I understood the following transaction:\n\n• Type: ${type}\n• Category: ${category}\n• Description: ${description}\n• Amount: ₦${Number(amount).toLocaleString()}\n• Account: ${account}\n• Date: ${date}\n\nWould you like me to save it?`;
  }

  static formatSuccess({ type = 'Expense', description, amount, account, category }) {
    return `✅ ${type} recorded successfully.\n\n${description}\n₦${Number(amount).toLocaleString()}\nPaid from ${account}\nCategory: ${category}\n\nYour dashboard and cash balances have been updated.`;
  }

  static formatTransferSuccess({ amount, fromAccount, toAccount }) {
    return `✅ Internal Transfer completed successfully.\n\nTransferred ₦${Number(amount).toLocaleString()}\nFrom: ${fromAccount}\nTo: ${toAccount}\n\nYour bank and wallet balances have been updated.`;
  }

  static formatCancel() {
    return `Cleared. The pending transaction has been cancelled. What else can I help you with?`;
  }
}
