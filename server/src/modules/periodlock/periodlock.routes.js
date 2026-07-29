import { Router } from 'express';
import { PeriodLockController } from './periodlock.controller.js';

const router = Router();
const controller = new PeriodLockController();

router.post('/lock', (req, res, next) => controller.lock(req, res, next));
router.get('/status', (req, res, next) => controller.getStatus(req, res, next));

export const periodLockRouter = router;
