"use client";

import AppSkeleton from "@/components/common/AppSkeleton";

type ManagedReviewsSkeletonProps = {
  resultsOnly?: boolean;
};

const tableGrid =
  "grid grid-cols-[108px_22%_21%_minmax(0,1fr)_84px_82px] items-start";

const headers = [
  { key: "date", width: "w-9" },
  { key: "reviewer", width: "w-24" },
  { key: "room", width: "w-12" },
  { key: "content", width: "w-16" },
  { key: "rating", width: "w-10" },
  { key: "actions", width: "w-12" },
];

export default function ManagedReviewsSkeleton({
  resultsOnly = false,
}: ManagedReviewsSkeletonProps) {
  return (
    <div role="status" className="grid min-w-0 gap-4">
      <span className="sr-only">Đang tải danh sách đánh giá…</span>

      {!resultsOnly && (
        <div
          aria-hidden="true"
          className="flex min-w-0 flex-col gap-2 border-b border-border pb-3 sm:pb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4"
        >
          <div className="grid w-full min-w-0 gap-2.5 sm:grid-cols-[minmax(0,24rem)_minmax(0,15rem)] sm:gap-3 lg:flex-1">
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
          </div>

          <AppSkeleton className="h-4! w-24! shrink-0 rounded-md! bg-muted!" />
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

            <div className="grid gap-1.5 border-t border-border pt-3">
              <AppSkeleton className="h-4! w-2/3! rounded-md! bg-muted!" />
              <AppSkeleton className="h-3! w-4/5! rounded-md! bg-muted!" />
            </div>

            <div className="flex items-center justify-between gap-2">
              <AppSkeleton className="h-3! w-20! rounded-md! bg-muted!" />
              <AppSkeleton className="h-6! w-12! rounded-md! bg-muted!" />
            </div>
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden min-w-0 items-start gap-4 lg:grid min-[1600px]:grid-cols-[minmax(0,1fr)_320px]"
      >
        <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="min-w-[860px] divide-y divide-border">
            <div className={`${tableGrid} bg-muted`}>
              {headers.map(({ key, width }, index) => (
                <div
                  key={key}
                  className={
                    index >= 4 ? "flex justify-center px-3 py-3" : "px-3 py-3"
                  }
                >
                  <AppSkeleton
                    className={`h-3! ${width} rounded-md! bg-accent!`}
                  />
                </div>
              ))}
            </div>

            {Array.from({ length: 10 }, (_, row) => (
              <div key={row} className={`${tableGrid} min-h-15 py-3`}>
                <div className="px-3">
                  <AppSkeleton className="h-3! w-20! rounded-md! bg-muted!" />
                </div>

                <div className="flex min-w-0 items-start gap-2.5 px-3">
                  <AppSkeleton className="size-8! shrink-0 rounded-full! bg-muted!" />

                  <div className="grid min-w-0 flex-1 gap-1.5">
                    <AppSkeleton className="h-4! w-28! max-w-full rounded-md! bg-muted!" />
                    <AppSkeleton className="h-3! w-36! max-w-full rounded-md! bg-muted!" />
                  </div>
                </div>

                <div className="grid min-w-0 gap-1.5 px-3">
                  <AppSkeleton className="h-4! w-4/5! rounded-md! bg-muted!" />
                  <AppSkeleton className="h-3! w-1/2! rounded-md! bg-muted!" />
                </div>

                <div className="px-3">
                  <AppSkeleton className="h-4! w-4/5! max-w-56 rounded-md! bg-muted!" />
                </div>

                <div className="flex justify-center px-3">
                  <AppSkeleton className="h-6! w-12! rounded-md! bg-muted!" />
                </div>

                <div className="flex justify-center px-3">
                  <AppSkeleton className="h-3! w-5! rounded-md! bg-muted!" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden min-w-0 gap-4 rounded-2xl border border-border bg-card p-4 min-[1600px]:grid">
          <div className="grid justify-items-center gap-2 border-b border-border pb-4">
            <AppSkeleton className="size-[72px]! rounded-full! bg-muted!" />
            <AppSkeleton className="h-4! w-24! rounded-md! bg-muted!" />
            <AppSkeleton className="h-3! w-36! rounded-md! bg-muted!" />
            <AppSkeleton className="h-3! w-24! rounded-md! bg-muted!" />
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="grid gap-2 px-4 py-3">
              <AppSkeleton className="h-3! w-16! rounded-md! bg-muted!" />
              <AppSkeleton className="h-4! w-4/5! rounded-md! bg-muted!" />
            </div>

            <AppSkeleton className="aspect-[16/9] h-auto! w-full! rounded-none! bg-muted!" />
          </div>

          <div className="grid gap-2 rounded-xl bg-muted/40 p-3">
            <AppSkeleton className="h-4! w-3/5! rounded-md! bg-muted!" />
            <AppSkeleton className="h-3! w-4/5! rounded-md! bg-muted!" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
            <AppSkeleton className="h-10! w-full! rounded-xl! bg-muted!" />
          </div>
        </div>
      </div>
    </div>
  );
}
