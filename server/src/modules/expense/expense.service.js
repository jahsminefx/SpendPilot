import { db } from '../../core/database/prisma.js';
import { EventBus } from '../../core/events/EventBus.js';
import { LedgerService } from '../ledger/ledger.service.js';

const ledgerService = new LedgerService();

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

    // Synchronously create balanced Double-Entry Journal Entry to update account balance immediately
    try {
      let expenseAccount = await db.account.findFirst({
        where: { organizationId, type: 'EXPENSE' },
      });

      let paymentAccount = input.accountId
        ? await db.account.findUnique({ where: { id: input.accountId } })
        : await db.account.findFirst({ where: { organizationId, type: 'ASSET' } });

      if (expenseAccount && paymentAccount) {
        await ledgerService.createJournalEntry({
          organizationId,
          description: `Expense Posting: ${input.title} (${input.vendor || 'Supplier'})`,
          sourceType: 'EXPENSE',
          sourceId: expense.id,
          createdBy: userId,
          lines: [
            { accountId: expenseAccount.id, type: 'DEBIT', amount: Number(input.amount) },
            { accountId: paymentAccount.id, type: 'CREDIT', amount: Number(input.amount) },
          ],
        });
      }
    } catch (err) {
      console.error('[Expense Service] Failed to post journal entry:', err);
    }

    // Emit event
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
