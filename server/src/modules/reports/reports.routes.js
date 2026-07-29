import { Router } from 'express';
import { ReportController } from './reports.controller.js';

const router = Router();
const controller = new ReportController();

router.get('/pnl', (req, res, next) => controller.getProfitAndLoss(req, res, next));
router.get('/trial-balance', (req, res, next) => controller.getTrialBalance(req, res, next));

export const reportRouter = router;
