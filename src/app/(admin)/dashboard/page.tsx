import BookingSchedule from "./components/booking-schedule/BookingSchedule";
import DashboardStatisticsPanel from "./components/statistics/DashboardStatisticsPanel";
import RecentBookings from "./components/recent-bookings/RecentBookings";
import RecentReviews from "./components/recent-reviews/RecentReviews";
import getDashboardData from "./server/getDashboardData";
import Container from "@/components/common/Container";

export default async function AdminDashboardPage() {
  const data = await getDashboardData();

  return (
    <Container className="grid min-w-0 gap-4 xl:gap-5">
      <DashboardStatisticsPanel
        stats={data.stats}
        bookingActivity={data.bookingActivity}
        schedule={<BookingSchedule schedule={data.bookingSchedule} />}
      />

      <RecentBookings bookings={data.upcomingBookings} />
      <RecentReviews reviews={data.recentReviews} />
    </Container>
  );
}
