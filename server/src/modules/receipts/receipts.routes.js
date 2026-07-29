import { Router } from 'express';
import { ReceiptController } from './receipts.controller.js';

const router = Router();
const controller = new ReceiptController();

router.post('/', (req, res, next) => controller.upload(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));

export const receiptRouter = router;
