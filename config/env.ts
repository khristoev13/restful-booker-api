import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

/** Defaults are the public demo values, so the suite runs without a `.env` file. */
export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://restful-booker.herokuapp.com',
  username: process.env.API_USERNAME ?? 'admin',
  password: process.env.API_PASSWORD ?? 'password123',
} as const;
