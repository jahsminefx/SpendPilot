import { db } from '../../core/database/prisma.js';

export class BudgetService {
  async createBudget(organizationId, userId, input) {
    const budget = await db.budget.create({
      data: {
        organizationId,
        categoryId: input.categoryId,
        amount: input.amount,
        period: input.period,
        startDate: input.startDate,
        endDate: input.endDate,
        notifyThreshold: input.notifyThreshold,
        createdBy: userId,
        updatedBy: userId,
      },
      include: { category: true },
    });

    return budget;
  }

  async getBudgets(organizationId) {
    const budgets = await db.budget.findMany({
      where: { organizationId },
      include: { category: true },
    });

    const expenses = await db.expense.findMany({
      where: { organizationId },
    });

    // Calculate actual spent per category budget
    return budgets.map((b) => {
      const categorySpent = expenses
        .filter((e) => e.categoryId === b.categoryId)
        .reduce((sum, e) => sum + Number(e.amount), 0);

      const amountNumber = Number(b.amount);
      const percentUsed = amountNumber > 0 ? Math.round((categorySpent / amountNumber) * 100) : 0;

      return {
        ...b,
        spent: categorySpent,
        remaining: Math.max(0, amountNumber - categorySpent),
        percentUsed,
        isExceeded: percentUsed >= 100,
        isWarning: percentUsed >= (b.notifyThreshold || 80),
      };
    });
  }
}
