import AppSkeleton from "@/components/common/AppSkeleton";

const tableGrid =
  "grid min-w-[995px] grid-cols-[100px_190px_minmax(260px,1fr)_120px_120px_95px_110px] items-center";

const headerWidths = ["w-12", "w-16", "w-12", "w-16", "w-14", "w-12", "w-14"];

type AdminBookingsSkeletonProps = {
  resultsOnly?: boolean;
};

export default function AdminBookingsSkeleton({
  resultsOnly = false,
}: AdminBookingsSkeletonProps) {
  return (
    <div role="status" className="min-w-0">
      <span className="sr-only">Đang tải danh sách đặt phòng…</span>

      <div
        aria-hidden="true"
        className="grid min-w-0 grid-cols-1 gap-3 sm:gap-5"
      >
        {!resultsOnly && (
          <div className="grid min-w-0 gap-2.5 border-b border-border pb-3 sm:grid-cols-[minmax(0,24rem)_auto] sm:items-center sm:justify-between sm:gap-3 sm:pb-4">
            <AppSkeleton className="h-10 w-full rounded-xl bg-muted" />
            <AppSkeleton className="h-11 w-full rounded-xl bg-muted sm:w-32" />
          </div>
        )}

        <div
          className={
            resultsOnly
              ? "min-w-0"
              : "grid min-w-0 grid-cols-1 gap-3 lg:gap-4 lg:rounded-2xl lg:border lg:border-border lg:bg-card lg:p-5"
          }
        >
          {!resultsOnly && (
            <div className="grid w-full grid-cols-3 gap-1 rounded-xl bg-muted p-1 lg:w-fit">
              {["all", "upcoming", "schedule"].map((tab) => (
                <AppSkeleton
                  key={tab}
                  className="h-7 w-full rounded-lg bg-accent lg:w-16"
                />
              ))}
            </div>
          )}

          <div className="grid min-w-0 gap-2.5 lg:hidden">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="min-w-0 rounded-xl border border-border bg-card px-3 pt-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <AppSkeleton className="h-4 w-3/5 rounded bg-muted" />
                  <AppSkeleton className="h-3 w-12 shrink-0 rounded bg-muted" />
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <AppSkeleton className="size-7 shrink-0 rounded-full bg-muted" />

                  <div className="grid min-w-0 flex-1 gap-1">
                    <AppSkeleton className="h-3 w-24 max-w-full rounded bg-muted" />
                    <AppSkeleton className="h-3 w-16 max-w-full rounded bg-muted" />
                  </div>

                  <AppSkeleton className="h-3 w-10 shrink-0 rounded bg-muted" />
                </div>

                <div className="mt-2.5 flex min-h-12 items-center justify-between gap-2 border-t border-border">
                  <div className="grid grid-cols-2 gap-3">
                    {[0, 1].map((date) => (
                      <div key={date} className="grid gap-1">
                        <AppSkeleton className="h-3 w-12 rounded bg-muted" />
                        <AppSkeleton className="h-3 w-16 rounded bg-muted" />
                      </div>
                    ))}
                  </div>

                  <AppSkeleton className="h-4 w-12 shrink-0 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden min-w-0 overflow-hidden rounded-xl border border-border lg:block">
            <div className={`${tableGrid} min-h-11 bg-muted`}>
              {headerWidths.map((width, index) => (
                <div key={index} className="px-4">
                  <AppSkeleton className={`h-3 ${width} rounded bg-accent`} />
                </div>
              ))}
            </div>

            {Array.from({ length: 10 }, (_, index) => (
              <div
                key={index}
                className={`${tableGrid} min-h-16 border-t border-border`}
              >
                <div className="px-4">
                  <AppSkeleton className="h-4 w-12 rounded bg-muted" />
                </div>

                <div className="flex min-w-0 items-center gap-2 px-4">
                  <AppSkeleton className="size-8 shrink-0 rounded-full bg-muted" />

                  <div className="grid min-w-0 flex-1 gap-1.5">
                    <AppSkeleton className="h-4 w-24 max-w-full rounded bg-muted" />
                    <AppSkeleton className="h-3 w-20 max-w-full rounded bg-muted" />
                  </div>
                </div>

                <div className="px-4">
                  <AppSkeleton className="h-4 w-4/5 max-w-48 rounded bg-muted" />
                </div>

                {[0, 1].map((date) => (
                  <div key={date} className="px-4">
                    <AppSkeleton className="h-4 w-20 rounded bg-muted" />
                  </div>
                ))}

                <div className="flex justify-center px-4">
                  <AppSkeleton className="h-4 w-6 rounded bg-muted" />
                </div>

                <div className="flex justify-end px-4">
                  <AppSkeleton className="h-4 w-14 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
