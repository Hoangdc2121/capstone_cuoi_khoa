import { Suspense } from "react";

import Container from "@/components/common/Container";

import DashboardReveal from "./components/DashboardReveal";
import BookingSchedule from "./components/booking-schedule/BookingSchedule";
import BookingScheduleSkeleton from "./components/booking-schedule/skeleton/BookingScheduleSkeleton";
import RecentBookings from "./components/recent-bookings/RecentBookings";
import RecentBookingsSkeleton from "./components/recent-bookings/skeleton/RecentBookingsSkeleton";
import RecentReviews from "./components/recent-reviews/RecentReviews";
import RecentReviewsSkeleton from "./components/recent-reviews/skeleton/RecentReviewsSkeleton";
import DashboardStatisticsPanel from "./components/statistics/DashboardStatisticsPanel";
import BookingActivityChartSkeleton from "./components/statistics/skeleton/BookingActivityChartSkeleton";
import DashboardStatsSkeleton from "./components/statistics/skeleton/DashboardStatsSkeleton";
import getDashboardData from "./server/getDashboardData";

async function DashboardContent() {
  const data = await getDashboardData();

  return (
    <>
      <DashboardStatisticsPanel
        stats={data.stats}
        bookingActivity={data.bookingActivity}
        schedule={<BookingSchedule schedule={data.bookingSchedule} />}
      />

      <DashboardReveal
        animation="up"
        from={{ opacity: 0, y: 16 }}
        duration={0.6}
      >
        <RecentBookings bookings={data.upcomingBookings} />
      </DashboardReveal>

      <DashboardReveal>
        <RecentReviews reviews={data.recentReviews} />
      </DashboardReveal>
    </>
  );
}

export default function AdminDashboardPage() {
  return (
    <Container className="grid min-w-0 gap-4 xl:gap-5">
      <Suspense
        fallback={
          <>
            <DashboardStatsSkeleton />

            <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:items-stretch xl:gap-5">
              <BookingActivityChartSkeleton />
              <BookingScheduleSkeleton />
            </div>

            <RecentBookingsSkeleton />
            <RecentReviewsSkeleton />
          </>
        }
      >
        <DashboardContent />
      </Suspense>
    </Container>
  );
}
