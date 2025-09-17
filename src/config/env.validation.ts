import { z } from 'zod';

// Centralized environment validation
// Add more envs as your project grows
export const envSchema = z.object({
  NODE_ENV: z.string().optional(),
  PORT: z.string().optional(),
  VALID_API_KEYS: z.string().optional(), // comma-separated
});

