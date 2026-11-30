import { env } from '../config/env';
import type { Credentials } from '../types/booking';

export const ADMIN: Credentials = { username: env.username, password: env.password };

export const INVALID_USER: Credentials = { username: env.username, password: 'wrong-password' };
