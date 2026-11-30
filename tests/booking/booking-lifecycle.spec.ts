import { expect, test } from '../../fixtures/fixtures.helpers';
import { buildBooking, MESSAGES } from '../../test-data/bookings';
import type { Booking, CreatedBooking } from '../../types/booking';

test.describe('Booking lifecycle', () => {
  test('authorize, create, modify and delete a booking', { tag: '@smoke' }, async ({ bookingApi, token }) => {
    const newBooking = buildBooking();
    const changedBooking = buildBooking({
      firstname: 'Harry',
      totalprice: 320,
      depositpaid: false,
      bookingdates: { checkin: '2027-10-11', checkout: '2027-10-17' },
      additionalneeds: 'Late checkout',
    });
    let bookingId = 0;

    await test.step('Create a booking', async () => {
      const response = await bookingApi.create(newBooking);
      await expect(response).toBeOK();

      const created = (await response.json()) as CreatedBooking;
      bookingId = created.bookingid;

      expect(bookingId).toBeGreaterThan(0);
      expect(created.booking).toEqual(newBooking);
    });

    await test.step('Modify the booking', async () => {
      const response = await bookingApi.update(bookingId, changedBooking, token);
      await expect(response).toBeOK();

      expect(await response.json()).toEqual(changedBooking);
    });

    await test.step('Check that the changes are saved', async () => {
      const response = await bookingApi.get(bookingId);
      await expect(response).toBeOK();

      expect((await response.json()) as Booking).toEqual(changedBooking);
    });

    await test.step('Delete the booking', async () => {
      const response = await bookingApi.delete(bookingId, token);

      // The API answers a successful delete with 201 Created.
      expect(response.status()).toBe(201);
      expect(await response.text()).toBe('Created');
    });

    await test.step('Check that the booking no longer exists', async () => {
      const response = await bookingApi.get(bookingId);

      expect(response.status()).toBe(404);
      expect(await response.text()).toBe(MESSAGES.notFound);
    });
  });
});
