import type getDashboardData from "../../server/getDashboardData";

export type BookingActivity = NonNullable<
  Awaited<ReturnType<typeof getDashboardData>>["bookingActivity"]
>["week"];

export const CHECK_IN = "Nhận phòng";
export const CHECK_OUT = "Trả phòng";

const MONTH_TICK_DAYS = new Set(["01", "05", "10", "15", "20", "25"]);

export function getBookingChartData(activity: BookingActivity | null) {
  const days = activity ?? [];

  const points = days.flatMap(({ label, checkIn, checkOut }) => [
    { label, kind: CHECK_IN, count: checkIn },
    { label, kind: CHECK_OUT, count: checkOut },
  ]);

  const totals = days.reduce(
    (sum, { checkIn, checkOut }) => ({
      checkIn: sum.checkIn + checkIn,
      checkOut: sum.checkOut + checkOut,
    }),
    { checkIn: 0, checkOut: 0 },
  );

  // Dữ liệu tháng có 28–31 mốc, tuần có 7 mốc và năm có 12 mốc.
  const isMonthView = days.length > 12;
  const lastDayLabel = days.at(-1)?.label;

  function formatXAxisLabel(value: string) {
    if (!isMonthView) return value;

    const day = value.slice(0, 2);
    return MONTH_TICK_DAYS.has(day) || value === lastDayLabel ? day : "";
  }

  return {
    points,
    totals,
    isMonthView,
    formatXAxisLabel,
    maxCount: Math.max(1, ...points.map(({ count }) => count)),
  };
}