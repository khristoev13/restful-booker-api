export interface BookingDates {
  /** Date in `YYYY-MM-DD` format. */
  checkin: string;
  /** Date in `YYYY-MM-DD` format. */
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

/** Response body of `POST /booking`. */
export interface CreatedBooking {
  bookingid: number;
  booking: Booking;
}

export interface Credentials {
  username: string;
  password: string;
}
