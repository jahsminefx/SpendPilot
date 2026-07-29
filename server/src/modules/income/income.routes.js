import { Router } from 'express';
import { IncomeController } from './income.controller.js';

const router = Router();
const controller = new IncomeController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));
router.get('/:id', (req, res, next) => controller.getById(req, res, next));

export const incomeRouter = router;
