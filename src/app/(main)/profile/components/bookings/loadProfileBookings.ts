import "server-only";

import type { BookingType } from "@/features/booking/types/booking.types";
import { RoomService } from "@/features/rooms/services/Room.service";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

export type ProfileBookingsVariant = "overview" | "grid";

type RoomLocation = {
  tenViTri: string;
  tinhThanh: string;
};

export default async function loadProfileBookings(
  bookings: readonly BookingType[],
  variant: ProfileBookingsVariant,
) {
  const sortedBookings = [...bookings].sort(
    (a, b) => b.ngayDen.localeCompare(a.ngayDen) || b.id - a.id,
  );

  const roomIds = [...new Set(sortedBookings.map(({ maPhong }) => maPhong))];

  const roomResults = await Promise.allSettled(
    roomIds.map(async (roomId) => {
      const response = await RoomService.getById(roomId);

      return [roomId, response?.content] as const;
    }),
  );

  const roomsById = new Map(
    roomResults.flatMap((result) =>
      result.status === "fulfilled" ? [result.value] : [],
    ),
  );

  const locationIds = new Set<number>();

  if (variant === "overview") {
    for (const room of roomsById.values()) {
      if (room && Number.isSafeInteger(room.maViTri) && room.maViTri > 0) {
        locationIds.add(room.maViTri);
      }
    }
  }

  const locationResults = await Promise.allSettled(
    [...locationIds].map(async (locationId) => {
      const response = await apiFetch<ApiResponse<RoomLocation>>(
        `/api/vi-tri/${locationId}`,
        { method: "GET" },
      );

      return [locationId, response?.content] as const;
    }),
  );

  const locationsById = new Map(
    locationResults.flatMap((result) =>
      result.status === "fulfilled" ? [result.value] : [],
    ),
  );

  return { sortedBookings, roomsById, locationsById };
}