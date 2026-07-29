import { PeriodLockService } from './periodlock.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const service = new PeriodLockService();

export class PeriodLockController {
  async lock(req, res, next) {
    try {
      const { lockDate, reason } = req.body;
      const result = await service.lockPeriod(req.organizationId, req.user.id, lockDate, reason);
      return sendSuccess(res, result, 'Accounting period locked successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getStatus(req, res, next) {
    try {
      const status = await service.getLockStatus(req.organizationId);
      return sendSuccess(res, status, 'Period lock status retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
