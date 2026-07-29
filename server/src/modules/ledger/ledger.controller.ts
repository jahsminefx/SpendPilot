import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../core/middleware/auth.middleware.js';
import { LedgerService } from './ledger.service.js';

const ledgerService = new LedgerService();

export class LedgerController {
  public async getAccounts(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const accounts = await ledgerService.getAccounts(req.organizationId!);
      res.status(200).json(accounts);
    } catch (error) {
      next(error);
    }
  }

  public async getJournalEntries(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const entries = await ledgerService.getJournalEntries(req.organizationId!);
      res.status(200).json(entries);
    } catch (error) {
      next(error);
    }
  }
}
