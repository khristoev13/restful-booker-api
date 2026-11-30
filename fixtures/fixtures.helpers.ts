import { test as base } from '@playwright/test';
import { AuthApi } from '../api/auth.api';
import { BookingApi } from '../api/booking.api';
import { buildBooking } from '../test-data/bookings';
import { ADMIN } from '../test-data/users';
import type { CreatedBooking } from '../types/booking';

interface ApiFixtures {
  authApi: AuthApi;
  bookingApi: BookingApi;
  /** Admin token for requests that change a booking. */
  token: string;
  /** A booking created through the API before the test and deleted after it. */
  existingBooking: CreatedBooking;
}

export const test = base.extend<ApiFixtures>({
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request));
  },

  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },

  token: async ({ authApi }, use) => {
    await use(await authApi.getToken(ADMIN));
  },

  existingBooking: async ({ bookingApi, token }, use) => {
    const response = await bookingApi.create(buildBooking());
    if (!response.ok()) {
      throw new Error(`Could not create a booking: ${response.status()} ${await response.text()}`);
    }
    const created = (await response.json()) as CreatedBooking;

    await use(created);

    // Cleanup only: the test may have deleted the booking already.
    await bookingApi.delete(created.bookingid, token);
  },
});

export { expect } from '@playwright/test';
