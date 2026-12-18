import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import Container from "@/components/common/Container";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";
import { getVietnamToday } from "@/lib/format-date";

import ManagedBookingContent from "./components/ManagedBookingContent";
import type { AdminBookingView } from "./types/adminBooking.types";

type ManagedBookingPageProps = {
  searchParams: Promise<{
    view?: string | string[];
    date?: string | string[];
  }>;
};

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
  const auth = await requireAdminSession();
  const { view: rawView, date: rawDate } = await searchParams;
  const today = getVietnamToday();

  const initialView: AdminBookingView =
    rawView === "schedule" || rawView === "upcoming" ? rawView : "all";

  return (
    <Container>
      <section aria-label="Quản lý đặt phòng" className="min-w-0 py-4 sm:py-6">
        {auth.ok ? (
          <ManagedBookingContent
            initialView={initialView}
            initialDate={getScheduleDate(rawDate, today)}
            today={today}
            refreshVersion={crypto.randomUUID()}
          />
        ) : (
          <AdminErrorState message={auth.message} status={auth.status} />
        )}
      </section>
    </Container>
  );
}
