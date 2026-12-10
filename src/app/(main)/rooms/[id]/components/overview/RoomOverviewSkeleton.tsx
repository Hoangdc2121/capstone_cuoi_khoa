import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

export default function RoomOverviewSkeleton() {
  return (
    <div role="status" className="min-w-0">
      <span className="sr-only">Đang tải thông tin chỗ ở…</span>

      <div aria-hidden="true">
        <AppSkeleton className={`${bar} h-8 w-3/4 sm:h-9`} />
        <AppSkeleton className={`${bar} mt-2 h-5 w-2/5`} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <AppSkeleton className={`${bar} h-7 w-32`} />

          <div className="flex items-center gap-1">
            <AppSkeleton className="h-10 w-24 rounded-xl bg-muted!" />
            <AppSkeleton className="h-10 w-16 rounded-xl bg-muted!" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2.5"
            >
              <AppSkeleton className="size-[18px] shrink-0 rounded bg-muted!" />

              <div className="min-w-0 flex-1 space-y-1">
                <AppSkeleton className={`${bar} h-4 w-3/5`} />
                <AppSkeleton className={`${bar} h-3 w-full`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-8">
          <AppSkeleton className={`${bar} h-7 w-48 max-w-full`} />

          <div className="mt-4 space-y-3">
            <AppSkeleton className={`${bar} h-4 w-3/5`} />
            <AppSkeleton className={`${bar} h-4 w-4/5`} />
            <AppSkeleton className={`${bar} h-4 w-2/3`} />
            <AppSkeleton className={`${bar} h-4 w-full`} />
          </div>

          <div className="mt-3 flex h-10 items-center">
            <AppSkeleton className={`${bar} h-5 w-28`} />
          </div>
        </div>
      </div>
    </div>
  );
}
