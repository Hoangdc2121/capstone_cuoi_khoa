import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import type { BookingType } from "@/features/booking/types/booking.types";
import type { CommentType } from "@/features/rooms/types/comment.types";
import type { RoomType } from "@/features/rooms/types/room.types";
import type { UserProfileType } from "@/features/users/types/user.types";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

type AdminAccountResponse = Pick<UserProfileType, "id"> & {
  role?: string;
};

type BookingDates = {
  checkIn: string;
  checkOut: string;
};

type ActivityPoint = {
  date: string;
  label: string;
  checkIn: number;
  checkOut: number;
};

const DASHBOARD_PREVIEW_LIMIT = 3;

const roomAmenityLabels = [
  ["dieuHoa", "Điều hòa"],
  ["tivi", "Tivi"],
  ["mayGiat", "Máy giặt"],
  ["bep", "Bếp"],
  ["wifi", "Wi-Fi"],
  ["doXe", "Đỗ xe"],
  ["hoBoi", "Hồ bơi"],
] as const;

const vietnamDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Ho_Chi_Minh",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function shiftDate(date: string, days: number) {
  const shifted = new Date(`${date}T00:00:00Z`);
  shifted.setUTCDate(shifted.getUTCDate() + days);

  return shifted.toISOString().slice(0, 10);
}

function formatDayLabel(date: string) {
  return `${date.slice(8, 10)}/${date.slice(5, 7)}`;
}

function buildBookingActivity(
  bookings: BookingDates[],
  dates: string[],
  formatLabel: (date: string) => string,
  groupBy: "day" | "month",
): ActivityPoint[] {
  const points = new Map<string, ActivityPoint>(
    dates.map((date) => [
      date,
      { date, label: formatLabel(date), checkIn: 0, checkOut: 0 },
    ]),
  );
  const keyLength = groupBy === "month" ? 7 : 10;

  for (const booking of bookings) {
    const checkInPoint = points.get(booking.checkIn.slice(0, keyLength));
    const checkOutPoint = points.get(booking.checkOut.slice(0, keyLength));

    if (checkInPoint) checkInPoint.checkIn++;
    if (checkOutPoint) checkOutPoint.checkOut++;
  }

  return [...points.values()];
}

function sumCheckIns(points: ActivityPoint[]) {
  return points.reduce((total, point) => total + point.checkIn, 0);
}

async function readList<T>(
  endpoint: string,
  headers?: HeadersInit,
): Promise<T[] | null> {
  try {
    const response = await apiFetch<ApiResponse<T[]>>(endpoint, {
      method: "GET",
      headers,
    });

    return response?.statusCode === 200 && Array.isArray(response.content)
      ? response.content
      : null;
  } catch {
    return null;
  }
}

async function getAdminToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const session = await verifySessionToken(
      cookieStore.get(SESSION_COOKIE_NAME)?.value,
    );
    const token = cookieStore.get("accessToken")?.value;

    if (!session || !token) return null;

    const response = await apiFetch<ApiResponse<AdminAccountResponse>>(
      `/api/users/${session.userId}`,
      {
        method: "GET",
        headers: { token },
      },
    );

    return response?.statusCode === 200 &&
      response.content?.id === session.userId &&
      response.content.role === "ADMIN"
      ? token
      : null;
  } catch {
    return null;
  }
}

export default async function getDashboardData() {
  const [rooms, reviews, adminToken] = await Promise.all([
    readList<RoomType>("/api/phong-thue"),
    readList<CommentType>("/api/binh-luan"),
    getAdminToken(),
  ]);

  const [users, bookings] = adminToken
    ? await Promise.all([
        readList<UserProfileType>("/api/users", { token: adminToken }),
        readList<BookingType>("/api/dat-phong", { token: adminToken }),
      ])
    : ([null, null] as const);

  const roomsById = new Map(rooms?.map((room) => [room.id, room] as const));
  const usersById = new Map(users?.map((user) => [user.id, user] as const));

  const today = vietnamDate.format(new Date());
  const currentMonth = today.slice(0, 7);
  const currentYear = today.slice(0, 4);
  const dayOfWeek = new Date(`${today}T00:00:00Z`).getUTCDay();
  const weekStart = shiftDate(today, -((dayOfWeek + 6) % 7));
  const monthStart = `${currentMonth}-01`;
  const daysInMonth = new Date(
    Date.UTC(Number(currentYear), Number(currentMonth.slice(5, 7)), 0),
  ).getUTCDate();

  const bookingRows = bookings?.map((booking) => {
    const room = roomsById.get(booking.maPhong);

    const roomAmenities: string[] = room
      ? roomAmenityLabels
          .filter(([key]) => room[key] === true)
          .map(([, label]) => label)
      : [];

    if (room?.banLa === true || room?.banUi === true) {
      roomAmenities.push("Bàn ủi");
    }

    return {
      id: booking.id,
      guestName:
        usersById.get(booking.maNguoiDung)?.name ??
        `Khách #${booking.maNguoiDung}`,
      roomName: room?.tenPhong ?? `Phòng #${booking.maPhong}`,
      roomImage: room?.hinhAnh?.trim() || null,
      roomAmenities,
      checkIn: booking.ngayDen.slice(0, 10),
      checkOut: booking.ngayDi.slice(0, 10),
      guestCount: booking.soLuongKhach,
    };
  });

  const bookingActivity = bookingRows
    ? {
        week: buildBookingActivity(
          bookingRows,
          Array.from({ length: 7 }, (_, index) => shiftDate(weekStart, index)),
          formatDayLabel,
          "day",
        ),
        month: buildBookingActivity(
          bookingRows,
          Array.from({ length: daysInMonth }, (_, index) =>
            shiftDate(monthStart, index),
          ),
          formatDayLabel,
          "day",
        ),
        year: buildBookingActivity(
          bookingRows,
          Array.from(
            { length: 12 },
            (_, index) => `${currentYear}-${String(index + 1).padStart(2, "0")}`,
          ),
          (month) => `T${Number(month.slice(5, 7))}`,
          "month",
        ),
      }
    : null;

  const checkInsByPeriod = bookingActivity
    ? {
        week: sumCheckIns(bookingActivity.week),
        month: sumCheckIns(bookingActivity.month),
        year: sumCheckIns(bookingActivity.year),
      }
    : null;

  const validReviews = reviews?.filter(
    ({ saoBinhLuan }) =>
      Number.isFinite(saoBinhLuan) && saoBinhLuan >= 1 && saoBinhLuan <= 5,
  );

  const averageRating = validReviews?.length
    ? validReviews.reduce((sum, review) => sum + review.saoBinhLuan, 0) /
      validReviews.length
    : null;

  const sortedReviews = validReviews
    ?.slice()
    .sort(
      (a, b) => b.ngayBinhLuan.localeCompare(a.ngayBinhLuan) || b.id - a.id,
    );

  return {
    stats: {
      totalRooms: rooms?.length ?? null,
      totalUsers: users?.length ?? null,
      monthlyCheckIns: checkInsByPeriod?.month ?? null,
      checkInsByPeriod,
      averageRating,
    },

    bookingActivity,

    bookingSchedule: bookingRows
      ? [0, 1, 2].map((offset) => {
          const date = shiftDate(today, offset);
          const [year, month, day] = date.split("-");
          const labels = ["Hôm nay", "Ngày mai"];

          return {
            date,
            label: labels[offset] ?? `${day}/${month}/${year}`,
            checkIns: bookingRows.filter((row) => row.checkIn === date),
            checkOuts: bookingRows.filter((row) => row.checkOut === date),
          };
        })
      : null,

    upcomingBookings: bookingRows
      ? bookingRows
          .filter(({ checkIn }) => checkIn >= today)
          .sort((a, b) => a.checkIn.localeCompare(b.checkIn) || b.id - a.id)
          .slice(0, DASHBOARD_PREVIEW_LIMIT)
      : null,

    recentReviews:
      sortedReviews?.slice(0, 5).map((review) => {
        const user = usersById.get(review.maNguoiBinhLuan);
        const room = roomsById.get(review.maPhong);

        return {
          id: review.id,
          guestName: user?.name ?? `Khách #${review.maNguoiBinhLuan}`,
          guestAvatar: user?.avatar?.trim() || null,
          roomName: room?.tenPhong ?? `Phòng #${review.maPhong}`,
          rating: review.saoBinhLuan,
          comment: review.noiDung,
        };
      }) ?? null,
  };
}