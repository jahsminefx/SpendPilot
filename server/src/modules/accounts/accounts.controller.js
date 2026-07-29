import { AccountService } from './accounts.service.js';
import { createAccountSchema, createTransferSchema } from './accounts.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const accountService = new AccountService();

export class AccountController {
  async create(req, res, next) {
    try {
      const validated = createAccountSchema.parse(req.body);
      const account = await accountService.createAccount(req.organizationId, req.user.id, validated);
      return sendSuccess(res, account, 'Cash account created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const accounts = await accountService.getAccounts(req.organizationId);
      return sendSuccess(res, accounts, 'Cash accounts fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async transfer(req, res, next) {
    try {
      const validated = createTransferSchema.parse(req.body);
      const result = await accountService.transferFunds(req.organizationId, req.user.id, validated);
      return sendSuccess(res, result, 'Transfer executed successfully');
    } catch (error) {
      next(error);
    }
  }
}
