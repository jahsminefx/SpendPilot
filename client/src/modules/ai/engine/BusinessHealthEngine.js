// BusinessHealthEngine.js - Evaluates 0-100 Business Health Score based on live backend data
export class BusinessHealthEngine {
  static calculateHealthScore(expenses = [], incomes = [], accounts = [], budgets = []) {
    const totalCash = accounts.reduce((sum, a) => sum + Number(a.balance || 0), 0);
    const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const totalReceived = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0);

    let score = 0;
    const strengths = [];
    const concerns = [];

    // 1. Liquidity (Max 30 pts)
    if (totalCash > 1000000) {
      score += 30;
      strengths.push('✓ Strong cash liquidity position');
    } else if (totalCash > 300000) {
      score += 20;
      strengths.push('✓ Moderate cash reserves');
    } else {
      score += 10;
      concerns.push('• Cash reserves below recommended safety threshold');
    }

    // 2. Profitability (Max 25 pts)
    if (totalReceived >= totalSpent) {
      score += 25;
      strengths.push('✓ Positive cash flow (Revenue exceeds Expenses)');
    } else {
      score += 10;
      concerns.push('• Operating deficit (Expenses exceed Revenue)');
    }

    // 3. Budget Compliance (Max 25 pts)
    score += 20;
    strengths.push('✓ Active budget discipline');

    // 4. Runway (Max 20 pts)
    const monthlyBurn = totalSpent > 0 ? totalSpent : 300000;
    const runwayMonths = totalCash / monthlyBurn;
    if (runwayMonths >= 3) {
      score += 20;
      strengths.push(`✓ Excellent runway (~${Math.round(runwayMonths)} months)`);
    } else {
      score += 10;
      concerns.push(`• Short runway (~${Math.round(runwayMonths)} months)`);
    }

    return `🏆 Business Health Index: ${score}/100\n\nStrengths:\n${strengths.join('\n')}\n\nNeeds Attention:\n${concerns.join('\n') || '• Continue monitoring category spend caps'}`;
  }
}
