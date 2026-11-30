import { APIRequestContext, APIResponse } from '@playwright/test';
import type { Credentials } from '../types/booking';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  createToken(credentials: Credentials): Promise<APIResponse> {
    return this.request.post('/auth', { data: credentials });
  }

  /** Returns a token for valid credentials, and fails with the API's reason otherwise. */
  async getToken(credentials: Credentials): Promise<string> {
    const response = await this.createToken(credentials);
    const body = (await response.json()) as { token?: string; reason?: string };
    if (!body.token) {
      throw new Error(`Authorization failed: ${body.reason ?? response.status()}`);
    }
    return body.token;
  }
}
