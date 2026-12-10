import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

const columnHeights = [
  ["h-[35%]", "h-[25%]"],
  ["h-[60%]", "h-[40%]"],
  ["h-[45%]", "h-[65%]"],
  ["h-[75%]", "h-[50%]"],
  ["h-[55%]", "h-[35%]"],
  ["h-[85%]", "h-[65%]"],
  ["h-[50%]", "h-[75%]"],
] as const;

export default function BookingActivityChartSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <AppSkeleton className={`${bar} h-6 w-60 max-w-full`} />
        <AppSkeleton className="h-9 w-44 max-w-full rounded-lg bg-muted!" />
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 sm:gap-x-8">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center gap-2">
              <AppSkeleton className="size-2 rounded-full bg-muted!" />
              <AppSkeleton className={`${bar} h-3 w-20`} />
            </div>

            <AppSkeleton className={`${bar} h-6 w-12`} />
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2 sm:gap-4">
        {columnHeights.map(([checkInHeight, checkOutHeight], index) => (
          <div key={index} className="min-w-0">
            <div className="flex h-48 items-end justify-center gap-1 border-b border-border sm:h-56 sm:gap-2">
              <AppSkeleton
                className={`${checkInHeight} w-1/3 max-w-5 rounded-t-md rounded-b-none bg-muted!`}
              />
              <AppSkeleton
                className={`${checkOutHeight} w-1/3 max-w-5 rounded-t-md rounded-b-none bg-muted!`}
              />
            </div>

            <AppSkeleton className={`${bar} mx-auto mt-3 h-3 w-8 max-w-full`} />
          </div>
        ))}
      </div>
    </div>
  );
}
