import { db } from '../../core/database/prisma.js';

export class VendorService {
  async createVendor(organizationId, userId, input) {
    const vendor = await db.vendor.create({
      data: {
        organizationId,
        name: input.name,
        email: input.email || '',
        phone: input.phone || '',
        address: input.address || '',
        category: input.category || 'General Supplier',
        taxId: input.taxId || '',
        notes: input.notes || '',
        createdBy: userId,
      },
    });

    return vendor;
  }

  async getVendors(organizationId) {
    const vendors = await db.vendor.findMany({ where: { organizationId } });
    const expenses = await db.expense.findMany({ where: { organizationId } });

    return vendors.map((v) => {
      const vExpenses = expenses.filter((e) => e.vendor?.toLowerCase() === v.name?.toLowerCase());
      const totalSpend = vExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

      return {
        ...v,
        totalSpend,
        transactionCount: vExpenses.length,
        lastTransactionDate: vExpenses[0]?.expenseDate || v.createdAt,
      };
    });
  }
}
