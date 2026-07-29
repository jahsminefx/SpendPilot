import { ReportService } from './reports.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const reportService = new ReportService();

export class ReportController {
  async getProfitAndLoss(req, res, next) {
    try {
      const pnl = await reportService.getProfitAndLoss(req.organizationId);
      return sendSuccess(res, pnl, 'Profit & Loss statement generated successfully');
    } catch (error) {
      next(error);
    }
  }

  async getTrialBalance(req, res, next) {
    try {
      const tb = await reportService.getTrialBalance(req.organizationId);
      return sendSuccess(res, tb, 'Trial balance statement generated successfully');
    } catch (error) {
      next(error);
    }
  }
}
