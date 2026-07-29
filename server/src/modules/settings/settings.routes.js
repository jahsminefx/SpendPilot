import { Router } from 'express';
import { SettingsController } from './settings.controller.js';

const router = Router();
const controller = new SettingsController();

router.get('/', (req, res, next) => controller.getSettings(req, res, next));
router.get('/audit-logs', (req, res, next) => controller.getAuditLogs(req, res, next));

export const settingsRouter = router;
