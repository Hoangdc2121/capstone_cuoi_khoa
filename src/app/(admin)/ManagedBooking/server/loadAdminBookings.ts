import "server-only";

import { createHash } from "node:crypto";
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

const SNAPSHOT_TTL_MS = 30_000;
const MAX_SNAPSHOTS = 16;

type AdminAccount = Pick<UserProfileType, "id"> & {
  role?: string;
};

type BookingSnapshot = {
  expiresAt: number;
  request: Promise<AdminBookingsResult>;
};

const bookingSnapshots = new Map<string, BookingSnapshot>();

export function clearAdminBookingSnapshots() {
  bookingSnapshots.clear();
}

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

async function readAdminBookings(token: string): Promise<AdminBookingsResult> {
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
}

export default async function loadAdminBookings(
  { cached = false }: { cached?: boolean } = {},
): Promise<AdminBookingsResult> {
  try {
    const token = await getAdminBookingToken();

    if (!token) {
      return { ok: false, reason: "forbidden" };
    }

    if (!cached) {
      return await readAdminBookings(token);
    }

    const key = createHash("sha256").update(token).digest("hex");
    const now = Date.now();
    const existing = bookingSnapshots.get(key);

    if (existing && existing.expiresAt > now) {
      return await existing.request;
    }

    for (const [snapshotKey, snapshot] of bookingSnapshots) {
      if (snapshot.expiresAt <= now) {
        bookingSnapshots.delete(snapshotKey);
      }
    }

    if (bookingSnapshots.size >= MAX_SNAPSHOTS) {
      const oldestKey = bookingSnapshots.keys().next().value;

      if (oldestKey !== undefined) {
        bookingSnapshots.delete(oldestKey);
      }
    }

    const request = readAdminBookings(token).catch(
      (error: unknown): AdminBookingsResult => {
        if (error instanceof ApiFetchError && [401, 403].includes(error.status)) {
          return { ok: false, reason: "forbidden" };
        }

        return { ok: false, reason: "load" };
      },
    );

    bookingSnapshots.set(key, {
      expiresAt: now + SNAPSHOT_TTL_MS,
      request,
    });

    const result = await request;

    if (!result.ok && bookingSnapshots.get(key)?.request === request) {
      bookingSnapshots.delete(key);
    }

    return result;
  } catch (error) {
    if (error instanceof ApiFetchError && [401, 403].includes(error.status)) {
      return { ok: false, reason: "forbidden" };
    }

    return { ok: false, reason: "load" };
  }
}