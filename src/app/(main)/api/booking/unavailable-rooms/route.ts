import { BookingService } from "@/features/booking/services/booking.service";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

function isCalendarDate(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export async function GET(request: Request) {
  return handleApiRoute(
    async () => {
      const { searchParams } = new URL(request.url);
      const checkIn = searchParams.get("checkIn");
      const checkOut = searchParams.get("checkOut");

      if (
        !isCalendarDate(checkIn) ||
        !isCalendarDate(checkOut) ||
        checkIn >= checkOut
      ) {
        return Fail(
          "INVALID_STAY_DATES",
          "Vui lòng chọn ngày trả phòng sau ngày nhận phòng.",
          400,
        );
      }

      const result = await BookingService.getAll();

      if (!Array.isArray(result?.content)) {
        return Fail(
          "INVALID_AVAILABILITY",
          "Chưa kiểm tra được lịch phòng. Vui lòng thử lại.",
          502,
        );
      }

      const unavailableRoomIds = new Set<number>();

      for (const booking of result.content) {
        const bookedFrom = booking.ngayDen?.slice(0, 10);
        const bookedUntil = booking.ngayDi?.slice(0, 10);

        if (
          bookedFrom &&
          bookedUntil &&
          bookedFrom < bookedUntil &&
          checkIn < bookedUntil &&
          bookedFrom < checkOut
        ) {
          unavailableRoomIds.add(booking.maPhong);
        }
      }

      return Ok([...unavailableRoomIds]);
    },
    {
      errorCode: "ROOM_AVAILABILITY_FAILED",
      errorMessage: "Không thể kiểm tra lịch phòng.",
    },
  );
}