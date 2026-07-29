import { db } from '../../core/database/prisma.js';

export class PeriodLockService {
  async lockPeriod(organizationId, userId, lockDate, reason) {
    const lock = await db.periodLock.create({
      data: {
        organizationId,
        lockDate: new Date(lockDate),
        reason: reason || 'Monthly books closed by administrator',
        isLocked: true,
        lockedBy: userId,
      },
    });

    // Log to audit log
    await db.auditLog.create({
      data: {
        organizationId,
        actorId: userId,
        action: 'PERIOD_LOCKED',
        entity: 'PeriodLock',
        entityId: lock.id,
        newValue: lock,
      },
    });

    return lock;
  }

  async getLockStatus(organizationId) {
    const lock = await db.periodLock.findFirst({ where: { organizationId, isLocked: true } });
    return lock || { isLocked: false };
  }
}
