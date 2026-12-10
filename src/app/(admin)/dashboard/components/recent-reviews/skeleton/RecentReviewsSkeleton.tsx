import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

export default function RecentReviewsSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <AppSkeleton className={`${bar} h-6 w-36 max-w-full`} />

      <ul className="m-0 mt-2 list-none divide-y divide-border p-0">
        {Array.from({ length: 3 }, (_, index) => (
          <li key={index} className="flex min-w-0 items-start gap-3 py-3">
            <AppSkeleton className="size-10 shrink-0 rounded-full bg-muted!" />

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AppSkeleton className={`${bar} h-4 w-32 max-w-full`} />
                <AppSkeleton className={`${bar} h-3.5 w-16`} />
              </div>

              <AppSkeleton className={`${bar} h-3 w-40 max-w-full`} />
              <AppSkeleton className={`${bar} h-4 w-3/4 max-w-lg`} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
        <AppSkeleton className={`${bar} h-4 w-36`} />
        <AppSkeleton className={`${bar} size-4 shrink-0`} />
      </div>
    </div>
  );
}
