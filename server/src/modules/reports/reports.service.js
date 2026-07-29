import { db } from '../../core/database/prisma.js';

export class ReportService {
  async getProfitAndLoss(organizationId) {
    const expenses = await db.expense.findMany({
      where: { organizationId },
      include: { category: true },
    });

    const accounts = await db.account.findMany({
      where: { organizationId },
    });

    const totalRevenue = accounts
      .filter((a) => a.type === 'REVENUE')
      .reduce((sum, a) => sum + Number(a.balance), 0);

    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

    // Group expenses by category
    const categoryBreakdown = {};
    expenses.forEach((e) => {
      const catName = e.category?.name || 'Uncategorized';
      categoryBreakdown[catName] = (categoryBreakdown[catName] || 0) + Number(e.amount);
    });

    return {
      period: 'Year to Date',
      totalRevenue,
      totalExpenses,
      netIncome: totalRevenue - totalExpenses,
      isProfitable: totalRevenue >= totalExpenses,
      categoryBreakdown: Object.entries(categoryBreakdown).map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0,
      })),
    };
  }

  async getTrialBalance(organizationId) {
    const accounts = await db.account.findMany({
      where: { organizationId },
    });

    const journalEntries = await db.journalEntry.findMany({
      where: { organizationId },
    });

    let totalDebits = 0;
    let totalCredits = 0;

    journalEntries.forEach((je) => {
      je.lines?.forEach((line) => {
        const amt = Number(line.amount);
        if (line.type === 'DEBIT') totalDebits += amt;
        if (line.type === 'CREDIT') totalCredits += amt;
      });
    });

    return {
      accounts: accounts.map((a) => ({
        code: a.code,
        name: a.name,
        type: a.type,
        debit: a.type === 'ASSET' || a.type === 'EXPENSE' ? Number(a.balance) : 0,
        credit: a.type === 'LIABILITY' || a.type === 'EQUITY' || a.type === 'REVENUE' ? Number(a.balance) : 0,
      })),
      totalDebits,
      totalCredits,
      isBalanced: totalDebits === totalCredits,
    };
  }
}
