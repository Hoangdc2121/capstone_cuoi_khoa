import { LogIn, LogOut } from "lucide-react";

import type { getTodaySchedulePreview } from "./getTodaySchedulePreview";

type BookingScheduleEntryProps = ReturnType<
  typeof getTodaySchedulePreview
>["entries"][number];

export default function BookingScheduleEntry({
  booking,
  isCheckIn,
}: BookingScheduleEntryProps) {
  const Icon = isCheckIn ? LogIn : LogOut;
  const status = isCheckIn ? "Nhận phòng" : "Trả phòng";

  return (
    <li className="flex min-w-0 items-center gap-3 py-2.5">
      <span
        aria-hidden="true"
        className={`grid size-8 shrink-0 place-items-center rounded-full ${
          isCheckIn
            ? "bg-accent text-accent-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <p
          title={booking.guestName}
          className="m-0 truncate text-sm font-semibold"
        >
          {booking.guestName}
        </p>

        <p
          title={booking.roomName}
          className="m-0 truncate text-xs text-muted-foreground"
        >
          {booking.roomName}
        </p>
      </div>

      <span className="shrink-0 text-xs text-muted-foreground">{status}</span>
    </li>
  );
}
