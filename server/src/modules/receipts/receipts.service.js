import { db } from '../../core/database/prisma.js';

export class ReceiptService {
  async upload(organizationId, userId, input) {
    const receipt = await db.receipt.create({
      data: {
        organizationId,
        filename: input.filename,
        fileData: input.fileData,
        mimeType: input.mimeType || 'image/jpeg',
        expenseId: input.expenseId || null,
        uploadedBy: userId,
      },
    });

    return receipt;
  }

  async list(organizationId) {
    return await db.receipt.findMany({ where: { organizationId } });
  }
}
