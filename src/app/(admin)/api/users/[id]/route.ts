import { getAdminBookingToken } from "@/app/(admin)/ManagedBooking/server/loadAdminBookings";
import { UserService } from "@/features/users/services/user.service";
import { apiMutationResponse } from "@/lib/api-mutation-response";
import { Fail } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";
import { updateManagedUserSchema } from "@/validations/managed-user.schema";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const updateOptions = {
  successMessage: "Cập nhật người dùng thành công!",
  errorCode: "USER_UPDATE_FAILED",
  errorMessage: "Không thể cập nhật người dùng.",
};

const deleteOptions = {
  successMessage: "Xóa người dùng thành công!",
  errorCode: "USER_DELETE_FAILED",
  errorMessage: "Không thể xóa người dùng.",
};

function parseUserId(id: string): number | null {
  const userId = Number(id);

  return /^[1-9]\d*$/.test(id) && Number.isSafeInteger(userId)
    ? userId
    : null;
}

function respondToMutation(
  result: { statusCode?: number } | null | undefined,
  userId: number,
  options: typeof updateOptions,
) {
  const statusCode = result?.statusCode;

  if (
    typeof statusCode !== "number" ||
    !Number.isInteger(statusCode) ||
    statusCode < 200 ||
    (statusCode >= 300 && statusCode < 400) ||
    statusCode > 599
  ) {
    return Fail(options.errorCode, options.errorMessage, 502);
  }

  return apiMutationResponse(
    { statusCode },
    { ...options, fallbackData: { id: userId } },
  );
}

export async function PUT(request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const { id } = await params;
    const userId = parseUserId(id);

    if (userId === null) {
      return Fail("INVALID_USER_ID", "Mã người dùng không hợp lệ.", 400);
    }

    if (!(await getAdminBookingToken())) {
      return Fail("FORBIDDEN", "Bạn không có quyền sửa người dùng.", 403);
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

    const parsed = updateManagedUserSchema.safeParse(payload);

    if (!parsed.success) {
      return Fail(
        "INVALID_INPUT",
        parsed.error.issues[0]?.message ?? "Dữ liệu người dùng không hợp lệ.",
        400,
      );
    }

    const result = await UserService.updateUser(userId, parsed.data);

    return respondToMutation(result, userId, updateOptions);
  }, updateOptions);
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const { id } = await params;
    const userId = parseUserId(id);

    if (userId === null) {
      return Fail("INVALID_USER_ID", "Mã người dùng không hợp lệ.", 400);
    }

    if (!(await getAdminBookingToken())) {
      return Fail("FORBIDDEN", "Bạn không có quyền xóa người dùng.", 403);
    }

    const result = await UserService.deleteById(userId);

    return respondToMutation(result, userId, deleteOptions);
  }, deleteOptions);
}