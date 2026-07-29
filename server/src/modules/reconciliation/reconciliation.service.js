import { db } from '../../core/database/prisma.js';

export class ReconciliationService {
  async importStatement(organizationId, userId, input) {
    const statementItems = input.transactions.map((tx) => ({
      id: `st_item_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      date: new Date(tx.date),
      description: tx.description,
      amount: tx.amount,
      type: tx.type,
      reference: tx.reference || '',
      status: 'UNMATCHED',
    }));

    const statement = await db.bankStatement.create({
      data: {
        organizationId,
        accountId: input.accountId,
        statementDate: input.statementDate,
        items: statementItems,
        createdBy: userId,
      },
    });

    // Run Auto-Matching logic against existing expenses and incomes
    await this.autoMatchItems(organizationId, statementItems);

    return statement;
  }

  async autoMatchItems(organizationId, items) {
    const expenses = await db.expense.findMany({ where: { organizationId } });
    const incomes = await db.income.findMany({ where: { organizationId } });

    items.forEach((item) => {
      if (item.type === 'DEBIT') {
        const match = expenses.find(
          (e) => Math.abs(Number(e.amount) - Math.abs(item.amount)) < 0.01 && e.status !== 'RECONCILED'
        );
        if (match) {
          item.status = 'MATCHED';
          item.matchedId = match.id;
          item.matchedType = 'EXPENSE';
        }
      } else {
        const match = incomes.find(
          (i) => Math.abs(Number(i.amount) - Math.abs(item.amount)) < 0.01 && i.status !== 'RECONCILED'
        );
        if (match) {
          item.status = 'MATCHED';
          item.matchedId = match.id;
          item.matchedType = 'INCOME';
        }
      }
    });
  }

  async getReconciliationOverview(organizationId) {
    const statements = await db.bankStatement.findMany({ where: { organizationId } });
    let totalItems = 0;
    let matchedItems = 0;
    let unmatchedItems = 0;

    statements.forEach((st) => {
      st.items?.forEach((item) => {
        totalItems++;
        if (item.status === 'MATCHED') matchedItems++;
        else unmatchedItems++;
      });
    });

    const percentReconciled = totalItems > 0 ? Math.round((matchedItems / totalItems) * 100) : 100;

    return {
      totalStatements: statements.length,
      totalItems,
      matchedItems,
      unmatchedItems,
      percentReconciled,
      lastReconciledDate: statements[0]?.createdAt || new Date(),
      statements,
    };
  }

  async matchTransaction(organizationId, input) {
    const statements = await db.bankStatement.findMany({ where: { organizationId } });
    let foundItem = null;

    statements.forEach((st) => {
      const item = st.items?.find((i) => i.id === input.statementItemId);
      if (item) {
        item.status = 'MATCHED';
        item.matchedId = input.transactionId;
        item.matchedType = input.transactionType;
        foundItem = item;
      }
    });

    if (!foundItem) {
      throw new Error('Statement item not found');
    }

    return { message: 'Transaction matched successfully', item: foundItem };
  }
}
