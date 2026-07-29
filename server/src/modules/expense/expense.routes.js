import { Router } from 'express';
import { ExpenseController } from './expense.controller.js';

const router = Router();
const controller = new ExpenseController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));
router.get('/categories', (req, res, next) => controller.listCategories(req, res, next));

export const expenseRouter = router;
