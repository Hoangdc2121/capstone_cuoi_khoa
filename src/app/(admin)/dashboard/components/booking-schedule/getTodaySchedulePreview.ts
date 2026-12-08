import type getDashboardData from "../../server/getDashboardData";

type BookingSchedule = Awaited<
  ReturnType<typeof getDashboardData>
>["bookingSchedule"];

const TODAY_PREVIEW_LIMIT = 3;

export function getTodaySchedulePreview(schedule: BookingSchedule) {
  // Server trả lịch theo thứ tự, bắt đầu từ hôm nay.
  const today = schedule?.[0];

  const entries = today
    ? [
        ...today.checkIns.map((booking) => ({ booking, isCheckIn: true })),
        ...today.checkOuts.map((booking) => ({ booking, isCheckIn: false })),
      ].slice(0, TODAY_PREVIEW_LIMIT)
    : [];

  return { today, entries };
}