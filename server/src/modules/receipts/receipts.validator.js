import { z } from 'zod';

export const uploadReceiptSchema = z.object({
  filename: z.string().min(1, 'Filename required'),
  fileData: z.string().min(1, 'File data string required'),
  expenseId: z.string().optional(),
  mimeType: z.string().default('image/jpeg'),
});
