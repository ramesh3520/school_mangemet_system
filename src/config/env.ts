import { z } from 'zod';

const envSchema = z.object({
  VITE_BACKEND_BASE_URL: z.string().url(),
  VITE_NODE_ENV: z.string(),
});

// Safely parse the environment variables with the correct VITE_ prefix
const parsedEnv = envSchema.safeParse({
  VITE_BACKEND_BASE_URL: import.meta.env.VITE_BACKEND_BASE_URL,
  VITE_NODE_ENV: import.meta.env.MODE,
});

if (!parsedEnv.success) {
  throw new Error('Invalid environment variables found :(');
}

export const env = parsedEnv.data;
