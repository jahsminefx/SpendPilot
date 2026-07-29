import { Router } from 'express';
import { VendorController } from './vendors.controller.js';

const router = Router();
const controller = new VendorController();

router.post('/', (req, res, next) => controller.create(req, res, next));
router.get('/', (req, res, next) => controller.list(req, res, next));

export const vendorRouter = router;
