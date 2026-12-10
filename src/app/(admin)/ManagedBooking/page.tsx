import Container from "@/components/common/Container";

import type { AdminBookingView } from "./types/adminBooking.types";
import ManagedBookingContent from "./components/ManagedBookingContent";

type ManagedBookingPageProps = {
  searchParams: Promise<{
    view?: string | string[];
    date?: string | string[];
  }>;
};

const vietnamDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function getScheduleDate(value: unknown, fallback: string) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return fallback;
  }

  const date = new Date(`${value}T00:00:00Z`);

  return Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
    ? value
    : fallback;
}

export default async function ManagedBookingPage({
  searchParams,
}: ManagedBookingPageProps) {
  const { view: rawView, date: rawDate } = await searchParams;
  const today = vietnamDate.format(new Date());

  const initialView: AdminBookingView =
    rawView === "schedule" || rawView === "upcoming" ? rawView : "all";

  return (
    <Container>
      <section aria-label="Quản lý đặt phòng" className="min-w-0 py-4 sm:py-6">
        <ManagedBookingContent
          initialView={initialView}
          initialDate={getScheduleDate(rawDate, today)}
          today={today}
          refreshVersion={crypto.randomUUID()}
        />
      </section>
    </Container>
  );
}
