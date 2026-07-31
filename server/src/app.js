import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler } from './core/middleware/error.middleware.js';
import { authenticateJwt, requireTenant } from './core/middleware/auth.middleware.js';
import { identityRouter } from './modules/identity/identity.routes.js';
import { expenseRouter } from './modules/expense/expense.routes.js';
import { ledgerRouter } from './modules/ledger/ledger.routes.js';
import { budgetRouter } from './modules/budgets/budgets.routes.js';
import { accountRouter } from './modules/accounts/accounts.routes.js';
import { reportRouter } from './modules/reports/reports.routes.js';
import { settingsRouter } from './modules/settings/settings.routes.js';
import { incomeRouter } from './modules/income/income.routes.js';
import { reconciliationRouter } from './modules/reconciliation/reconciliation.routes.js';
import { recurringRouter } from './modules/recurring/recurring.routes.js';
import { vendorRouter } from './modules/vendors/vendors.routes.js';
import { receiptRouter } from './modules/receipts/receipts.routes.js';
import { periodLockRouter } from './modules/periodlock/periodlock.routes.js';
import { aiRouter } from './modules/ai/ai.routes.js';
import { setupExpenseEventHandlers } from './modules/expense/expense.events.js';

const app = express();

// 1. Security & Middleware
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());

// 2. Register Event Bus Listeners
setupExpenseEventHandlers();

// 3. Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'SpendPilot API', version: 'v1' });
});

// 4. API v1 Routing
app.use('/api/v1/auth', identityRouter);
app.use('/api/v1/expenses', authenticateJwt, requireTenant, expenseRouter);
app.use('/api/v1/income', authenticateJwt, requireTenant, incomeRouter);
app.use('/api/v1/reconciliation', authenticateJwt, requireTenant, reconciliationRouter);
app.use('/api/v1/recurring', authenticateJwt, requireTenant, recurringRouter);
app.use('/api/v1/vendors', authenticateJwt, requireTenant, vendorRouter);
app.use('/api/v1/receipts', authenticateJwt, requireTenant, receiptRouter);
app.use('/api/v1/period-lock', authenticateJwt, requireTenant, periodLockRouter);
app.use('/api/v1/ai', authenticateJwt, requireTenant, aiRouter);
app.use('/api/v1/ledger', authenticateJwt, requireTenant, ledgerRouter);
app.use('/api/v1/budgets', authenticateJwt, requireTenant, budgetRouter);
app.use('/api/v1/accounts', authenticateJwt, requireTenant, accountRouter);
app.use('/api/v1/reports', authenticateJwt, requireTenant, reportRouter);
app.use('/api/v1/settings', authenticateJwt, requireTenant, settingsRouter);

// 5. Global Error Handler
app.use(errorHandler);

export default app;
