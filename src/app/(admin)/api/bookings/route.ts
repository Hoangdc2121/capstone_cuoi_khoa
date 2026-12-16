import { z } from "zod";

import loadAdminBookings from "@/app/(admin)/ManagedBooking/server/loadAdminBookings";
import { Fail, Ok } from "@/lib/api-response";
import { getVietnamToday } from "@/lib/format-date";
import { handleApiRoute } from "@/lib/handle-api-route";

const PAGE_SIZE = 10;

const querySchema = z.object({
  pageIndex: z.coerce.number().int().positive(),
  keyword: z.string().trim(),
  view: z.enum(["all", "upcoming", "schedule"]),
  date: z.iso.date().optional(),
});

function normalizeSearch(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
}

export async function GET(request: Request) {
  return handleApiRoute(
    async () => {
      const { searchParams } = new URL(request.url);

      const parsed = querySchema.safeParse({
        pageIndex: searchParams.get("pageIndex") ?? "1",
        keyword: searchParams.get("keyword") ?? "",
        view: searchParams.get("view") ?? "all",
        date: searchParams.get("date") ?? undefined,
      });

      if (!parsed.success) {
        return Fail(
          "INVALID_BOOKING_QUERY",
          "Bộ lọc hoặc số trang không hợp lệ.",
          400,
        );
      }

      const result = await loadAdminBookings({ cached: true });

      if (!result.ok) {
        return result.reason === "forbidden"
          ? Fail("FORBIDDEN", "Bạn không có quyền quản lý đặt phòng.", 403)
          : Fail(
              "BOOKINGS_LOAD_FAILED",
              "Chưa tải được danh sách đặt phòng.",
              502,
            );
      }

      const { pageIndex, keyword, view } = parsed.data;
      const today = getVietnamToday();
      const date = parsed.data.date ?? today;
      const searchTerm = normalizeSearch(keyword.replace(/^\s*#\s*/, ""));
      const isBookingId = /^\d+$/.test(searchTerm);

      let matching = result.bookings.filter(({ id, guestName, roomName }) => {
        if (!searchTerm) return true;
        if (isBookingId) return String(id) === searchTerm;

        return (
          normalizeSearch(guestName).includes(searchTerm) ||
          normalizeSearch(roomName).includes(searchTerm)
        );
      });

      let checkInCount = 0;
      let checkOutCount = 0;

      if (view === "schedule") {
        matching = matching.filter(({ ngayDen, ngayDi }) => {
          const isCheckIn = ngayDen.slice(0, 10) === date;
          const isCheckOut = ngayDi.slice(0, 10) === date;

          if (isCheckIn) checkInCount += 1;
          if (isCheckOut) checkOutCount += 1;

          return isCheckIn || isCheckOut;
        });
      } else if (view === "upcoming") {
        matching = matching
          .filter(({ ngayDen }) => ngayDen.slice(0, 10) >= today)
          .sort((a, b) => a.ngayDen.localeCompare(b.ngayDen) || b.id - a.id);
      }

      const total = matching.length;
      const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
      const page = Math.min(pageIndex, lastPage);
      const start = (page - 1) * PAGE_SIZE;

      return Ok(
        {
          items: matching.slice(start, start + PAGE_SIZE),
          total,
          page,
          pageSize: PAGE_SIZE,
          checkInCount,
          checkOutCount,
        },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    },
    {
      errorCode: "BOOKINGS_LOAD_FAILED",
      errorMessage: "Chưa tải được danh sách đặt phòng.",
    },
  );
}