"use client";

import { useState, type ReactNode } from "react";

import type getDashboardData from "../../server/getDashboardData";

import DashboardReveal from "../DashboardReveal";
import BookingActivityChart from "./BookingActivityChart";
import DashboardPeriodFilter, { type Period } from "./DashboardPeriodFilter";
import DashboardStats from "./DashboardStats";

type DashboardStatisticsPanelProps = Pick<
  Awaited<ReturnType<typeof getDashboardData>>,
  "stats" | "bookingActivity"
> & {
  schedule: ReactNode;
  ratingLoading?: boolean;
};

const chartTitles: Record<Period, string> = {
  week: "Nhận và trả phòng trong tuần này",
  month: "Nhận và trả phòng trong tháng này",
  year: "Nhận và trả phòng trong năm nay",
};

export default function DashboardStatisticsPanel({
  stats,
  bookingActivity,
  schedule,
  ratingLoading = false,
}: DashboardStatisticsPanelProps) {
  const [period, setPeriod] = useState<Period>("month");

  return (
    <div className="grid min-w-0 gap-4 xl:gap-5">
      <DashboardStats
        stats={stats}
        period={period}
        ratingLoading={ratingLoading}
      />

      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:items-stretch xl:gap-5 xl:[&>div>div]:h-full xl:[&>div>div>section]:h-full">
        <DashboardReveal animation="right" duration={0.6}>
          <BookingActivityChart
            activity={bookingActivity?.[period] ?? null}
            title={chartTitles[period]}
            headerAction={
              <DashboardPeriodFilter
                ariaLabel="Khoảng thời gian thống kê và biểu đồ"
                value={period}
                onChange={setPeriod}
              />
            }
          />
        </DashboardReveal>

        <DashboardReveal animation="left" duration={0.6}>
          {schedule}
        </DashboardReveal>
      </div>
    </div>
  );
}
