import AppSkeleton from "@/components/common/AppSkeleton";

const tableGrid =
  "grid min-w-[995px] grid-cols-[100px_190px_minmax(260px,1fr)_120px_120px_95px_110px] items-center";

const headerWidths = ["w-12", "w-16", "w-12", "w-16", "w-14", "w-12", "w-14"];

export default function AdminBookingsSkeleton() {
  return (
    <div role="status" className="min-w-0">
      <span className="sr-only">Đang tải danh sách đặt phòng…</span>

      <div aria-hidden="true" className="grid min-w-0 gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <AppSkeleton className="h-10 w-full rounded-xl bg-muted! sm:max-w-[24rem]" />
          <AppSkeleton className="ml-auto h-11 w-32 shrink-0 rounded-xl bg-muted!" />
        </div>

        <div className="grid min-w-0 gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="flex w-fit items-center gap-1 rounded-full bg-muted p-1">
            <AppSkeleton className="h-7 w-16 rounded-full bg-accent!" />
            <AppSkeleton className="h-7 w-16 rounded-full bg-accent!" />
            <AppSkeleton className="h-7 w-12 rounded-full bg-accent!" />
          </div>

          <div className="overflow-hidden rounded-xl border border-border">
            <div className={`${tableGrid} min-h-11 bg-muted`}>
              {headerWidths.map((width, index) => (
                <div key={index} className="px-4">
                  <AppSkeleton className={`h-3 ${width} rounded bg-accent!`} />
                </div>
              ))}
            </div>

            {Array.from({ length: 12 }, (_, index) => (
              <div
                key={index}
                className={`${tableGrid} min-h-16 border-t border-border`}
              >
                <div className="px-4">
                  <AppSkeleton className="h-4 w-12 rounded bg-muted!" />
                </div>

                <div className="flex min-w-0 items-center gap-2 px-4">
                  <AppSkeleton className="size-8 shrink-0 rounded-full bg-muted!" />
                  <div className="grid min-w-0 flex-1 gap-1.5">
                    <AppSkeleton className="h-4 w-24 max-w-full rounded bg-muted!" />
                    <AppSkeleton className="h-3 w-20 max-w-full rounded bg-muted!" />
                  </div>
                </div>

                <div className="px-4">
                  <AppSkeleton className="h-4 w-4/5 max-w-48 rounded bg-muted!" />
                </div>

                <div className="px-4">
                  <AppSkeleton className="h-4 w-20 rounded bg-muted!" />
                </div>

                <div className="px-4">
                  <AppSkeleton className="h-4 w-20 rounded bg-muted!" />
                </div>

                <div className="flex justify-center px-4">
                  <AppSkeleton className="h-4 w-6 rounded bg-muted!" />
                </div>

                <div className="flex justify-end px-4">
                  <AppSkeleton className="h-4 w-14 rounded bg-muted!" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
