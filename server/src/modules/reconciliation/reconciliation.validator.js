import { z } from 'zod';

export const importStatementSchema = z.object({
  accountId: z.string().min(1, 'Account ID is required'),
  statementDate: z.string().transform((s) => new Date(s)),
  transactions: z.array(
    z.object({
      date: z.string(),
      description: z.string(),
      amount: z.number(),
      type: z.enum(['DEBIT', 'CREDIT']),
      reference: z.string().optional(),
    })
  ),
});

export const matchTransactionSchema = z.object({
  statementItemId: z.string().min(1, 'Statement Item ID required'),
  transactionType: z.enum(['EXPENSE', 'INCOME']),
  transactionId: z.string().min(1, 'Target transaction ID required'),
});
