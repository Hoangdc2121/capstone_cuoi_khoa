import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

export default function BookingScheduleSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AppSkeleton className={`${bar} h-6 w-28`} />
        <AppSkeleton className={`${bar} h-4 w-20`} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="min-w-0 rounded-xl bg-muted p-3">
            <AppSkeleton className="h-3 w-20 max-w-full rounded-md bg-muted-foreground/20!" />
            <AppSkeleton className="mt-1 h-6 w-9 rounded-md bg-muted-foreground/20!" />
          </div>
        ))}
      </div>

      <div className="mt-3 divide-y divide-border">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="flex min-w-0 items-center gap-3 py-3">
            <AppSkeleton className="size-9 shrink-0 rounded-lg bg-muted!" />

            <div className="min-w-0 flex-1 space-y-2">
              <AppSkeleton className={`${bar} h-4 w-3/4 max-w-32`} />
              <AppSkeleton className={`${bar} h-3 w-1/2 max-w-24`} />
            </div>

            <AppSkeleton className={`${bar} h-5 w-12 shrink-0`} />
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <AppSkeleton className={`${bar} h-4 w-28`} />
        <AppSkeleton className={`${bar} size-4`} />
      </div>
    </div>
  );
}
