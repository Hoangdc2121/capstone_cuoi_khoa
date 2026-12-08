import { Avatar } from "antd";
import { Star, UserRound } from "lucide-react";

import type getDashboardData from "../../server/getDashboardData";

type RecentReview = NonNullable<
  Awaited<ReturnType<typeof getDashboardData>>["recentReviews"]
>[number];

type RecentReviewItemProps = {
  review: RecentReview;
};

export default function RecentReviewItem({ review }: RecentReviewItemProps) {
  const { guestName, guestAvatar, roomName, rating, comment } = review;

  return (
    <li className="py-3 last:pb-0">
      <div className="flex items-start gap-3">
        <Avatar
          aria-hidden="true"
          size={40}
          src={guestAvatar ?? undefined}
          alt=""
          icon={<UserRound className="size-5" />}
          className="shrink-0 bg-muted! text-muted-foreground!"
        />

        <div className="min-w-0 flex-1">
          <p className="m-0! text-sm font-semibold [overflow-wrap:anywhere]">
            {guestName}
          </p>

          <p
            title={roomName}
            className="mb-0! mt-1! line-clamp-2 text-xs leading-snug text-muted-foreground"
          >
            {roomName}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-semibold text-accent-foreground">
          <Star aria-hidden="true" className="size-3.5" />
          <span aria-label={`${rating} trên 5 sao`}>{rating}/5</span>
        </span>
      </div>

      {comment && (
        <p className="mb-0! mt-2! line-clamp-2 text-sm leading-relaxed whitespace-pre-line text-muted-foreground [overflow-wrap:anywhere]">
          {comment}
        </p>
      )}
    </li>
  );
}
