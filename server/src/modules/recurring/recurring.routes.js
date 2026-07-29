import { Router } from 'express';
import { RecurringController } from './recurring.controller.js';

const router = Router();
const controller = new RecurringController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));
router.patch('/:id/status', (req, res, next) => controller.updateStatus(req, res, next));

export const recurringRouter = router;
