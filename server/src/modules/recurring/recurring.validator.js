import { z } from 'zod';

export const createRecurringSchema = z.object({
  title: z.string().min(2, 'Title required'),
  type: z.enum(['EXPENSE', 'INCOME']),
  amount: z.number().positive('Amount must be positive'),
  frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']).default('MONTHLY'),
  startDate: z.string().transform((s) => new Date(s)),
  nextRunDate: z.string().transform((s) => new Date(s)),
  endDate: z.string().optional().transform((s) => (s ? new Date(s) : null)),
  autoPost: z.boolean().default(true),
});
