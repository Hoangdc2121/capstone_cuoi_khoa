"use client";

import { useEffect, useState } from "react";

import type { DateRangeValue } from "@/components/common/AppDatePicker";

type AvailabilityResult = {
  roomId: number;
  excludeBookingId?: number;
  bookedRanges?: DateRangeValue[];
  availabilityError?: string;
};

export default function useRoomAvailability(
  roomId: number | undefined,
  excludeBookingId?: number,
) {
  const [availability, setAvailability] = useState<AvailabilityResult>();

  useEffect(() => {
    if (roomId === undefined) return;

    const controller = new AbortController();
    const query = new URLSearchParams({ roomId: String(roomId) });
    const request = { roomId, excludeBookingId };

    if (excludeBookingId !== undefined) {
      query.set("excludeBookingId", String(excludeBookingId));
    }

    async function loadAvailability() {
      try {
        const response = await fetch(`/api/booking/availability?${query}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const result = await response.json();

        if (
          !response.ok ||
          result?.success !== true ||
          !Array.isArray(result.data)
        ) {
          throw new Error("Không thể tải lịch phòng.");
        }

        if (!controller.signal.aborted) {
          setAvailability({ ...request, bookedRanges: result.data });
        }
      } catch {
        if (!controller.signal.aborted) {
          setAvailability({
            ...request,
            availabilityError: "Chưa tải được lịch phòng. Vui lòng thử lại.",
          });
        }
      }
    }

    void loadAvailability();
    return () => controller.abort();
  }, [roomId, excludeBookingId]);

  const currentAvailability =
    availability &&
    availability.roomId === roomId &&
    availability.excludeBookingId === excludeBookingId
      ? availability
      : undefined;

  return {
    bookedRanges: currentAvailability?.bookedRanges,
    availabilityError: currentAvailability?.availabilityError,
  };
}