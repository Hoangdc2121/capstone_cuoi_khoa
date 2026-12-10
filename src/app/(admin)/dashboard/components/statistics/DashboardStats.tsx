import { BedDouble, CalendarCheck, Star, Users } from "lucide-react";

import AppSkeleton from "@/components/common/AppSkeleton";

import type getDashboardData from "../../server/getDashboardData";
import type { Period } from "./DashboardPeriodFilter";

type DashboardStatsProps = {
  stats: Awaited<ReturnType<typeof getDashboardData>>["stats"];
  period: Period;
  ratingLoading?: boolean;
};

const checkInLabels: Record<Period, string> = {
  week: "Nhận phòng tuần này",
  month: "Nhận phòng tháng này",
  year: "Nhận phòng năm nay",
};

const numberFormat = new Intl.NumberFormat("vi-VN");

const ratingFormat = new Intl.NumberFormat("vi-VN", {
  maximumFractionDigits: 1,
});

function formatCount(value: number | null) {
  return value === null ? "—" : numberFormat.format(value);
}

export default function DashboardStats({
  stats,
  period,
  ratingLoading = false,
}: DashboardStatsProps) {
  const cards = [
    {
      id: "rooms",
      label: "Tổng số phòng",
      value: formatCount(stats.totalRooms),
      icon: BedDouble,
    },
    {
      id: "check-ins",
      label: checkInLabels[period],
      value: formatCount(stats.checkInsByPeriod?.[period] ?? null),
      icon: CalendarCheck,
    },
    {
      id: "users",
      label: "Tổng số người dùng",
      value: formatCount(stats.totalUsers),
      icon: Users,
    },
    {
      id: "rating",
      label: "Điểm đánh giá trung bình",
      value:
        stats.averageRating === null
          ? "—"
          : `${ratingFormat.format(stats.averageRating)}/5`,
      icon: Star,
    },
  ];

  return (
    <section
      aria-labelledby="dashboard-stats-title"
      className="@container min-w-0"
    >
      <h2 id="dashboard-stats-title" className="sr-only">
        Thống kê
      </h2>

      <dl className="m-0 grid grid-cols-2 gap-3 @min-[42rem]:grid-cols-4 @min-[42rem]:gap-4">
        {cards.map(({ id, label, value, icon: Icon }) => (
          <div
            key={id}
            className="flex min-h-28 min-w-0 flex-col justify-between gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground sm:p-4"
          >
            <dt className="flex items-start justify-between gap-2">
              <span className="min-w-0 text-xs font-medium leading-snug text-muted-foreground sm:text-sm">
                {label}
              </span>

              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground sm:size-8"
              >
                <Icon className="size-4" strokeWidth={1.8} />
              </span>
            </dt>

            <dd className="m-0 font-heading text-2xl leading-none font-semibold tabular-nums @min-[42rem]:text-3xl">
              {id === "rating" && ratingLoading ? (
                <>
                  <span className="sr-only">Đang chờ tải điểm đánh giá…</span>

                  <div aria-hidden="true">
                    <AppSkeleton className="h-6 w-16 rounded-md bg-muted! @min-[42rem]:h-8" />
                  </div>
                </>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
