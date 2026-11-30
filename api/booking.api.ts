import { APIRequestContext, APIResponse } from '@playwright/test';
import type { Booking } from '../types/booking';

/** Requests that change a booking need a token. Pass none to send the request unauthorized. */
export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking, token?: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: authHeaders(token) });
  }

  partialUpdate(id: number, changes: Partial<Booking>, token?: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, { data: changes, headers: authHeaders(token) });
  }

  delete(id: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: authHeaders(token) });
  }
}

function authHeaders(token?: string): Record<string, string> {
  return token ? { Cookie: `token=${token}` } : {};
}
