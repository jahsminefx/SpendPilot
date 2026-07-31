// MonthlyReviewEngine.js - Generates comprehensive monthly CFO reports
export class MonthlyReviewEngine {
  static generateReview(monthName = 'Current Month', expenses = [], incomes = [], accounts = []) {
    const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const totalReceived = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0);
    const netProfit = totalReceived - totalSpent;

    const categoryTotals = {};
    expenses.forEach((e) => {
      const catName = e.category?.name || 'General';
      categoryTotals[catName] = (categoryTotals[catName] || 0) + Number(e.amount);
    });

    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const topCat = sortedCategories[0] || ['Fuel', totalSpent];

    return `📅 Executive CFO Review (${monthName}):\n\n• Total Revenue: ₦${totalReceived.toLocaleString()}\n• Total Expenses: ₦${totalSpent.toLocaleString()}\n• Net Operating Profit: ₦${netProfit.toLocaleString()}\n• Largest Expense Category: ${topCat[0]} (₦${topCat[1].toLocaleString()})\n\n💡 Recommendations & Action Items:\n1. Maintain strict cap on ${topCat[0]} spend.\n2. Reinvest net surplus into high-ROI marketing.\n3. Keep 3-month cash buffer in GTBank Main Account.`;
  }
}
