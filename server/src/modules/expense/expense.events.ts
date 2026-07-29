import { EventBus } from '../../core/events/EventBus.js';
import { LedgerService } from '../ledger/ledger.service.js';
import { db } from '../../core/database/prisma.js';

const ledgerService = new LedgerService();

export function setupExpenseEventHandlers() {
  EventBus.onEvent<{ expense: any; userId: string }>('ExpenseCreated', async ({ expense, userId }) => {
    try {
      console.log(`[Event Handler: ExpenseCreated] Processing expense ${expense.id} (${expense.title})`);

      // Find or default the Expense Account (e.g. 5000 General Expense)
      let expenseAccount = await db.account.findFirst({
        where: { organizationId: expense.organizationId, type: 'EXPENSE' },
      });

      // Find or default the Payment Account (e.g. GTBank / Cash)
      let paymentAccount = expense.accountId
        ? await db.account.findUnique({ where: { id: expense.accountId } })
        : await db.account.findFirst({ where: { organizationId: expense.organizationId, type: 'ASSET' } });

      if (!expenseAccount || !paymentAccount) {
        console.warn(`[Event Handler: ExpenseCreated] Skipping journal entry creation—missing account for organization ${expense.organizationId}`);
        return;
      }

      // Post Balanced Double-Entry Journal Entry
      await ledgerService.createJournalEntry({
        organizationId: expense.organizationId,
        description: `Expense Posting: ${expense.title} (${expense.vendor})`,
        sourceType: 'EXPENSE',
        sourceId: expense.id,
        createdBy: userId,
        lines: [
          { accountId: expenseAccount.id, type: 'DEBIT', amount: Number(expense.amount) },
          { accountId: paymentAccount.id, type: 'CREDIT', amount: Number(expense.amount) },
        ],
      });

      // Create Audit Log
      await db.auditLog.create({
        data: {
          organizationId: expense.organizationId,
          actorId: userId,
          action: 'EXPENSE_CREATED',
          entity: 'Expense',
          entityId: expense.id,
          newValue: expense,
        },
      });

    } catch (err) {
      console.error('[Event Handler: ExpenseCreated] Error posting to Ledger:', err);
    }
  });
}
