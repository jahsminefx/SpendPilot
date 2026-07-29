import { db } from '../../core/database/prisma.js';

export class AccountService {
  async createAccount(organizationId, userId, input) {
    const account = await db.account.create({
      data: {
        organizationId,
        code: input.code,
        name: input.name,
        type: input.type,
        balance: input.initialBalance,
        createdBy: userId,
        updatedBy: userId,
      },
    });

    return account;
  }

  async getAccounts(organizationId) {
    return await db.account.findMany({
      where: { organizationId },
    });
  }

  async transferFunds(organizationId, userId, input) {
    const { fromAccountId, toAccountId, amount, description } = input;

    if (fromAccountId === toAccountId) {
      throw new Error('Source and target accounts must be different');
    }

    return await db.$transaction(async (tx) => {
      // 1. Fetch accounts
      const fromAcc = await tx.account.findUnique({ where: { id: fromAccountId } });
      const toAcc = await tx.account.findUnique({ where: { id: toAccountId } });

      if (!fromAcc || !toAcc) {
        throw new Error('One or both accounts were not found');
      }

      // 2. Adjust balances
      await tx.account.update({
        where: { id: fromAccountId },
        data: { balance: { increment: -amount } },
      });

      await tx.account.update({
        where: { id: toAccountId },
        data: { balance: { increment: amount } },
      });

      // 3. Post Balanced Double-Entry Journal Entry
      const entryCount = await tx.journalEntry.count({ where: { organizationId } });
      const entryNumber = `JE-TRSF-${String(entryCount + 1).padStart(5, '0')}`;

      const journalEntry = await tx.journalEntry.create({
        data: {
          organizationId,
          entryNumber,
          date: new Date(),
          description: `Transfer: ${fromAcc.name} -> ${toAcc.name} (${description})`,
          sourceType: 'ACCOUNT_TRANSFER',
          createdBy: userId,
          updatedBy: userId,
          lines: {
            create: [
              { accountId: toAccountId, type: 'DEBIT', amount },
              { accountId: fromAccountId, type: 'CREDIT', amount },
            ],
          },
        },
      });

      return {
        message: 'Fund transfer executed and posted to double-entry ledger successfully',
        journalEntry,
      };
    });
  }
}
