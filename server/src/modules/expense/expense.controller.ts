import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../../core/middleware/auth.middleware.js';
import { ExpenseService } from './expense.service.js';
import { createExpenseSchema } from './expense.validator.js';

const expenseService = new ExpenseService();

export class ExpenseController {
  public async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const validated = createExpenseSchema.parse(req.body);
      const expense = await expenseService.createExpense(req.organizationId!, req.user!.id, validated);
      res.status(201).json(expense);
    } catch (error) {
      next(error);
    }
  }

  public async list(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const categoryId = req.query.categoryId as string;
      const search = req.query.search as string;
      const expenses = await expenseService.getExpenses(req.organizationId!, { categoryId, search });
      res.status(200).json(expenses);
    } catch (error) {
      next(error);
    }
  }

  public async listCategories(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const categories = await expenseService.getCategories(req.organizationId!);
      res.status(200).json(categories);
    } catch (error) {
      next(error);
    }
  }
}
