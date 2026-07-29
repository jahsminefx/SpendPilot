import { db } from '../../core/database/prisma.js';
import { EventBus } from '../../core/events/EventBus.js';
import { CreateExpenseInput } from './expense.validator.js';

export class ExpenseService {
  public async createExpense(organizationId: string, userId: string, input: CreateExpenseInput) {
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

  public async getExpenses(organizationId: string, filters: { categoryId?: string; search?: string }) {
    const where: any = { organizationId };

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

  public async getCategories(organizationId: string) {
    return await db.category.findMany({
      where: { organizationId },
      orderBy: { name: 'asc' },
    });
  }
}
