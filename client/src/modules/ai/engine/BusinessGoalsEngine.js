// BusinessGoalsEngine.js - Goal setting and progress monitoring engine
export class BusinessGoalsEngine {
  static getGoalsStatus(expenses = [], incomes = [], accounts = []) {
    const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
    const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const totalReceived = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0);

    const fuelSpent = expenses
      .filter((e) => e.category?.name?.toLowerCase().includes('fuel') || e.title?.toLowerCase().includes('diesel'))
      .reduce((s, e) => s + Number(e.amount), 0);

    const fuelTargetPct = totalSpent > 0 ? Math.round((fuelSpent / totalSpent) * 100) : 0;
    const runwayMonths = Math.round((totalCash / (totalSpent || 300000)) * 10) / 10;

    return `🎯 Business Goals & KPI Monitor:\n\n1. Reduce Fuel Spending (Target: <20% of expenses)\n   • Current: ${fuelTargetPct}% of expenses (₦${fuelSpent.toLocaleString()})\n   • Status: ${fuelTargetPct <= 20 ? '✅ On Track' : '⚠️ Needs Attention'}\n\n2. Monthly Revenue Target (Target: ₦10,000,000)\n   • Current: ₦${totalReceived.toLocaleString()}\n   • Status: ${totalReceived >= 10000000 ? '✅ Achieved' : '🏃 Progressing'}\n\n3. Maintain 3 Months Cash Reserve\n   • Current Runway: ~${runwayMonths} months\n   • Status: ${runwayMonths >= 3 ? '✅ Safe' : '⚠️ Reserve Low'}`;
  }
}
