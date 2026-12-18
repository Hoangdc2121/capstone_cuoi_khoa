import { z } from "zod";

import loadAdminBookings from "@/app/(admin)/ManagedBooking/server/loadAdminBookings";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

const positiveId = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform((value) => Number(value))
  .pipe(z.number().int().positive());

const querySchema = z.object({
  roomId: positiveId,
  excludeBookingId: positiveId.optional(),
});

export async function GET(request: Request) {
  return handleApiRoute(
    async () => {
      const { searchParams } = new URL(request.url);

      const parsed = querySchema.safeParse({
        roomId: searchParams.get("roomId"),
        excludeBookingId: searchParams.get("excludeBookingId") ?? undefined,
      });

      if (!parsed.success) {
        return Fail(
          "INVALID_ROOM_SCHEDULE_QUERY",
          "Mã phòng hoặc mã đơn không hợp lệ.",
          400,
        );
      }

      const result = await loadAdminBookings({ cached: true });

      if (!result.ok) {
        if (result.reason === "unauthorized") {
          return Fail(
            "UNAUTHORIZED",
            result.message ?? "Vui lòng đăng nhập để tiếp tục.",
            401,
          );
        }

        if (result.reason === "forbidden") {
          return Fail(
            "FORBIDDEN",
            result.message ?? "Bạn không có quyền xem lịch đặt phòng.",
            403,
          );
        }

        return Fail(
          "ROOM_SCHEDULE_LOAD_FAILED",
          result.message ?? "Chưa tải được lịch của phòng. Vui lòng thử lại.",
          502,
        );
      }

      const { roomId, excludeBookingId } = parsed.data;

      const ranges = result.bookings
        .filter(
          ({ id, maPhong }) => maPhong === roomId && id !== excludeBookingId,
        )
        .map(({ ngayDen, ngayDi }) => ({
          checkIn: ngayDen.slice(0, 10),
          checkOut: ngayDi.slice(0, 10),
        }));

      return Ok(ranges, {
        headers: { "Cache-Control": "private, no-store" },
      });
    },
    {
      errorCode: "ROOM_SCHEDULE_LOAD_FAILED",
      errorMessage: "Chưa tải được lịch của phòng. Vui lòng thử lại.",
    },
  );
}