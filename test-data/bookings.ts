import type { Booking } from '../types/booking';

/** A valid booking. The unique last name tells test data apart on the shared demo API. */
export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Alex',
    lastname: `Tester-${Date.now()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}

export const MESSAGES = {
  badCredentials: 'Bad credentials',
  forbidden: 'Forbidden',
  notFound: 'Not Found',
} as const;
