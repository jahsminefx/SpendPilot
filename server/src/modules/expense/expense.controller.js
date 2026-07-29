import { ExpenseService } from './expense.service.js';
import { createExpenseSchema } from './expense.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const expenseService = new ExpenseService();

export class ExpenseController {
  async create(req, res, next) {
    try {
      const validated = createExpenseSchema.parse(req.body);
      const expense = await expenseService.createExpense(req.organizationId, req.user.id, validated);
      return sendSuccess(res, expense, 'Expense created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  async list(req, res, next) {
    try {
      const categoryId = req.query.categoryId;
      const search = req.query.search;
      const expenses = await expenseService.getExpenses(req.organizationId, { categoryId, search });
      return sendSuccess(res, expenses, 'Expenses retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async listCategories(req, res, next) {
    try {
      const categories = await expenseService.getCategories(req.organizationId);
      return sendSuccess(res, categories, 'Categories retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
