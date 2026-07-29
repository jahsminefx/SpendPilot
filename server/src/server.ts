import app from './app.js';
import { env } from './config/env.js';

app.listen(env.PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 SpendPilot FinOps API running on http://localhost:${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
  console.log(`API Prefix:  /api/v1`);
  console.log(`=======================================================`);
});
