import { ReconciliationService } from './reconciliation.service.js';
import { importStatementSchema, matchTransactionSchema } from './reconciliation.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const reconService = new ReconciliationService();

export class ReconciliationController {
  async importStatement(req, res, next) {
    try {
      const validated = importStatementSchema.parse(req.body);
      const result = await reconService.importStatement(req.organizationId, req.user.id, validated);
      return sendSuccess(res, result, 'Bank statement imported & auto-matched successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async getOverview(req, res, next) {
    try {
      const overview = await reconService.getReconciliationOverview(req.organizationId);
      return sendSuccess(res, overview, 'Reconciliation overview retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async match(req, res, next) {
    try {
      const validated = matchTransactionSchema.parse(req.body);
      const result = await reconService.matchTransaction(req.organizationId, validated);
      return sendSuccess(res, result, 'Transaction matched successfully');
    } catch (error) {
      next(error);
    }
  }
}
