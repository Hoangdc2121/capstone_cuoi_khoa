import type { RoomBookingPrice } from "@/features/rooms/hooks/getRoomBookingPrice";
import { formatMoney } from "@/lib/format-money";

type AdminBookingPriceSummaryProps = {
  hasRoom: boolean;
  nightlyPrice: number | null;
  bookingPrice: RoomBookingPrice | null;
};

export default function AdminBookingPriceSummary({
  hasRoom,
  nightlyPrice,
  bookingPrice,
}: AdminBookingPriceSummaryProps) {
  const estimate =
    bookingPrice && bookingPrice.nights > 0 ? bookingPrice : null;

  return (
    <section className="min-w-0 rounded-xl border border-border bg-card p-3 text-card-foreground sm:rounded-2xl sm:p-5">
      <h3 className="m-0! font-heading text-base! font-semibold! leading-6!">
        Chi phí lưu trú
      </h3>

      {nightlyPrice === null ? (
        <p className="mb-0! mt-2! text-sm! leading-5! text-muted-foreground!">
          {hasRoom
            ? "Phòng này chưa có thông tin giá."
            : "Chọn phòng để xem giá mỗi đêm."}
        </p>
      ) : estimate ? (
        <>
          <dl className="m-0 mt-3 grid gap-2.5 text-sm leading-5 sm:gap-3">
            <div className="flex items-start justify-between gap-3">
              <dt className="min-w-0 text-muted-foreground">
                {formatMoney(nightlyPrice, "USD")} × {estimate.nights} đêm
              </dt>
              <dd className="m-0 shrink-0 text-right font-medium tabular-nums">
                {formatMoney(estimate.subtotal, "USD")}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="min-w-0 text-muted-foreground">
                Phí dọn dẹp
                <span className="block text-xs leading-4">
                  Một lần mỗi kỳ lưu trú
                </span>
              </dt>
              <dd className="m-0 shrink-0 text-right font-medium tabular-nums">
                {formatMoney(estimate.cleaningFee, "USD")}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-3">
              <dt className="min-w-0 text-muted-foreground">
                Phí dịch vụ
                <span className="block text-xs leading-4">5% tiền phòng</span>
              </dt>
              <dd className="m-0 shrink-0 text-right font-medium tabular-nums">
                {formatMoney(estimate.serviceFee, "USD")}
              </dd>
            </div>

            {estimate.discount > 0 && (
              <div className="flex items-start justify-between gap-3 text-accent-foreground">
                <dt className="min-w-0">Giảm giá theo tuần</dt>
                <dd className="m-0 shrink-0 text-right font-medium tabular-nums">
                  {formatMoney(-estimate.discount, "USD")}
                </dd>
              </div>
            )}

            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-border pt-3">
              <dt className="font-semibold">Tổng tiền dự kiến</dt>
              <dd className="m-0 ml-auto text-right font-heading text-lg font-semibold tabular-nums sm:text-xl">
                {formatMoney(estimate.total, "USD")}
              </dd>
            </div>
          </dl>

          {estimate.discount === 0 && (
            <p className="mb-0! mt-3! rounded-lg bg-accent px-2.5 py-2 text-xs! leading-5! text-accent-foreground!">
              Lưu trú từ 7 đêm để được giảm 10% tiền phòng.
            </p>
          )}
        </>
      ) : (
        <>
          <dl className="m-0 mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
            <dt className="text-muted-foreground">Giá mỗi đêm</dt>
            <dd className="m-0 ml-auto font-semibold tabular-nums">
              {formatMoney(nightlyPrice, "USD")}
            </dd>
          </dl>

          <p className="mb-0! mt-2! text-xs! leading-5! text-muted-foreground!">
            Chọn ngày nhận và trả phòng để tính tổng.
          </p>
        </>
      )}
    </section>
  );
}
