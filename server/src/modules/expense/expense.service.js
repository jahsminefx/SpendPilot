import { db } from '../../core/database/prisma.js';
import { EventBus } from '../../core/events/EventBus.js';

export class ExpenseService {
  async createExpense(organizationId, userId, input) {
    const expense = await db.expense.create({
      data: {
        organizationId,
        title: input.title,
        description: input.description,
        amount: input.amount,
        vendor: input.vendor,
        categoryId: input.categoryId,
        accountId: input.accountId,
        paymentMethod: input.paymentMethod,
        expenseDate: input.expenseDate,
        createdBy: userId,
        updatedBy: userId,
      },
      include: { category: true, account: true },
    });

    // Emit event asynchronously
    EventBus.emitEvent('ExpenseCreated', { expense, userId });

    return expense;
  }

  async getExpenses(organizationId, filters = {}) {
    const where = { organizationId };

    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { vendor: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return await db.expense.findMany({
      where,
      include: { category: true, account: true },
      orderBy: { expenseDate: 'desc' },
    });
  }

  async getCategories(organizationId) {
    return await db.category.findMany({
      where: { organizationId },
      orderBy: { name: 'asc' },
    });
  }
}
