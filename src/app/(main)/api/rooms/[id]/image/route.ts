import { getRoomAdminToken } from "@/features/rooms/server/getRoomAdminToken";
import { RoomService } from "@/features/rooms/services/Room.service";
import { apiMutationResponse } from "@/lib/api-mutation-response";
import { Fail } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const MAX_ROOM_IMAGE_SIZE = 1_000_000;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const uploadOptions = {
  fallbackData: null,
  successMessage: "Tải ảnh phòng thành công!",
  errorCode: "ROOM_IMAGE_UPLOAD_FAILED",
  errorMessage: "Không thể tải ảnh phòng. Vui lòng thử lại.",
};

export async function POST(request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const { id } = await params;
    const roomId = Number(id);

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(roomId)) {
      return Fail("INVALID_ROOM_ID", "Mã phòng không hợp lệ.", 400);
    }

    const admin = await getRoomAdminToken();

    if (!admin.ok) {
      return admin.response;
    }

    const formData = await request.formData().catch(() => null);

    if (!formData) {
      return Fail("INVALID_FORM_DATA", "Dữ liệu tải ảnh không hợp lệ.", 400);
    }

    const file = formData.get("formFile");

    if (!(file instanceof File) || file.size === 0) {
      return Fail("ROOM_IMAGE_REQUIRED", "Vui lòng chọn ảnh phòng.", 400);
    }

    if (file.size >= MAX_ROOM_IMAGE_SIZE) {
      return Fail(
        "ROOM_IMAGE_TOO_LARGE",
        "Vui lòng chọn ảnh phòng có dung lượng dưới 1 MB.",
        413,
      );
    }

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      return Fail(
        "UNSUPPORTED_ROOM_IMAGE_TYPE",
        "Vui lòng chọn ảnh JPG, PNG hoặc WebP.",
        415,
      );
    }

    const result = await RoomService.uploadImage(roomId, file, admin.token);

    return apiMutationResponse(result, uploadOptions);
  }, uploadOptions);
}