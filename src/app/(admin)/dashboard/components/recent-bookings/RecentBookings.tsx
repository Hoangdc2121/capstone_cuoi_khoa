"use client";

import { ChevronRight } from "lucide-react";

import AnimatedArrowLink from "@/components/common/AnimatedArrowLink";

import { useBookingExpansion } from "./hooks/useBookingExpansion";
import RecentBookingsList from "./RecentBookingsList";
import RecentBookingsTable from "./RecentBookingsTable";
import type { RecentBookingsProps } from "./types/recentBookings.types";

export default function RecentBookings({ bookings }: RecentBookingsProps) {
  const { openBookingId, toggleBooking } = useBookingExpansion();

  return (
    <section
      aria-labelledby="upcoming-bookings-title"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5"
    >
      <h2
        id="upcoming-bookings-title"
        className="m-0! font-heading text-lg! font-semibold!"
      >
        Đặt phòng sắp tới
      </h2>

      {bookings?.length ? (
        <>
          <RecentBookingsList
            bookings={bookings}
            openBookingId={openBookingId}
            onToggleBooking={toggleBooking}
          />

          <RecentBookingsTable
            bookings={bookings}
            openBookingId={openBookingId}
            onToggleBooking={toggleBooking}
          />
        </>
      ) : (
        <p className="mb-0 mt-3 text-sm text-muted-foreground">
          {bookings === null
            ? "Chưa lấy được danh sách đặt phòng."
            : "Không có đơn đặt phòng sắp tới."}
        </p>
      )}

      <AnimatedArrowLink
        href={{ pathname: "/admin/bookings", query: { view: "upcoming" } }}
        icon={<ChevronRight className="size-4" />}
        className="mt-3 w-full justify-between border-t border-border pt-3"
      >
        Xem tất cả đặt phòng sắp tới
      </AnimatedArrowLink>
    </section>
  );
}
