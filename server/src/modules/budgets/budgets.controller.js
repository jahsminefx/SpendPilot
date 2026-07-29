import { BudgetService } from './budgets.service.js';
import { createBudgetSchema } from './budgets.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const budgetService = new BudgetService();

export class BudgetController {
  async create(req, res, next) {
    try {
      const validated = createBudgetSchema.parse(req.body);
      const budget = await budgetService.createBudget(req.organizationId, req.user.id, validated);
      return sendSuccess(res, budget, 'Budget created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const budgets = await budgetService.getBudgets(req.organizationId);
      return sendSuccess(res, budgets, 'Budgets fetched successfully');
    } catch (error) {
      next(error);
    }
  }
}
