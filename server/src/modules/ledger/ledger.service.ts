import { db, prisma } from '../../core/database/prisma.js';
import { EventBus } from '../../core/events/EventBus.js';

export interface CreateJournalEntryInput {
  organizationId: string;
  description: string;
  sourceType: string;
  sourceId?: string;
  createdBy: string;
  lines: {
    accountId: string;
    type: 'DEBIT' | 'CREDIT';
    amount: number;
  }[];
}

export class LedgerService {
  public async createJournalEntry(input: CreateJournalEntryInput) {
    // 1. Double-entry invariant check: Sum(Debits) === Sum(Credits)
    let totalDebits = 0;
    let totalCredits = 0;

    for (const line of input.lines) {
      if (line.type === 'DEBIT') {
        totalDebits += Number(line.amount);
      } else {
        totalCredits += Number(line.amount);
      }
    }

    if (Math.abs(totalDebits - totalCredits) > 0.001) {
      throw {
        statusCode: 400,
        message: `Unbalanced Journal Entry! Total Debits (₦${totalDebits}) must equal Total Credits (₦${totalCredits}).`,
      };
    }

    const count = await db.journalEntry.count({ where: { organizationId: input.organizationId } });
    const entryNumber = `JE-${new Date().getFullYear()}-${(count + 1).toString().padStart(5, '0')}`;

    const journalEntry = await prisma.$transaction(async (tx: any) => {
      const entry = await tx.journalEntry.create({
        data: {
          organizationId: input.organizationId,
          entryNumber,
          description: input.description,
          sourceType: input.sourceType,
          sourceId: input.sourceId,
          createdBy: input.createdBy,
          updatedBy: input.createdBy,
          lines: {
            create: input.lines.map((l) => ({
              accountId: l.accountId,
              type: l.type,
              amount: l.amount,
            })),
          },
        },
        include: { lines: { include: { account: true } } },
      });

      // Update account balances
      for (const line of input.lines) {
        const account = await tx.account.findUnique({ where: { id: line.accountId } });
        if (!account) continue;

        let balanceChange = 0;
        if (['ASSET', 'EXPENSE'].includes(account.type)) {
          balanceChange = line.type === 'DEBIT' ? line.amount : -line.amount;
        } else {
          balanceChange = line.type === 'CREDIT' ? line.amount : -line.amount;
        }

        await tx.account.update({
          where: { id: line.accountId },
          data: { balance: { increment: balanceChange } },
        });
      }

      return entry;
    });

    // Emit event
    EventBus.emitEvent('JournalEntryPosted', journalEntry);

    return journalEntry;
  }

  public async getAccounts(organizationId: string) {
    return await db.account.findMany({
      where: { organizationId },
      orderBy: { code: 'asc' },
    });
  }

  public async getJournalEntries(organizationId: string) {
    return await db.journalEntry.findMany({
      where: { organizationId },
      include: { lines: { include: { account: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
