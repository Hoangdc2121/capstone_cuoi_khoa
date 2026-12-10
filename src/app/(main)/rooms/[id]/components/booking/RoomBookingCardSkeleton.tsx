import type { Ref } from "react";

import AppSkeleton from "@/components/common/AppSkeleton";

type RoomBookingCardSkeletonProps = {
  datePickerRef?: Ref<HTMLDivElement>;
};

const bar = "rounded-md bg-muted!";
const field = "h-11 w-full rounded-xl bg-muted!";

export default function RoomBookingCardSkeleton({
  datePickerRef,
}: RoomBookingCardSkeletonProps) {
  return (
    <div
      ref={datePickerRef}
      tabIndex={-1}
      role="status"
      className="scroll-mt-24 rounded-2xl border border-border bg-card shadow-xl shadow-foreground/5"
    >
      <span className="sr-only">Đang tải thông tin đặt phòng…</span>

      <div
        aria-hidden="true"
        className="grid min-w-0 grid-cols-1 sm:grid-cols-2"
      >
        <div className="min-w-0 p-4 sm:p-6">
          <AppSkeleton className={`${bar} h-7 w-32 max-w-full`} />
          <AppSkeleton
            className={`${bar} mt-2 hidden h-4 w-40 max-w-full sm:block`}
          />

          <div className="mt-4 space-y-2 sm:mt-5">
            <AppSkeleton className={`${bar} h-5 w-44 max-w-full`} />
            <AppSkeleton className={field} />
          </div>

          <div className="mt-4 space-y-2 sm:mt-5">
            <AppSkeleton className={`${bar} h-5 w-20`} />
            <AppSkeleton className={field} />
            <AppSkeleton className={`${bar} h-4 w-24`} />
          </div>
        </div>

        <div className="flex min-h-56 min-w-0 flex-col border-t border-border p-4 sm:border-t-0 sm:border-l sm:p-6">
          <AppSkeleton className={`${bar} h-5 w-32 max-w-full`} />

          <div className="flex flex-1 flex-col items-center justify-center gap-3 py-5">
            <AppSkeleton className="h-8 w-12 rounded-lg bg-muted!" />
            <AppSkeleton className={`${bar} h-4 w-4/5 max-w-sm`} />
          </div>

          <AppSkeleton className="h-12 w-full rounded-xl bg-muted!" />
        </div>
      </div>
    </div>
  );
}
