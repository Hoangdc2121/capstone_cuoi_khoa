import { ChevronRight } from "lucide-react";
import { useId } from "react";

import BookingDetails from "./BookingDetails";
import RoomThumbnail from "./RoomThumbnail";
import { formatBookingDate } from "./formatBookingDate";
import type { BookingPreviewProps } from "./types/recentBookings.types";

export default function RecentBookingsList({
  bookings,
  openBookingId,
  onToggleBooking,
}: BookingPreviewProps) {
  const listId = useId();

  return (
    <ul className="m-0 mt-3 list-none divide-y divide-border p-0 lg:hidden">
      {bookings.map((booking) => {
        const expanded = openBookingId === booking.id;
        const detailsId = `${listId}-booking-${booking.id}`;

        return (
          <li key={booking.id} className="py-1">
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => onToggleBooking(booking.id)}
              className="flex w-full min-w-0 cursor-pointer items-start gap-2.5 rounded-lg px-1 py-3 text-start transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <RoomThumbnail image={booking.roomImage} />

              <span className="grid min-w-0 flex-1 gap-0.5">
                <span className="flex min-w-0 items-baseline justify-between gap-2">
                  <span className="min-w-0 truncate text-sm font-semibold">
                    {booking.guestName}
                  </span>

                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    #{booking.id}
                  </span>
                </span>

                <span className="line-clamp-2 text-xs leading-snug text-muted-foreground [overflow-wrap:anywhere]">
                  {booking.roomName}
                </span>

                <span className="mt-1 text-xs font-medium text-accent-foreground">
                  Nhận phòng{" "}
                  <time dateTime={booking.checkIn} className="tabular-nums">
                    {formatBookingDate(booking.checkIn)}
                  </time>
                </span>
              </span>

              <ChevronRight
                aria-hidden="true"
                className={`mt-0.5 size-4 shrink-0 text-accent-foreground transition-transform ${
                  expanded ? "rotate-90" : ""
                }`}
              />
            </button>

            <div id={detailsId} hidden={!expanded} className="pb-2">
              <BookingDetails booking={booking} showCheckOut />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
