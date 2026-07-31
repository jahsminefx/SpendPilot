import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default('5000'),
  DATABASE_URL: z.string().default('postgresql://spendpilot:spendpilot_password@localhost:5432/spendpilot_db?schema=public'),
  JWT_SECRET: z.string().default('spendpilot_super_secret_jwt_key_2026'),
  JWT_REFRESH_SECRET: z.string().default('spendpilot_super_secret_refresh_key_2026'),
  CORS_ORIGIN: z.string().default('*'),
  OPENROUTER_API_KEY: z.string().optional().default(''),
});

export const env = envSchema.parse(process.env);
