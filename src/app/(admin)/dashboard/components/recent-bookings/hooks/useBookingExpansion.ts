"use client";

import { useState } from "react";

import type { Booking } from "../types/recentBookings.types";

export function useBookingExpansion() {
  const [openBookingId, setOpenBookingId] = useState<Booking["id"] | null>(
    null,
  );

  function toggleBooking(bookingId: Booking["id"]) {
    setOpenBookingId((currentId) =>
      currentId === bookingId ? null : bookingId,
    );
  }

  return { openBookingId, toggleBooking };
}