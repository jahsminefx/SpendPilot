import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../core/middleware/auth.middleware.js';
import { ExpenseService } from './expense.service.js';
import { createExpenseSchema } from './expense.validator.js';
import { sendSuccess } from '../../core/utils/response.js';

const expenseService = new ExpenseService();

export class ExpenseController {
  public async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = createExpenseSchema.parse(req.body);
      const expense = await expenseService.createExpense(req.organizationId!, req.user!.id, validated);
      return sendSuccess(res, expense, 'Expense created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  public async list(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const categoryId = req.query.categoryId as string;
      const search = req.query.search as string;
      const expenses = await expenseService.getExpenses(req.organizationId!, { categoryId, search });
      return sendSuccess(res, expenses, 'Expenses retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  public async listCategories(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const categories = await expenseService.getCategories(req.organizationId!);
      return sendSuccess(res, categories, 'Categories retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}
