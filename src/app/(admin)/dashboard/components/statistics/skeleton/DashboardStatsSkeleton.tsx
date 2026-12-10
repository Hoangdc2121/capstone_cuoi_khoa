import AppSkeleton from "@/components/common/AppSkeleton";

export default function DashboardStatsSkeleton() {
  return (
    <section aria-label="Thống kê" className="@container min-w-0">
      <span role="status" className="sr-only">
        Đang tải thống kê…
      </span>

      <div
        aria-hidden="true"
        className="grid grid-cols-2 gap-3 @min-[42rem]:grid-cols-4 @min-[42rem]:gap-4"
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="flex min-h-28 min-w-0 flex-col justify-between gap-3 rounded-xl border border-border bg-card p-3 sm:p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-h-7 min-w-0 flex-1 items-center sm:min-h-8">
                <AppSkeleton className="h-3.5 w-4/5 rounded bg-muted!" />
              </div>

              <AppSkeleton className="size-7 shrink-0 rounded-full bg-muted! sm:size-8" />
            </div>

            <AppSkeleton className="h-6 w-16 rounded-md bg-muted! @min-[42rem]:h-8 @min-[42rem]:w-20" />
          </div>
        ))}
      </div>
    </section>
  );
}
