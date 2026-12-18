import AppSkeleton from "@/components/common/AppSkeleton";
const bar = "rounded-md bg-muted!";
export default function RecentBookingsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <AppSkeleton className={`${bar} h-6 w-40 max-w-full`} />

      {}
      <div className="mt-4 space-y-3 md:hidden">
        {Array.from(
          {
            length: 3,
          },
          (_, index) => (
            <div
              key={index}
              className="flex min-w-0 items-start justify-between gap-3 rounded-xl border border-border p-3"
            >
              <div className="min-w-0 flex-1 space-y-2">
                <AppSkeleton className={`${bar} h-4 w-36 max-w-full`} />
                <AppSkeleton className={`${bar} h-3 w-28 max-w-full`} />
                <AppSkeleton className={`${bar} h-3 w-24 max-w-full`} />
              </div>

              <AppSkeleton className="h-6 w-16 shrink-0 rounded-full bg-muted!" />
            </div>
          ),
        )}
      </div>

      {}
      <div className="mt-4 hidden md:block">
        <div className="grid grid-cols-[1.4fr_1.4fr_1fr_1fr_auto] gap-3 border-b border-border px-3 py-3">
          <AppSkeleton className={`${bar} h-3 w-16 max-w-full`} />
          <AppSkeleton className={`${bar} h-3 w-20 max-w-full`} />
          <AppSkeleton className={`${bar} h-3 w-16 max-w-full`} />
          <AppSkeleton className={`${bar} h-3 w-16 max-w-full`} />
          <AppSkeleton className={`${bar} size-4`} />
        </div>

        <div className="divide-y divide-border">
          {Array.from(
            {
              length: 3,
            },
            (_, index) => (
              <div
                key={index}
                className="grid grid-cols-[1.4fr_1.4fr_1fr_1fr_auto] items-center gap-3 px-3 py-4"
              >
                <div className="min-w-0 space-y-2">
                  <AppSkeleton className={`${bar} h-4 w-28 max-w-full`} />
                  <AppSkeleton className={`${bar} h-3 w-16 max-w-full`} />
                </div>

                <AppSkeleton className={`${bar} h-4 w-36 max-w-full`} />
                <AppSkeleton className={`${bar} h-4 w-20 max-w-full`} />
                <AppSkeleton className={`${bar} h-4 w-20 max-w-full`} />
                <AppSkeleton className="size-8 rounded-lg bg-muted!" />
              </div>
            ),
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <AppSkeleton className={`${bar} h-4 w-44 max-w-full`} />
        <AppSkeleton className={`${bar} size-4 shrink-0`} />
      </div>
    </div>
  );
}
