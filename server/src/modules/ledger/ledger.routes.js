import { Router } from 'express';
import { LedgerController } from './ledger.controller.js';

const router = Router();
const controller = new LedgerController();

router.get('/accounts', (req, res, next) => controller.getAccounts(req, res, next));
router.get('/journal-entries', (req, res, next) => controller.getJournalEntries(req, res, next));

export const ledgerRouter = router;
