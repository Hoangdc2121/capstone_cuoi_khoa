import AppSkeleton from "@/components/common/AppSkeleton";
import { hostFacts } from "@/features/rooms/data/roomHostCard";

const bar = "rounded-md bg-muted!";

export default function RoomHostCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-12 border-t border-border pt-10 sm:mt-16 sm:pt-12"
    >
      <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0">
          <div className="grid max-w-md grid-cols-[minmax(0,1fr)_100px] items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-lg shadow-foreground/5 sm:p-6">
            <div className="flex min-w-0 flex-col items-center">
              <AppSkeleton className="size-24 max-w-full rounded-full bg-muted!" />
              <AppSkeleton className={`${bar} mt-4 h-6 w-28 max-w-full`} />
              <AppSkeleton className={`${bar} mt-1 h-4 w-24 max-w-full`} />
            </div>

            <div className="divide-y divide-border">
              {[0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="space-y-1 py-3 first:pt-0 last:pb-0"
                >
                  <AppSkeleton className={`${bar} h-3 w-20`} />
                  <AppSkeleton className={`${bar} h-6 w-12`} />
                </div>
              ))}
            </div>
          </div>

          <ul className="m-0! mt-6! list-none space-y-4 p-0!">
            {hostFacts.map(({ text }) => (
              <li key={text} className="flex h-6 items-center gap-3">
                <AppSkeleton className={`${bar} size-[19px] shrink-0`} />
                <AppSkeleton className={`${bar} h-4 w-3/4 max-w-xs`} />
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-3">
            <AppSkeleton className={`${bar} h-4 w-full`} />
            <AppSkeleton className={`${bar} h-4 w-4/5`} />
          </div>
        </div>

        <div className="min-w-0 lg:pt-1">
          <div className="max-w-xl space-y-7">
            <div>
              <AppSkeleton className={`${bar} h-6 w-56 max-w-full`} />
              <div className="mt-3 space-y-3">
                <AppSkeleton className={`${bar} h-4 w-full`} />
                <AppSkeleton className={`${bar} h-4 w-5/6`} />
                <AppSkeleton className={`${bar} h-4 w-2/3`} />
              </div>
            </div>

            <div>
              <AppSkeleton className={`${bar} h-6 w-40 max-w-full`} />
              <div className="mt-4 space-y-3">
                <AppSkeleton className={`${bar} h-4 w-44 max-w-full`} />
                <AppSkeleton className={`${bar} h-4 w-52 max-w-full`} />
              </div>
            </div>

            <div>
              <AppSkeleton className={`${bar} h-6 w-48 max-w-full`} />
              <div className="mt-3 space-y-2 pl-5">
                <AppSkeleton className={`${bar} h-4 w-5/6`} />
                <AppSkeleton className={`${bar} h-4 w-4/5`} />
                <AppSkeleton className={`${bar} h-4 w-3/4`} />
              </div>
            </div>
          </div>

          <AppSkeleton className="mt-6 h-11 w-52 max-w-full rounded-xl bg-muted!" />
        </div>
      </div>
    </div>
  );
}
