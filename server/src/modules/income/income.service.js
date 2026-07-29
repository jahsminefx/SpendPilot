import { db } from '../../core/database/prisma.js';
import { LedgerService } from '../ledger/ledger.service.js';

const ledgerService = new LedgerService();

export class IncomeService {
  async createIncome(organizationId, userId, input) {
    const income = await db.income.create({
      data: {
        organizationId,
        source: input.source,
        customer: input.customer || 'General Customer',
        amount: input.amount,
        accountId: input.accountId,
        paymentMethod: input.paymentMethod,
        categoryId: input.categoryId,
        referenceNumber: input.referenceNumber || `INC-${Date.now().toString().slice(-6)}`,
        incomeDate: input.incomeDate,
        notes: input.notes,
        status: input.status,
        createdBy: userId,
        updatedBy: userId,
      },
    });

    // Automatically create balanced Double-Entry Journal Entry
    try {
      let bankAcc = input.accountId
        ? await db.account.findUnique({ where: { id: input.accountId } })
        : await db.account.findFirst({ where: { organizationId, type: 'ASSET' } });

      let revAcc = await db.account.findFirst({ where: { organizationId, type: 'REVENUE' } });

      if (bankAcc && revAcc) {
        await ledgerService.createJournalEntry({
          organizationId,
          description: `Revenue Inflow: ${input.source} (${input.customer})`,
          sourceType: 'INCOME',
          sourceId: income.id,
          createdBy: userId,
          lines: [
            { accountId: bankAcc.id, type: 'DEBIT', amount: Number(input.amount) },
            { accountId: revAcc.id, type: 'CREDIT', amount: Number(input.amount) },
          ],
        });
      }
    } catch (err) {
      console.error('[Income Service] Failed to auto-post journal entry:', err);
    }

    return income;
  }

  async getIncomes(organizationId, filters = {}) {
    const incomes = await db.income.findMany({
      where: { organizationId },
    });

    return incomes.sort((a, b) => new Date(b.incomeDate) - new Date(a.incomeDate));
  }

  async getIncomeById(organizationId, incomeId) {
    const income = await db.income.findUnique({ where: { id: incomeId } });
    if (!income || income.organizationId !== organizationId) {
      throw { statusCode: 404, message: 'Income record not found' };
    }
    return income;
  }
}
