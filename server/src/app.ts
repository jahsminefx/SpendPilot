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
app.use('/api/v1/ledger', authenticateJwt, requireTenant, ledgerRouter);
app.use('/api/v1/budgets', authenticateJwt, requireTenant, budgetRouter);

// 5. Global Error Handler
app.use(errorHandler);

export default app;
