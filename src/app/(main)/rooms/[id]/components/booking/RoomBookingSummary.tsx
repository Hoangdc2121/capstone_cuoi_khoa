import { ChevronDown } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatPrice } from "@/features/rooms/hooks/getRoomBookingPrice";
import type getRoomBookingPrice from "@/features/rooms/hooks/getRoomBookingPrice";

import RoomBookingPriceBreakdown from "./RoomBookingPriceBreakdown";
import { Collapse, Empty } from "antd";

type RoomBookingSummaryProps = {
  price: number;
  pricing: ReturnType<typeof getRoomBookingPrice>;
  canBook: boolean;
  submitting: boolean;
  onBook: () => void;
};

export default function RoomBookingSummary({
  price,
  pricing,
  canBook,
  submitting,
  onBook,
}: RoomBookingSummaryProps) {
  const hasDates = pricing.nights > 0;

  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-b-2xl border-t border-border bg-muted/30 p-4 sm:rounded-bl-none sm:rounded-tr-2xl sm:border-l sm:border-t-0 sm:p-6">
      <div className="hidden sm:block">
        <h3 className="m-0! text-sm! font-semibold! text-card-foreground!">
          Chi phí lưu trú
        </h3>

        {hasDates && (
          <RoomBookingPriceBreakdown price={price} pricing={pricing} />
        )}
      </div>

      <div className="sm:mt-auto">
        <div
          role="status"
          aria-atomic="true"
          className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
        >
          {hasDates ? (
            <>
              <span className="text-sm font-semibold">Tổng tiền dự kiến</span>
              <span className="font-heading text-xl font-semibold tabular-nums sm:text-2xl">
                {formatPrice(pricing.total)}{" "}
                <span className="text-sm font-medium">USD</span>
              </span>
            </>
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="block text-sm leading-6 text-muted-foreground">
                  Chọn ngày nhận và trả phòng để xem tổng tiền dự kiến.
                </span>
              }
              styles={{ image: { height: 36, marginBlockEnd: 8 } }}
              className="m-0! w-full py-2"
            />
          )}
        </div>

        {hasDates && (
          <div className="mt-2 sm:hidden">
            <Collapse
              ghost
              size="small"
              items={[
                {
                  key: "price-breakdown",
                  label: "Xem chi tiết giá",
                  children: (
                    <RoomBookingPriceBreakdown
                      price={price}
                      pricing={pricing}
                    />
                  ),
                },
              ]}
            />
          </div>
        )}

        <AppButton
          type="primary"
          htmlType="button"
          aria-haspopup="dialog"
          disabled={!canBook || submitting}
          onClick={onBook}
          className="mt-4! h-12! w-full! rounded-xl! font-semibold!"
        >
          Đặt phòng
        </AppButton>
      </div>
    </div>
  );
}
