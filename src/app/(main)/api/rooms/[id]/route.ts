
import { getRoomAdminToken } from "@/features/rooms/server/getRoomAdminToken";
import { RoomService } from "@/features/rooms/services/Room.service";
import { apiMutationResponse } from "@/lib/api-mutation-response";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";
import { roomWriteSchema } from "@/validations/room-write.schema";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const updateOptions = {
  fallbackData: null,
  successMessage: "Cập nhật phòng thành công!",
  errorCode: "ROOM_UPDATE_FAILED",
  errorMessage: "Không thể cập nhật phòng.",
};

const deleteOptions = {
  successMessage: "Xóa phòng thành công!",
  errorCode: "ROOM_DELETE_FAILED",
  errorMessage: "Không thể xóa phòng.",
};

function parseRoomId(id: string): number | null {
  const roomId = Number(id);

  return /^[1-9]\d*$/.test(id) && Number.isSafeInteger(roomId)
    ? roomId
    : null;
}

export async function GET(_request: Request, { params }: RouteContext) {
  return handleApiRoute(
    async () => {
      const { id } = await params;
      const roomId = parseRoomId(id);

      if (roomId === null) {
        return Fail("INVALID_ROOM_ID", "Mã phòng không hợp lệ.", 400);
      }

      const res = await RoomService.getById(roomId);
      const room = res?.content;

      if (
        typeof room !== "object" ||
        room === null ||
        Array.isArray(room) ||
        room.id !== roomId
      ) {
        return Fail(
          "INVALID_DATA",
          "Dữ liệu chi tiết phòng không hợp lệ.",
          502,
        );
      }

      return Ok(room);
    },
    {
      errorCode: "ROOM_DETAIL_FETCH_FAILED",
      errorMessage: "Không thể tải chi tiết phòng.",
    },
  );
}

export async function PUT(request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const { id } = await params;
    const roomId = parseRoomId(id);

    if (roomId === null) {
      return Fail("INVALID_ROOM_ID", "Mã phòng không hợp lệ.", 400);
    }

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
        result.error.issues[0]?.message || "Dữ liệu phòng không hợp lệ.",
        400,
      );
    }

    const res = await RoomService.update(roomId, result.data, admin.token);

    return apiMutationResponse(res, updateOptions);
  }, updateOptions);
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const { id } = await params;
    const roomId = parseRoomId(id);

    if (roomId === null) {
      return Fail("INVALID_ROOM_ID", "Mã phòng không hợp lệ.", 400);
    }

    const admin = await getRoomAdminToken();

    if (!admin.ok) {
      return admin.response;
    }

    const res = await RoomService.delete(roomId, admin.token);

    return apiMutationResponse(res, {
      ...deleteOptions,
      fallbackData: { id: roomId },
    });
  }, deleteOptions);
}