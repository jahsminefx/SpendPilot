import { Router } from 'express';
import { AccountController } from './accounts.controller.js';

const router = Router();
const controller = new AccountController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));
router.post('/transfer', (req, res, next) => controller.transfer(req, res, next));

export const accountRouter = router;
