import { Router } from 'express';
import { AiController } from './ai.controller.js';

const router = Router();
const controller = new AiController();

router.post('/chat', (req, res, next) => controller.processChat(req, res, next));
router.post('/upload-receipt', (req, res, next) => controller.uploadReceipt(req, res, next));
router.get('/settings', (req, res, next) => controller.getSettings(req, res, next));
router.patch('/settings', (req, res, next) => controller.updateSettings(req, res, next));

export const aiRouter = router;
