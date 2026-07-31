import { Router } from 'express';
import { AiController } from './ai.controller.js';

const router = Router();
const controller = new AiController();

router.post('/parse-transaction', (req, res, next) => controller.parseNaturalTransaction(req, res, next));
router.post('/parse-receipt', (req, res, next) => controller.parseReceipt(req, res, next));
router.post('/insights', (req, res, next) => controller.getInsights(req, res, next));

export const aiRouter = router;
