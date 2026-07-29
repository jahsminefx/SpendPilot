import { z } from 'zod';

export const createAccountSchema = z.object({
  code: z.string().min(2, 'Account code required (e.g. 1010)'),
  name: z.string().min(2, 'Account name required (e.g. GTBank Main)'),
  type: z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']).default('ASSET'),
  initialBalance: z.number().min(0).default(0),
});

export const createTransferSchema = z.object({
  fromAccountId: z.string().min(1, 'Source account required'),
  toAccountId: z.string().min(1, 'Target account required'),
  amount: z.number().positive('Transfer amount must be greater than 0'),
  description: z.string().min(2, 'Description required'),
});
