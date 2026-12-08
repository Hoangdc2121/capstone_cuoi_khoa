import { Empty } from "antd";
import { ArrowRight } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import type { BookingType } from "@/features/booking/types/booking.types";
import type { RoomType } from "@/features/rooms/types/room.types";

import TripCard from "./TripCard";
import TripsGridSkeleton from "./TripsGridSkeleton";

type TripsGridProps = {
  title: string;
  bookings: readonly BookingType[];
  roomsById: ReadonlyMap<number, RoomType | null | undefined>;
  loading?: boolean;
  onEdit?: (booking: BookingType) => void;
  onDelete?: (booking: BookingType) => void;
};

export default function TripsGrid({
  title,
  bookings,
  roomsById,
  loading = false,
  onEdit,
  onDelete,
}: TripsGridProps) {
  const tripCount = bookings.length;

  const gridLayout =
    tripCount === 1
      ? "max-w-lg"
      : tripCount === 2
        ? "max-w-5xl sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="trips-results"
      aria-label={`Chuyến đi ${title.toLocaleLowerCase("vi-VN")}`}
      className="min-w-0 scroll-mt-24"
    >
      {loading ? (
        <TripsGridSkeleton
          showEdit={Boolean(onEdit)}
          showDelete={Boolean(onDelete)}
        />
      ) : (
        <>
          <p className="m-0! text-sm! text-muted-foreground!">
            {tripCount} chuyến đi
          </p>

          {tripCount === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-sm leading-6 text-muted-foreground">
                  Bạn chưa có chuyến đi trong mục này.
                </span>
              }
              className="mx-0! mt-5! mb-0! rounded-2xl border border-border bg-card px-4 py-8 sm:py-10"
            >
              <AppButton href="/explore">
                Khám phá chỗ ở
                <ArrowRight size={16} aria-hidden="true" />
              </AppButton>
            </Empty>
          ) : (
            <ul
              className={`mx-auto mt-5 mb-0 grid w-full list-none grid-cols-1 gap-5 p-0 sm:gap-6 ${gridLayout}`}
            >
              {bookings.map((booking) => (
                <TripCard
                  key={booking.id}
                  booking={booking}
                  room={roomsById.get(booking.maPhong)}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
