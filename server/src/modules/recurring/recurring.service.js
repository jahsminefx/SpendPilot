import { db } from '../../core/database/prisma.js';

export class RecurringService {
  async create(organizationId, userId, input) {
    const recurring = await db.recurringTransaction.create({
      data: {
        organizationId,
        title: input.title,
        type: input.type,
        amount: input.amount,
        frequency: input.frequency,
        startDate: input.startDate,
        nextRunDate: input.nextRunDate,
        endDate: input.endDate,
        autoPost: input.autoPost,
        createdBy: userId,
      },
    });

    return recurring;
  }

  async list(organizationId) {
    return await db.recurringTransaction.findMany({ where: { organizationId } });
  }

  async updateStatus(organizationId, id, status) {
    return await db.recurringTransaction.update({
      where: { id },
      data: { status },
    });
  }
}
