import { z } from "zod";

import { getAdminBookingGuestAvatars } from "@/app/(admin)/ManagedBooking/server/adminBookingActions";
import type { ManagedCommentsPage } from "@/app/(admin)/ManagedReview/type/managed-comment.types";

import { CommentService } from "@/features/rooms/services/Comment.service";
import { RoomService } from "@/features/rooms/services/Room.service";
import { UserService } from "@/features/users/services/user.service";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";
import requireAdminSession from "../../server/requireAdminSession";

const PAGE_SIZE = 10;

const positiveId = z
  .string()
  .regex(/^[1-9]\d*$/)
  .transform(Number)
  .pipe(z.number().int().positive());

const querySchema = z.object({
  pageIndex: positiveId,
  keyword: z.string().trim(),
  roomId: positiveId.optional(),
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
      const auth = await requireAdminSession();

      if (!auth.ok) {
        return Fail(auth.code, auth.message, auth.status);
      }

      const { searchParams } = new URL(request.url);
      const parsed = querySchema.safeParse({
        pageIndex: searchParams.get("pageIndex") ?? "1",
        keyword: searchParams.get("keyword") ?? "",
        roomId: searchParams.get("roomId") ?? undefined,
      });

      if (!parsed.success) {
        return Fail(
          "INVALID_REVIEW_QUERY",
          "Bộ lọc hoặc số trang không hợp lệ.",
          400,
        );
      }

      const [commentResult, roomResult, userResult] = await Promise.all([
        CommentService.getAll().catch(() => null),
        RoomService.getAll().catch(() => null),
        UserService.getAll().catch(() => null),
      ]);

      if (
        commentResult?.statusCode !== 200 ||
        !Array.isArray(commentResult.content)
      ) {
        return Fail(
          "REVIEWS_LOAD_FAILED",
          "Không thể tải danh sách đánh giá. Vui lòng thử lại.",
          502,
        );
      }

      const rooms = Array.isArray(roomResult?.content) ? roomResult.content : [];
      const users = Array.isArray(userResult?.content) ? userResult.content : [];

      const roomsById = new Map(rooms.map((room) => [room.id, room]));
      const reviewers = new Map(users.map((user) => [user.id, user]));

      const reviews = commentResult.content.map((comment) => {
        const {
          id,
          maPhong,
          maNguoiBinhLuan,
          ngayBinhLuan,
          noiDung,
          saoBinhLuan,
        } = comment;

        const room = roomsById.get(maPhong);
        const reviewer = reviewers.get(maNguoiBinhLuan);

        return {
          id,
          maPhong,
          maNguoiBinhLuan,
          ngayBinhLuan,
          noiDung,
          saoBinhLuan,
          roomName: room?.tenPhong || `Phòng #${maPhong}`,
          roomImage: room?.hinhAnh?.trim() || null,
          reviewerName: reviewer?.name || `Người dùng #${maNguoiBinhLuan}`,
          reviewerEmail: reviewer?.email?.trim() || null,
          reviewerAvatar: reviewer?.avatar?.trim() || null,
        };
      });

      const roomOptions = Array.from(
        new Map(reviews.map(({ maPhong, roomName }) => [maPhong, roomName])),
        ([value, label]) => ({ value, label }),
      ).sort((a, b) => a.label.localeCompare(b.label, "vi"));

      const { pageIndex, keyword, roomId } = parsed.data;
      const searchTerm = normalizeSearch(keyword);

      const matching = reviews
        .filter((review) => {
          if (roomId !== undefined && review.maPhong !== roomId) {
            return false;
          }

          if (!searchTerm) return true;

          return [review.reviewerName, review.roomName, review.noiDung].some(
            (value) => normalizeSearch(value).includes(searchTerm),
          );
        })
        .sort(
          (a, b) =>
            Date.parse(b.ngayBinhLuan) - Date.parse(a.ngayBinhLuan) ||
            b.id - a.id,
        );

      const total = matching.length;
      const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
      const page = Math.min(pageIndex, lastPage);
      const start = (page - 1) * PAGE_SIZE;
      const pageItems = matching.slice(start, start + PAGE_SIZE);

      const missingReviewerIds = [
        ...new Set(
          pageItems
            .filter((review) => !review.reviewerAvatar)
            .map((review) => review.maNguoiBinhLuan),
        ),
      ];

      const avatarEntries =
        missingReviewerIds.length > 0
          ? await getAdminBookingGuestAvatars(missingReviewerIds).catch(() => [])
          : [];

      const avatarsByUserId = new Map<number, string | null>(avatarEntries);

      const data: ManagedCommentsPage = {
        items: pageItems.map((review) => ({
          ...review,
          reviewerAvatar:
            review.reviewerAvatar ||
            avatarsByUserId.get(review.maNguoiBinhLuan)?.trim() ||
            null,
        })),
        total,
        page,
        pageSize: PAGE_SIZE,
        roomOptions,
      };

      return Ok(data, {
        headers: { "Cache-Control": "private, no-store" },
      });
    },
    {
      errorCode: "REVIEWS_LOAD_FAILED",
      errorMessage: "Không thể tải danh sách đánh giá. Vui lòng thử lại.",
    },
  );
}