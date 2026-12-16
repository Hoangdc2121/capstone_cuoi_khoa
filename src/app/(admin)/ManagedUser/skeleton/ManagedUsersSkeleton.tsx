"use client";

import AppSkeleton from "@/components/common/AppSkeleton";

type ManagedUsersSkeletonProps = {
  resultsOnly?: boolean;
};

const tableGrid = "grid grid-cols-[44%_24%_20%_12%] items-center";
const headerWidths = ["w-24", "w-24", "w-12", "w-14"];

export default function ManagedUsersSkeleton({
  resultsOnly = false,
}: ManagedUsersSkeletonProps) {
  return (
    <div role="status" className="grid min-w-0 gap-4">
      <span className="sr-only">Đang tải danh sách người dùng…</span>

      {!resultsOnly && (
        <div
          aria-hidden="true"
          className="flex min-w-0 flex-col gap-2 border-b border-border pb-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
        >
          <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_10rem] lg:max-w-lg lg:flex-1">
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
          </div>

          <div className="flex min-w-0 flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
            <AppSkeleton className="order-last h-4! w-24! rounded-md! bg-muted! lg:order-none" />
            <AppSkeleton className="h-11! w-full! rounded-xl! bg-muted! lg:w-40!" />
          </div>
        </div>
      )}

      <div aria-hidden="true" className="grid min-w-0 gap-2.5 lg:hidden">
        {Array.from({ length: 4 }, (_, row) => (
          <div
            key={row}
            className="grid min-w-0 gap-3 rounded-xl border border-border bg-card p-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <AppSkeleton className="size-9! shrink-0 rounded-full! bg-muted!" />

              <div className="grid min-w-0 flex-1 gap-1.5">
                <AppSkeleton className="h-4! w-32! max-w-full rounded-md! bg-muted!" />
                <AppSkeleton className="h-3! w-40! max-w-full rounded-md! bg-muted!" />
              </div>

              <AppSkeleton className="size-11! shrink-0 rounded-lg! bg-muted!" />
            </div>

            <div className="flex items-center justify-between gap-2">
              <AppSkeleton className="h-3! w-24! rounded-md! bg-muted!" />
              <AppSkeleton className="h-5! w-20! rounded-full! bg-muted!" />
            </div>
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden min-w-0 overflow-hidden rounded-2xl border border-border bg-card lg:block"
      >
        <div className="min-w-[720px] divide-y divide-border">
          <div className={`${tableGrid} bg-muted`}>
            {headerWidths.map((width, index) => (
              <div key={index} className="px-4 py-3 last:text-center">
                <AppSkeleton
                  className={`h-3! ${width} rounded-md! bg-accent!`}
                />
              </div>
            ))}
          </div>

          {Array.from({ length: 10 }, (_, row) => (
            <div key={row} className={`${tableGrid} min-h-15`}>
              <div className="flex min-w-0 items-center gap-3 px-4 py-2">
                <AppSkeleton className="size-9! shrink-0 rounded-full! bg-muted!" />

                <div className="grid min-w-0 flex-1 gap-1.5">
                  <AppSkeleton className="h-4! w-28! max-w-full rounded-md! bg-muted!" />
                  <AppSkeleton className="h-3! w-36! max-w-full rounded-md! bg-muted!" />
                </div>
              </div>

              <div className="px-4">
                <AppSkeleton className="h-4! w-24! rounded-md! bg-muted!" />
              </div>

              <div className="px-4">
                <AppSkeleton className="h-5! w-20! rounded-full! bg-muted!" />
              </div>

              <div className="flex justify-center px-4">
                <AppSkeleton className="h-3! w-5! rounded-md! bg-muted!" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
