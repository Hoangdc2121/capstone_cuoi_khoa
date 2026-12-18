import { z } from "zod";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import { CommentService } from "@/features/rooms/services/Comment.service";
import { apiMutationResponse } from "@/lib/api-mutation-response";
import { Fail } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const updateSchema = z.object({
  noiDung: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập nội dung đánh giá.")
    .max(2000, "Nội dung đánh giá tối đa 2000 ký tự."),
  saoBinhLuan: z
    .number()
    .int()
    .min(1, "Vui lòng chọn số sao từ 1 đến 5.")
    .max(5, "Vui lòng chọn số sao từ 1 đến 5."),
});

const updateOptions = {
  errorCode: "REVIEW_UPDATE_FAILED",
  errorMessage: "Không thể cập nhật đánh giá.",
  successMessage: "Cập nhật đánh giá thành công.",
  fallbackData: null,
};

const deleteOptions = {
  errorCode: "REVIEW_DELETE_FAILED",
  errorMessage: "Không thể xóa đánh giá.",
  successMessage: "Xóa đánh giá thành công.",
};

function parseReviewId(id: string): number | null {
  if (!/^[1-9]\d*$/.test(id)) return null;

  const reviewId = Number(id);

  return Number.isSafeInteger(reviewId) ? reviewId : null;
}

export async function PUT(request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const auth = await requireAdminSession();

    if (!auth.ok) {
      return Fail(auth.code, auth.message, auth.status);
    }

    const { id } = await params;
    const reviewId = parseReviewId(id);

    if (reviewId === null) {
      return Fail("INVALID_REVIEW_ID", "Mã đánh giá không hợp lệ.", 400);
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

    const parsed = updateSchema.safeParse(payload);

    if (!parsed.success) {
      return Fail(
        "INVALID_REVIEW_INPUT",
        parsed.error.issues[0]?.message ?? "Dữ liệu đánh giá không hợp lệ.",
        400,
      );
    }

    const comments = await CommentService.getAll().catch(() => null);

    if (comments?.statusCode !== 200 || !Array.isArray(comments.content)) {
      return Fail("REVIEWS_LOAD_FAILED", "Không thể tải đánh giá.", 502);
    }

    const review = comments.content.find((item) => item.id === reviewId);

    if (!review) {
      return Fail(
        "REVIEW_NOT_FOUND",
        "Đánh giá không tồn tại hoặc đã bị xóa.",
        404,
      );
    }

    const result = await CommentService.update(
      reviewId,
      {
        maPhong: review.maPhong,
        maNguoiBinhLuan: review.maNguoiBinhLuan,
        ngayBinhLuan: review.ngayBinhLuan,
        noiDung: parsed.data.noiDung,
        saoBinhLuan: parsed.data.saoBinhLuan,
      },
      auth.token,
    );

    return apiMutationResponse(result, updateOptions);
  }, updateOptions);
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  return handleApiRoute(async () => {
    const auth = await requireAdminSession();

    if (!auth.ok) {
      return Fail(auth.code, auth.message, auth.status);
    }

    const { id } = await params;
    const reviewId = parseReviewId(id);

    if (reviewId === null) {
      return Fail("INVALID_REVIEW_ID", "Mã đánh giá không hợp lệ.", 400);
    }

    const result = await CommentService.delete(reviewId, auth.token);

    return apiMutationResponse(result, {
      ...deleteOptions,
      fallbackData: { id: reviewId },
    });
  }, deleteOptions);
}