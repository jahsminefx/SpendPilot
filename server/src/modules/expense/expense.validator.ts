import { z } from 'zod';

export const createExpenseSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  description: z.string().optional(),
  amount: z.number().positive('Amount must be greater than 0'),
  vendor: z.string().min(1, 'Vendor is required'),
  categoryId: z.string().uuid('Invalid Category ID'),
  accountId: z.string().uuid('Invalid Payment Account ID').optional(),
  paymentMethod: z.string().default('Bank Transfer'),
  expenseDate: z.string().transform((str) => new Date(str)),
});

export const updateExpenseSchema = createExpenseSchema.partial();

export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
