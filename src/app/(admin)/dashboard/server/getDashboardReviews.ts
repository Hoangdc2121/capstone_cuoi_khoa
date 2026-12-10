import "server-only";

import type { CommentType } from "@/features/rooms/types/comment.types";
import type { RoomType } from "@/features/rooms/types/room.types";
import type { UserProfileType } from "@/features/users/types/user.types";

import { getAdminToken, readList } from "./dashboardApi";

export function readDashboardReviews() {
    console.count("[Dashboard] GET /api/binh-luan");
  return readList<CommentType>("/api/binh-luan");
}

export function buildDashboardReviewData(
  reviews: CommentType[] | null,
  roomsById: ReadonlyMap<RoomType["id"], RoomType>,
  usersById: ReadonlyMap<UserProfileType["id"], UserProfileType>,
) {
  const validReviews = reviews?.filter(
    ({ saoBinhLuan }) =>
      Number.isFinite(saoBinhLuan) && saoBinhLuan >= 1 && saoBinhLuan <= 5,
  );

  const averageRating = validReviews?.length
    ? validReviews.reduce((sum, review) => sum + review.saoBinhLuan, 0) /
      validReviews.length
    : null;

  const recentReviews =
    validReviews
      ?.sort(
        (a, b) =>
          b.ngayBinhLuan.localeCompare(a.ngayBinhLuan) || b.id - a.id,
      )
      .slice(0, 5)
      .map((review) => {
        const user = usersById.get(review.maNguoiBinhLuan);
        const room = roomsById.get(review.maPhong);

        return {
          id: review.id,
          guestName: user?.name ?? `Khách #${review.maNguoiBinhLuan}`,
          guestAvatar: user?.avatar?.trim() || null,
          roomName: room?.tenPhong ?? `Phòng #${review.maPhong}`,
          rating: review.saoBinhLuan,
          comment: review.noiDung,
        };
      }) ?? null;

  return { averageRating, recentReviews };
}

export async function getDeferredDashboardReviews() {
  const token = await getAdminToken();

  if (!token) {
    return { averageRating: null, recentReviews: null };
  }

  const [reviews, rooms, users] = await Promise.all([
    readDashboardReviews(),
    readList<RoomType>("/api/phong-thue"),
    readList<UserProfileType>("/api/users", { token }),
  ]);

  return buildDashboardReviewData(
    reviews,
    new Map(rooms?.map((room) => [room.id, room] as const)),
    new Map(users?.map((user) => [user.id, user] as const)),
  );
}