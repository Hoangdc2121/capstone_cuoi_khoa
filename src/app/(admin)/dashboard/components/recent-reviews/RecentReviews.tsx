"use client";

import { Empty } from "antd";
import { ChevronRight } from "lucide-react";

import AnimatedArrowLink from "@/components/common/AnimatedArrowLink";

import type getDashboardData from "../../server/getDashboardData";
import RecentReviewItem from "./RecentReviewItem";

type RecentReviewsProps = {
  reviews: Awaited<ReturnType<typeof getDashboardData>>["recentReviews"];
};

export default function RecentReviews({ reviews }: RecentReviewsProps) {
  return (
    <section
      aria-labelledby="recent-reviews-title"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5"
    >
      <h2
        id="recent-reviews-title"
        className="m-0! font-heading text-lg! font-semibold!"
      >
        Đánh giá gần đây
      </h2>

      {reviews === null ? (
        <p role="alert" className="mb-0 mt-3 text-sm text-destructive">
          Chưa lấy được danh sách đánh giá.
        </p>
      ) : reviews.length > 0 ? (
        <ul className="m-0 mt-2 list-none divide-y divide-border p-0">
          {reviews.map((review) => (
            <RecentReviewItem key={review.id} review={review} />
          ))}
        </ul>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-sm text-muted-foreground">
              Chưa có đánh giá nào.
            </span>
          }
          className="mx-0! mt-4! mb-0!"
        />
      )}

      <AnimatedArrowLink
        href="/admin/reviews"
        icon={<ChevronRight className="size-4" />}
        className="mt-3 w-full justify-between border-t border-border pt-3"
      >
        Xem tất cả đánh giá
      </AnimatedArrowLink>
    </section>
  );
}
