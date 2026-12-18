"use client";

import type { ReactNode } from "react";

import AdminErrorState from "@/components/layout/admin/AdminErrorState";

import useDeferredDashboardReviews from "../hooks/useDeferredDashboardReviews";
import type getDashboardData from "../server/getDashboardData";
import RecentReviews from "./recent-reviews/RecentReviews";
import RecentReviewsSkeleton from "./recent-reviews/skeleton/RecentReviewsSkeleton";
import DashboardStatisticsPanel from "./statistics/DashboardStatisticsPanel";

type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;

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
  const { reviewsRef, loading, averageRating, recentReviews, error, retry } =
    useDeferredDashboardReviews();

  return (
    <>
      <DashboardStatisticsPanel
        stats={{ ...stats, averageRating }}
        bookingActivity={bookingActivity}
        schedule={schedule}
        ratingLoading={loading}
      />

      {upcomingBookings}

      <div ref={reviewsRef} className="min-w-0">
        {loading ? (
          <RecentReviewsSkeleton />
        ) : recentReviews !== null ? (
          <RecentReviews reviews={recentReviews} />
        ) : (
          <AdminErrorState
            message={error.message}
            status={error.status}
            onRetry={retry}
          />
        )}
      </div>
    </>
  );
}
