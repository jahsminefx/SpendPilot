// FinancialPlanner.js - AI Scenario Planner & Affordability Simulator
export class FinancialPlanner {
  static isPlanningQuery(text) {
    if (!text) return false;
    const lower = text.toLowerCase();
    return (
      lower.includes('can i afford') ||
      lower.includes('can i hire') ||
      lower.includes('if sales stay') ||
      lower.includes('run out of cash') ||
      lower.includes('can i spend') ||
      lower.includes('should i buy')
    );
  }

  static simulateScenario(prompt, accounts = [], expenses = []) {
    const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
    const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const monthlyBurn = totalSpent > 0 ? totalSpent : 350000;

    const lower = prompt.toLowerCase();
    let proposedAmount = 500000;

    if (lower.includes('generator')) proposedAmount = 600000;
    if (lower.includes('hire') || lower.includes('employees')) proposedAmount = 450000;
    if (lower.includes('marketing')) proposedAmount = 500000;

    const cashAfter = totalCash - proposedAmount;
    const runwayAfter = Math.round((cashAfter / monthlyBurn) * 10) / 10;
    const canAfford = cashAfter > (monthlyBurn * 2); // Ensure at least 2 months reserve

    return `💡 AI Financial Planner Simulation:\n\n• Available Cash Today: ₦${totalCash.toLocaleString()}\n• Proposed Outflow: ₦${proposedAmount.toLocaleString()}\n• Estimated Post-Purchase Cash: ₦${cashAfter.toLocaleString()}\n• Projected Post-Purchase Runway: ~${runwayAfter} months.\n\n${
      canAfford
        ? `✅ Recommendation: YES, your business can afford this purchase while maintaining healthy cash reserves (~${runwayAfter} months runway).`
        : `⚠️ Recommendation: CAUTION. This expenditure will reduce your cash runway below 2 months. Consider staggering payments or securing additional revenue first.`
    }`;
  }
}
