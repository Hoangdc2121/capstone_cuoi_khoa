import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { BookingService } from "@/features/booking/services/booking.service";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

function parseId(value: string | null): number | null {
  if (!value || !/^[1-9]\d*$/.test(value)) return null;

  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

export async function GET(request: Request) {
  return handleApiRoute(
    async () => {
      const { searchParams } = new URL(request.url);
      const roomId = parseId(searchParams.get("roomId"));

      if (roomId === null) {
        return Fail("INVALID_ROOM_ID", "Mã phòng không hợp lệ.", 400);
      }

      const rawExcludeBookingId = searchParams.get("excludeBookingId");
      const excludeBookingId = parseId(rawExcludeBookingId);
      let userId: number | undefined;

      if (rawExcludeBookingId !== null) {
        if (excludeBookingId === null) {
          return Fail(
            "INVALID_BOOKING_ID",
            "Mã đặt phòng không hợp lệ.",
            400,
          );
        }

        const cookieStore = await cookies();
        const session = await verifySessionToken(
          cookieStore.get(SESSION_COOKIE_NAME)?.value,
        );

        if (!session) {
          return Fail(
            "UNAUTHORIZED",
            "Vui lòng đăng nhập để chỉnh sửa đặt phòng.",
            401,
          );
        }

        userId = session.userId;
      }

      const result = await BookingService.getAll();

      if (!Array.isArray(result?.content)) {
        return Fail(
          "INVALID_AVAILABILITY",
          "Chưa tải được lịch phòng. Vui lòng thử lại.",
          502,
        );
      }

      const roomBookings = result.content.filter(
        (booking) => booking?.maPhong === roomId,
      );

      if (
        excludeBookingId !== null &&
        !roomBookings.some(
          (booking) =>
            booking.id === excludeBookingId && booking.maNguoiDung === userId,
        )
      ) {
        return Fail(
          "BOOKING_NOT_FOUND",
          "Không tìm thấy đơn đặt phòng.",
          404,
        );
      }

      const bookedRanges = roomBookings
        .filter((booking) => booking.id !== excludeBookingId)
        .map(({ ngayDen, ngayDi }) => ({
          checkIn: ngayDen?.slice(0, 10),
          checkOut: ngayDi?.slice(0, 10),
        }))
        .filter(
          ({ checkIn, checkOut }) =>
            checkIn && checkOut && checkIn < checkOut,
        );

      return Ok(bookedRanges);
    },
    {
      errorCode: "BOOKING_AVAILABILITY_FAILED",
      errorMessage: "Không thể tải lịch phòng.",
    },
  );
}