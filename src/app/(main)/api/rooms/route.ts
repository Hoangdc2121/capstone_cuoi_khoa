import { getRoomAdminToken } from "@/features/rooms/server/getRoomAdminToken";
import { RoomService } from "@/features/rooms/services/Room.service";
import { apiMutationResponse } from "@/lib/api-mutation-response";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";
import { roomWriteSchema } from "@/validations/room-write.schema";

const createOptions = {
  fallbackData: null,
  successMessage: "Thêm phòng thành công!",
  errorCode: "ROOM_CREATE_FAILED",
  errorMessage: "Không thể thêm phòng.",
};

function parseQueryInteger(value: string | null, min: number): number | null {
  if (value === null || !/^\d+$/.test(value)) return null;

  const number = Number(value);

  return Number.isSafeInteger(number) && number >= min && number <= 2_147_483_647
    ? number
    : null;
}

export async function GET(request: Request) {
  return handleApiRoute(
    async () => {
      const { searchParams } = new URL(request.url);
      const rawDestinationId = searchParams.get("destinationId");
      const rawPageIndex = searchParams.get("pageIndex");
      const rawPageSize = searchParams.get("pageSize");
      const keyword = searchParams.get("keyword")?.trim();

      const hasPagination =
        rawPageIndex !== null ||
        rawPageSize !== null ||
        searchParams.has("keyword");

      if (hasPagination) {
        if (rawDestinationId !== null) {
          return Fail(
            "INVALID_ROOM_FILTERS",
            "Vui lòng chọn lọc theo khu vực hoặc tìm kiếm phân trang.",
            400,
          );
        }

        const pageIndex = parseQueryInteger(rawPageIndex, 0);
        const pageSize = parseQueryInteger(rawPageSize, 1);

        if (pageIndex === null || pageSize === null) {
          return Fail(
            "INVALID_PAGINATION",
            "Chỉ số trang hoặc số phòng mỗi trang không hợp lệ.",
            400,
          );
        }

        const res = await RoomService.getPaginated({
          pageIndex,
          pageSize,
          ...(keyword ? { keyword } : {}),
        });

        if (res?.statusCode !== 200 || res.content == null) {
          return Fail(
            "INVALID_DATA",
            "Dữ liệu phân trang phòng không hợp lệ.",
            502,
          );
        }

        return Ok(res.content);
      }

      const destinationId = parseQueryInteger(rawDestinationId, 1);

      if (rawDestinationId !== null && destinationId === null) {
        return Fail("INVALID_DESTINATION_ID", "Mã khu vực không hợp lệ.", 400);
      }

      const res =
        destinationId === null
          ? await RoomService.getAll()
          : await RoomService.getByLocation(destinationId);

      if (!Array.isArray(res?.content)) {
        return Fail(
          "INVALID_DATA",
          "Dữ liệu danh sách phòng không hợp lệ.",
          502,
        );
      }

      return Ok(res.content);
    },
    {
      errorCode: "ROOMS_FETCH_FAILED",
      errorMessage: "Không thể tải danh sách phòng.",
    },
  );
}

export async function POST(request: Request) {
  return handleApiRoute(async () => {
    const admin = await getRoomAdminToken();

    if (!admin.ok) {
      return admin.response;
    }

    let payload: unknown;

    try {
      payload = await request.json();
    } catch (error) {
      if (error instanceof SyntaxError) {
        return Fail("INVALID_JSON", "Dữ liệu JSON không hợp lệ.", 400);
      }

      throw error;
    }

    const result = roomWriteSchema.safeParse(payload);

    if (!result.success) {
      return Fail(
        "INVALID_ROOM_DATA",
        result.error.issues[0]?.message ?? "Dữ liệu phòng không hợp lệ.",
        400,
      );
    }

    const res = await RoomService.create(result.data, admin.token);

    return apiMutationResponse(res, createOptions);
  }, createOptions);
}