import { Router } from 'express';
import { ReconciliationController } from './reconciliation.controller.js';

const router = Router();
const controller = new ReconciliationController();

router.post('/import', (req, res, next) => controller.importStatement(req, res, next));
router.get('/overview', (req, res, next) => controller.getOverview(req, res, next));
router.post('/match', (req, res, next) => controller.match(req, res, next));

export const reconciliationRouter = router;
