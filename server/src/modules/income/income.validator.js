import { z } from 'zod';

export const createIncomeSchema = z.object({
  source: z.string().min(2, 'Income source is required (e.g. Retail Sales, Consulting Fee)'),
  customer: z.string().optional().default('General Customer'),
  amount: z.number().positive('Amount must be greater than 0'),
  accountId: z.string().optional(),
  paymentMethod: z.string().default('Bank Transfer'),
  categoryId: z.string().optional(),
  referenceNumber: z.string().optional(),
  incomeDate: z.string().transform((str) => new Date(str)),
  notes: z.string().optional(),
  status: z.enum(['RECEIVED', 'PENDING', 'CANCELLED']).default('RECEIVED'),
});

export const updateIncomeSchema = createIncomeSchema.partial();
