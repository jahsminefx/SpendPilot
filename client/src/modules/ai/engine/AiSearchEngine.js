// AiSearchEngine.js - Natural language search engine across expenses, revenue, accounts, vendors, and ledger
export class AiSearchEngine {
  static search(prompt, expenses = [], incomes = [], accounts = []) {
    if (!prompt) return [];
    const lower = prompt.toLowerCase();

    // Amount threshold e.g. "over 50k", "above 500k"
    let minAmount = 0;
    const overMatch = lower.match(/(over|above|greater than)\s*(\d+k|\d+m|\d+)/);
    if (overMatch) {
      const raw = overMatch[2];
      if (raw.endsWith('k')) minAmount = parseFloat(raw) * 1000;
      else if (raw.endsWith('m')) minAmount = parseFloat(raw) * 1000000;
      else minAmount = parseFloat(raw);
    }

    const matches = [];

    // Search Expenses
    expenses.forEach((e) => {
      const titleMatch = e.title?.toLowerCase().includes(lower) || e.vendor?.toLowerCase().includes(lower) || e.category?.name?.toLowerCase().includes(lower);
      const amountMatch = minAmount > 0 ? Number(e.amount) >= minAmount : true;

      if ((titleMatch || lower.includes('fuel') && e.title?.toLowerCase().includes('fuel') || lower.includes('expense')) && amountMatch) {
        matches.push({ type: 'Expense', title: e.title, amount: e.amount, date: e.expenseDate || e.createdAt, account: e.paymentMethod });
      }
    });

    // Search Revenue
    incomes.forEach((i) => {
      const sourceMatch = i.source?.toLowerCase().includes(lower) || i.customer?.toLowerCase().includes(lower);
      const amountMatch = minAmount > 0 ? Number(i.amount) >= minAmount : true;

      if ((sourceMatch || lower.includes('customer') || lower.includes('revenue')) && amountMatch) {
        matches.push({ type: 'Income', title: i.source, amount: i.amount, date: i.incomeDate || i.createdAt, account: i.paymentMethod });
      }
    });

    return matches;
  }

  static formatSearchResults(prompt, results) {
    if (!results || results.length === 0) {
      return `🔍 Search Results for "${prompt}":\nNo matching transactions found in your records.`;
    }

    const itemsStr = results
      .slice(0, 5)
      .map((r) => `• [${r.type}] ${r.title}: ₦${Number(r.amount).toLocaleString()} (${r.account || 'GTBank'})`)
      .join('\n');

    return `🔍 Search Results for "${prompt}" (${results.length} found):\n${itemsStr}`;
  }
}
