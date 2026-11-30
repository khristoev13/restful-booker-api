import { expect, test } from '../../fixtures/fixtures.helpers';
import { buildBooking, MESSAGES } from '../../test-data/bookings';
import type { Booking } from '../../types/booking';

test.describe('Booking: negative cases', { tag: '@negative' }, () => {
  test('cannot modify a booking without a token', async ({ bookingApi, existingBooking }) => {
    const { bookingid, booking } = existingBooking;

    await test.step('Send an update without a token', async () => {
      const response = await bookingApi.update(bookingid, buildBooking({ firstname: 'Voland' }));

      expect(response.status()).toBe(403);
      expect(await response.text()).toBe(MESSAGES.forbidden);
    });

    await test.step('Check that the booking is unchanged', async () => {
      const response = await bookingApi.get(bookingid);
      await expect(response).toBeOK();

      expect(await response.json()).toEqual(booking);
    });
  });

  test('cannot create a booking without required fields', async ({ bookingApi }) => {
    const response = await bookingApi.create({ firstname: 'Incomplete' } as Booking);

    // Known API behavior: a missing field gives 500 instead of 400.
    expect(response.ok()).toBe(false);
    expect(response.status()).toBe(500);
  });
});
