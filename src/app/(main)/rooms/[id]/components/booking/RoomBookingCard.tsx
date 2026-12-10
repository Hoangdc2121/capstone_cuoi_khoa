"use client";

import { Select } from "antd";
import { ChevronDown, Star } from "lucide-react";
import { useId, useState, type Ref } from "react";

import AppDatePicker, {
  type DateRangeValue,
} from "@/components/common/AppDatePicker";
import useRoomAvailability from "@/features/booking/hooks/useRoomAvailability";
import useRoomBooking from "@/features/booking/hooks/useRoomBooking";
import getRoomBookingPrice from "@/features/rooms/hooks/getRoomBookingPrice";
import { formatMoney } from "@/lib/format-money";

import RoomBookingCardSkeleton from "./RoomBookingCardSkeleton";
import RoomBookingConfirmModal from "./RoomBookingConfirmModal";
import RoomBookingSummary from "./RoomBookingSummary";

type RoomBookingCardProps = {
  roomId: number;
  roomName: string;
  price: number;
  maxGuests: number;
  reviewStats?: {
    averageRating: number;
    ratingCount: number;
    reviewCount: number;
  };
  datePickerRef?: Ref<HTMLDivElement>;
};

export default function RoomBookingCard({
  roomId,
  roomName,
  price,
  maxGuests,
  reviewStats,
  datePickerRef,
}: RoomBookingCardProps) {
  const id = useId();
  const guestsId = `${id}-guests`;

  const [dates, setDates] = useState<DateRangeValue>({
    checkIn: "",
    checkOut: "",
  });
  const [guests, setGuests] = useState("1");

  const pricing = getRoomBookingPrice(price, dates);
  const { nights, total } = pricing;
  const hasDates = nights > 0;

  const {
    confirmOpen,
    submitting,
    bookingError,
    guestCount,
    canBook,
    openConfirmation,
    closeConfirmation,
    handleConfirmBooking,
  } = useRoomBooking({ roomId, maxGuests, dates, guests, hasDates });

  const { bookedRanges, availabilityError } = useRoomAvailability(roomId);
  const availabilityLoading = bookedRanges === undefined && !availabilityError;

  if (availabilityLoading) {
    return <RoomBookingCardSkeleton datePickerRef={datePickerRef} />;
  }

  const guestOptions = Array.from({ length: maxGuests }, (_, index) => {
    const count = index + 1;

    return {
      value: String(count),
      label: `${count} khách`,
    };
  });

  return (
    <section
      aria-label="Đặt phòng"
      className="rounded-2xl border border-border bg-card text-card-foreground shadow-xl shadow-foreground/5"
    >
      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2">
        <div className="min-w-0 p-4 sm:p-6">
          <p className="m-0! flex flex-wrap items-baseline gap-x-1.5 text-sm! text-muted-foreground!">
            <span className="font-heading text-2xl font-semibold tabular-nums text-card-foreground">
              {formatMoney(price, "USD")}
            </span>
            <span>/ đêm</span>
          </p>

          {reviewStats && (
            <p className="mb-0! mt-2! hidden items-start gap-1.5 text-xs! leading-5! text-muted-foreground! sm:flex">
              <Star size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>
                {reviewStats.ratingCount > 0
                  ? `${reviewStats.averageRating.toFixed(2).replace(".", ",")} · ${reviewStats.reviewCount} lượt đánh giá`
                  : "Chưa có đánh giá"}
              </span>
            </p>
          )}

          <div
            ref={datePickerRef}
            tabIndex={-1}
            role="group"
            aria-label="Ngày nhận và trả phòng"
            className="mt-4 scroll-mt-24 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:mt-5"
          >
            <AppDatePicker
              mode="range"
              label="Ngày nhận – trả phòng"
              placeholder="Chọn ngày lưu trú"
              value={dates}
              onChange={setDates}
              disablePastDates
              bookedRanges={bookedRanges}
              disabled={bookedRanges === undefined}
              error={availabilityError}
              className="w-full! min-w-0!"
            />
          </div>

          {hasDates && (
            <p className="mb-0! mt-2! text-xs! text-muted-foreground!">
              Số đêm:{" "}
              <span className="font-semibold text-primary">{nights}</span>
            </p>
          )}

          <div className="mt-4 sm:mt-5">
            <label
              htmlFor={guestsId}
              className="mb-2 block text-sm font-medium"
            >
              Số khách
            </label>

            <Select<string>
              id={guestsId}
              size="large"
              value={guests}
              onChange={setGuests}
              options={guestOptions}
              className="h-11! w-full min-w-0"
              suffixIcon={
                <ChevronDown
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="pointer-events-none text-muted-foreground"
                />
              }
            />

            <p className="mb-0! mt-2! text-xs! text-muted-foreground!">
              Tối đa {maxGuests} khách
            </p>
          </div>
        </div>

        <RoomBookingSummary
          price={price}
          pricing={pricing}
          canBook={canBook}
          submitting={submitting}
          onBook={openConfirmation}
        />
      </div>

      <RoomBookingConfirmModal
        open={confirmOpen}
        roomName={roomName}
        checkIn={dates.checkIn}
        checkOut={dates.checkOut}
        nights={nights}
        guests={guestCount}
        total={total}
        submitting={submitting}
        error={bookingError}
        onClose={closeConfirmation}
        onConfirm={handleConfirmBooking}
      />
    </section>
  );
}
