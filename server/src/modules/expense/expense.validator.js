import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  description: z.string().optional(),
  amount: z.number().positive('Amount must be greater than 0'),
  vendor: z.string().optional().default('General Supplier'),
  categoryId: z.string().optional().default('cat_6'),
  accountId: z.string().optional(),
  paymentMethod: z.string().default('Bank Transfer'),
  expenseDate: z.string().transform((str) => new Date(str)),
});

export const updateExpenseSchema = createExpenseSchema.partial();
