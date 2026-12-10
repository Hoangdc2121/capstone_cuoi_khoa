import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { BookingService } from "@/features/booking/services/booking.service";
import type { RoomType } from "@/features/rooms/types/room.types";
import type { UserProfileType } from "@/features/users/types/user.types";
import { ApiFetchError, apiFetch, type ApiResponse } from "@/lib/api-fetch";

import type { AdminBookingsResult } from "../types/adminBooking.types";

type AdminAccount = Pick<UserProfileType, "id"> & {
  role?: string;
};

export async function getAdminBookingToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );
  const token = cookieStore.get("accessToken")?.value;

  if (!session || !token) return null;

  const account = await apiFetch<ApiResponse<AdminAccount>>(
    `/api/users/${session.userId}`,
    {
      method: "GET",
      headers: { token },
    },
  );

  return account?.statusCode === 200 &&
    account.content?.id === session.userId &&
    account.content.role === "ADMIN"
    ? token
    : null;
}

async function readList<T>(endpoint: string, token: string) {
  try {
    const response = await apiFetch<ApiResponse<T[]>>(endpoint, {
      method: "GET",
      headers: { token },
    });

    return response?.statusCode === 200 && Array.isArray(response.content)
      ? response.content
      : null;
  } catch {
    return null;
  }
}

export default async function loadAdminBookings(): Promise<AdminBookingsResult> {
  try {
    const token = await getAdminBookingToken();

    if (!token) {
      return { ok: false, reason: "forbidden" };
    }

    const [response, roomList, guestList] = await Promise.all([
      BookingService.getAll(token),
      readList<
        Pick<RoomType, "id" | "tenPhong" | "hinhAnh" | "khach" | "giaTien">
      >("/api/phong-thue", token),
      readList<Pick<UserProfileType, "id" | "name" | "avatar">>(
        "/api/users",
        token,
      ),
    ]);

    if (response?.statusCode !== 200 || !Array.isArray(response.content)) {
      return { ok: false, reason: "load" };
    }

    const rooms = (roomList ?? []).map(({ id, tenPhong, khach, giaTien }) => ({
      id,
      label: tenPhong?.trim() || `Phòng #${id}`,
      capacity:
        typeof khach === "number" && Number.isSafeInteger(khach) && khach > 0
          ? khach
          : null,
      nightlyPrice:
        typeof giaTien === "number" && Number.isFinite(giaTien) && giaTien >= 0
          ? giaTien
          : null,
    }));

    const guests = (guestList ?? []).map(({ id, name }) => ({
      id,
      label: name?.trim() || `Khách #${id}`,
    }));

    const roomsById = new Map(
      (roomList ?? []).map((room) => [room.id, room] as const),
    );
    const guestsById = new Map(
      (guestList ?? []).map((guest) => [guest.id, guest] as const),
    );

    const bookings = response.content
      .map((booking) => {
        const room = roomsById.get(booking.maPhong);
        const guest = guestsById.get(booking.maNguoiDung);

        return {
          ...booking,
          roomName: room?.tenPhong?.trim() || `Phòng #${booking.maPhong}`,
          roomImage: room?.hinhAnh?.trim() || null,
          guestName: guest?.name?.trim() || `Khách #${booking.maNguoiDung}`,
          guestAvatar: guest?.avatar?.trim() || null,
        };
      })
      .sort((a, b) => b.ngayDen.localeCompare(a.ngayDen) || b.id - a.id);

    return {
      ok: true,
      bookings,
      rooms,
      guests,
      optionsUnavailable: roomList === null || guestList === null,
    };
  } catch (error) {
    if (error instanceof ApiFetchError && [401, 403].includes(error.status)) {
      return { ok: false, reason: "forbidden" };
    }

    return { ok: false, reason: "load" };
  }
}