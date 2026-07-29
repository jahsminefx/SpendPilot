import { Router } from 'express';
import { IdentityController } from './identity.controller.js';

const router = Router();
const controller = new IdentityController();

router.post('/register', (req, res, next) => controller.register(req, res, next));
router.post('/login', (req, res, next) => controller.login(req, res, next));

export const identityRouter = router;
