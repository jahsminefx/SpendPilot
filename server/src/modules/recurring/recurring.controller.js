import { RecurringService } from './recurring.service.js';
import { createRecurringSchema } from './recurring.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const service = new RecurringService();

export class RecurringController {
  async create(req, res, next) {
    try {
      const validated = createRecurringSchema.parse(req.body);
      const result = await service.create(req.organizationId, req.user.id, validated);
      return sendSuccess(res, result, 'Recurring schedule created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const items = await service.list(req.organizationId);
      return sendSuccess(res, items, 'Recurring transactions retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status } = req.body;
      const result = await service.updateStatus(req.organizationId, req.params.id, status);
      return sendSuccess(res, result, 'Recurring schedule status updated');
    } catch (error) {
      next(error);
    }
  }
}
