import { formatBookingDate } from "./formatBookingDate";
import type { Booking } from "./types/recentBookings.types";

type BookingDetailsProps = {
  booking: Booking;
  showCheckOut?: boolean;
};

export default function BookingDetails({
  booking,
  showCheckOut = false,
}: BookingDetailsProps) {
  return (
    <dl className="m-0 grid gap-2 rounded-lg bg-muted p-3 text-sm">
      {showCheckOut && (
        <div className="flex items-baseline gap-2">
          <dt className="text-muted-foreground">Ngày trả</dt>
          <dd className="m-0 tabular-nums">
            <time dateTime={booking.checkOut}>
              {formatBookingDate(booking.checkOut)}
            </time>
          </dd>
        </div>
      )}

      <div className="flex items-baseline gap-2">
        <dt className="text-muted-foreground">Số khách</dt>
        <dd className="m-0 font-semibold tabular-nums">{booking.guestCount}</dd>
      </div>

      {booking.roomAmenities.length > 0 && (
        <div className="grid gap-1 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-2">
          <dt className="text-muted-foreground">Tiện nghi</dt>
          <dd className="m-0 [overflow-wrap:anywhere]">
            {booking.roomAmenities.join(" · ")}
          </dd>
        </div>
      )}
    </dl>
  );
}
