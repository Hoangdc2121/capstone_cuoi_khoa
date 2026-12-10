"use client";

import AppButton from "@/components/common/AppButton";
import type useRoomReviewsSection from "@/features/rooms/hooks/useRoomReviewsSection";

import RoomHostCard from "../host/RoomHostCard";
import RoomReviewFormSkeleton from "./skeletons/RoomReviewFormSkeleton";
import RoomReviews from "./RoomReviews";
import RoomReviewsListSkeleton from "./skeletons/RoomReviewsListSkeleton";
import RoomReviewSummary from "./RoomReviewSummary";

type RoomReviewsSectionProps = {
  description?: string | null;
  reviews: ReturnType<typeof useRoomReviewsSection>;
};

export default function RoomReviewsSection({
  description,
  reviews,
}: RoomReviewsSectionProps) {
  const {
    ref,
    comments,
    sortedComments,
    loading,
    error,
    retry,
    showReviews,
    handleSubmitReview,
  } = reviews;

  const summaryLoading = !error && (loading || !showReviews);
  const showSummary = summaryLoading || showReviews;

  return (
    <>
      <div ref={ref} className="min-h-48">
        {error && (
          <div className="mt-10 rounded-2xl border border-border bg-card p-5">
            <p
              role="alert"
              className="m-0! text-sm! leading-6! text-destructive!"
            >
              {error}
            </p>

            <AppButton htmlType="button" onClick={retry} className="mt-4!">
              Thử lại
            </AppButton>
          </div>
        )}

        {showSummary && (
          <RoomReviewSummary comments={comments} loading={summaryLoading} />
        )}

        {showReviews ? (
          <RoomReviews
            comments={sortedComments}
            onSubmitReview={handleSubmitReview}
          />
        ) : summaryLoading ? (
          <>
            <RoomReviewsListSkeleton />
            <RoomReviewFormSkeleton />
          </>
        ) : null}
      </div>

      <RoomHostCard description={description} comments={comments} />
    </>
  );
}
