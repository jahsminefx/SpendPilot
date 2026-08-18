import app from './app.js';
import { env } from './config/env.js';

process.on('unhandledRejection', (reason) => {
  console.error('[Unhandled Promise Rejection caught]:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('[Uncaught Exception caught]:', err);
});

app.listen(env.PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 SpendPilot FinOps API running on http://localhost:${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
  console.log(`API Prefix:  /api/v1`);
  console.log(`=======================================================`);
});
