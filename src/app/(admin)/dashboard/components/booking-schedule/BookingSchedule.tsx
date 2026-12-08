import { ChevronRight, LogIn, LogOut } from "lucide-react";

import AnimatedArrowLink from "@/components/common/AnimatedArrowLink";
import type getDashboardData from "../../server/getDashboardData";
import { getTodaySchedulePreview } from "./getTodaySchedulePreview";
import { Alert, Empty } from "antd";
import BookingScheduleEntry from "./BookingScheduleEntry";

type BookingScheduleProps = {
  schedule: Awaited<ReturnType<typeof getDashboardData>>["bookingSchedule"];
};

export default function BookingSchedule({ schedule }: BookingScheduleProps) {
  // getDashboardData trả lịch theo thứ tự, bắt đầu từ hôm nay.
  const { today, entries } = getTodaySchedulePreview(schedule);

  return (
    <section
      aria-labelledby="booking-schedule-title"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="booking-schedule-title"
          className="m-0! font-heading text-lg! font-semibold!"
        >
          Lịch hôm nay
        </h2>

        {today && (
          <time
            dateTime={today.date}
            className="text-xs tabular-nums text-muted-foreground"
          >
            {today.date.split("-").reverse().join("/")}
          </time>
        )}
      </div>

      {today ? (
        <>
          <dl className="m-0 mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Nhận phòng</dt>
              <dd className="m-0 mt-1 font-heading text-2xl leading-none font-semibold tabular-nums">
                {today.checkIns.length}
              </dd>
            </div>

            <div className="rounded-xl bg-muted p-3">
              <dt className="text-xs text-muted-foreground">Trả phòng</dt>
              <dd className="m-0 mt-1 font-heading text-2xl leading-none font-semibold tabular-nums">
                {today.checkOuts.length}
              </dd>
            </div>
          </dl>

          {entries.length > 0 ? (
            <ul className="m-0 mt-3 list-none divide-y divide-border p-0">
              {entries.map(({ booking, isCheckIn }) => (
                <BookingScheduleEntry
                  key={`${isCheckIn ? "in" : "out"}-${booking.id}`}
                  booking={booking}
                  isCheckIn={isCheckIn}
                />
              ))}
            </ul>
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-sm text-muted-foreground">
                  Hôm nay chưa có lượt nhận hoặc trả phòng.
                </span>
              }
              className="my-3!"
            />
          )}

          <AnimatedArrowLink
            href={{
              pathname: "/admin/bookings",
              query: { view: "schedule", date: today.date },
            }}
            icon={<ChevronRight className="size-4" />}
            className="mt-3 w-full justify-between border-t border-border pt-3"
          >
            Xem đầy đủ lịch
          </AnimatedArrowLink>
        </>
      ) : schedule === null ? (
        <Alert
          type="warning"
          showIcon
          title="Chưa lấy được lịch đặt phòng."
          className="mt-3"
        />
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-sm text-muted-foreground">
              Chưa có lịch nhận hoặc trả phòng hôm nay.
            </span>
          }
          className="my-3!"
        />
      )}
    </section>
  );
}
