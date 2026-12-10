"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import type getDashboardData from "../server/getDashboardData";
import getDashboardReviewsAction from "../server/getDashboardReviewsAction";
import RecentReviews from "./recent-reviews/RecentReviews";

import DashboardStatisticsPanel from "./statistics/DashboardStatisticsPanel";
import RecentReviewsSkeleton from "./recent-reviews/skeleton/RecentReviewsSkeleton";

type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;
type ReviewData = Awaited<ReturnType<typeof getDashboardReviewsAction>>;

type DashboardDeferredContentProps = Pick<
  DashboardData,
  "stats" | "bookingActivity"
> & {
  schedule: ReactNode;
  upcomingBookings: ReactNode;
};

export default function DashboardDeferredContent({
  stats,
  bookingActivity,
  schedule,
  upcomingBookings,
}: DashboardDeferredContentProps) {
  const reviewsRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<Promise<ReviewData> | null>(null);
  const [reviewData, setReviewData] = useState<ReviewData>();

  const shouldLoadReviews = useIntersectionObserver(reviewsRef, {
    rootMargin: "0px 0px 200px 0px",
    threshold: 0,
    once: true,
  });

  useEffect(() => {
    if (!shouldLoadReviews) return;

    let active = true;

    requestRef.current ??= getDashboardReviewsAction().catch(() => ({
      averageRating: null,
      recentReviews: null,
    }));

    void requestRef.current.then((data) => {
      if (active) {
        setReviewData(data);
      }
    });

    return () => {
      active = false;
    };
  }, [shouldLoadReviews]);

  return (
    <>
      <DashboardStatisticsPanel
        stats={{
          ...stats,
          averageRating: reviewData?.averageRating ?? null,
        }}
        bookingActivity={bookingActivity}
        schedule={schedule}
        ratingLoading={reviewData === undefined}
      />

      {upcomingBookings}

      <div ref={reviewsRef} className="min-w-0">
        {reviewData === undefined ? (
          <RecentReviewsSkeleton />
        ) : (
          <RecentReviews reviews={reviewData.recentReviews} />
        )}
      </div>
    </>
  );
}
