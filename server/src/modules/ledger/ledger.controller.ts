import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../core/middleware/auth.middleware.js';
import { LedgerService } from './ledger.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const ledgerService = new LedgerService();

export class LedgerController {
  public async getAccounts(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const accounts = await ledgerService.getAccounts(req.organizationId!);
      return sendSuccess(res, accounts, 'Chart of accounts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  public async getJournalEntries(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const entries = await ledgerService.getJournalEntries(req.organizationId!);
      return sendSuccess(res, entries, 'Journal entries retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
