import { LedgerService } from './ledger.service.js';
import { sendSuccess } from '../../core/utils/response.js';

const ledgerService = new LedgerService();

export class LedgerController {
  async getAccounts(req, res, next) {
    try {
      const accounts = await ledgerService.getAccounts(req.organizationId);
      return sendSuccess(res, accounts, 'Chart of accounts retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getJournalEntries(req, res, next) {
    try {
      const entries = await ledgerService.getJournalEntries(req.organizationId);
      return sendSuccess(res, entries, 'Journal entries retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
