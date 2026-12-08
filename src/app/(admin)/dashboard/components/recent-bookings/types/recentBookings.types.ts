import getDashboardData from "../../../server/getDashboardData";

export type RecentBookingsProps = {
  bookings: Awaited<ReturnType<typeof getDashboardData>>["upcomingBookings"];
};

export type Booking = NonNullable<RecentBookingsProps["bookings"]>[number];

export type BookingPreviewProps = {
  bookings: Booking[];
  openBookingId: Booking["id"] | null;
  onToggleBooking: (bookingId: Booking["id"]) => void;
};