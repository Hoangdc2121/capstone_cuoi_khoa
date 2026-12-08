"use client";

import { Empty } from "antd";
import type { ReactNode } from "react";

import BookingActivityColumn from "./BookingActivityColumn";
import {
  CHECK_IN,
  CHECK_OUT,
  getBookingChartData,
  type BookingActivity,
} from "./getBookingChartData";

type BookingActivityChartProps = {
  activity: BookingActivity | null;
  title: string;
  headerAction?: ReactNode;
};

const numberFormat = new Intl.NumberFormat("vi-VN");

export default function BookingActivityChart({
  activity,
  title,
  headerAction,
}: BookingActivityChartProps) {
  const { totals, ...columnProps } = getBookingChartData(activity);

  return (
    <section
      aria-labelledby="booking-activity-title"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2
          id="booking-activity-title"
          className="m-0! font-heading text-lg! font-semibold!"
        >
          {title}
        </h2>

        {headerAction && <div className="shrink-0">{headerAction}</div>}
      </div>

      {activity === null ? (
        <p role="alert" className="mb-0 mt-3 text-sm text-destructive">
          Chưa lấy được số liệu nhận và trả phòng.
        </p>
      ) : activity.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-sm text-muted-foreground">
              Chưa có số liệu trong khoảng thời gian này.
            </span>
          }
          className="mx-0! mt-4! mb-0!"
        />
      ) : (
        <>
          <dl className="m-0 mt-4 flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
            <div>
              <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-primary"
                />
                {CHECK_IN}
              </dt>

              <dd className="m-0 mt-1 font-heading text-2xl leading-none font-semibold tabular-nums">
                {numberFormat.format(totals.checkIn)}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-secondary"
                />
                {CHECK_OUT}
              </dt>

              <dd className="m-0 mt-1 font-heading text-2xl leading-none font-semibold tabular-nums">
                {numberFormat.format(totals.checkOut)}
              </dd>
            </div>
          </dl>

          <BookingActivityColumn {...columnProps} />

          <ul className="sr-only">
            {activity.map(({ date, label, checkIn, checkOut }) => (
              <li key={date}>
                <time dateTime={date}>{label}</time>, {checkIn} lượt nhận phòng
                và {checkOut} lượt trả phòng.
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
