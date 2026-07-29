import { IncomeService } from './income.service.js';
import { createIncomeSchema } from './income.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const incomeService = new IncomeService();

export class IncomeController {
  async create(req, res, next) {
    try {
      const validated = createIncomeSchema.parse(req.body);
      const income = await incomeService.createIncome(req.organizationId, req.user.id, validated);
      return sendSuccess(res, income, 'Income recorded & posted to ledger successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const incomes = await incomeService.getIncomes(req.organizationId, req.query);
      return sendSuccess(res, incomes, 'Income records retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const income = await incomeService.getIncomeById(req.organizationId, req.params.id);
      return sendSuccess(res, income, 'Income details retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
