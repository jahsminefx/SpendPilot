import { Router } from 'express';
import { BudgetController } from './budgets.controller.js';

const router = Router();
const controller = new BudgetController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));

export const budgetRouter = router;
