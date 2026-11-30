import { expect, test } from '../../fixtures/fixtures.helpers';
import type { Booking } from '../../types/booking';

test.describe('Booking: partial update', () => {
  test('PATCH changes only the given fields', { tag: '@smoke' }, async ({ bookingApi, existingBooking, token }) => {
    const { bookingid, booking } = existingBooking;
    const changes: Partial<Booking> = {
      firstname: 'Sirius',
      totalprice: 275,
      additionalneeds: 'Airport transfer',
    };
    const expectedBooking: Booking = { ...booking, ...changes };

    await test.step('Send a partial update', async () => {
      const response = await bookingApi.partialUpdate(bookingid, changes, token);
      await expect(response).toBeOK();

      expect(await response.json()).toEqual(expectedBooking);
    });

    await test.step('Check that only the given fields changed', async () => {
      const response = await bookingApi.get(bookingid);
      await expect(response).toBeOK();

      expect(await response.json()).toEqual(expectedBooking);
    });
  });
});
