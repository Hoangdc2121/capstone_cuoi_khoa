import AppSkeleton from "@/components/common/AppSkeleton";
import { categories } from "@/features/rooms/data/roomReviewSummary";

const bar = "rounded-md bg-muted!";

export default function RoomReviewSummarySkeleton() {
  return (
    <section
      id="room-reviews"
      role="status"
      className="mt-12 scroll-mt-28 border-t border-border py-10 sm:mt-16 sm:py-14"
    >
      <span className="sr-only">Đang tải tổng quan đánh giá…</span>

      <div aria-hidden="true">
        <div className="mx-auto max-w-xl">
          <div className="mt-5 flex h-24 items-center justify-center gap-2 sm:h-32 sm:gap-4">
            <AppSkeleton className={`${bar} h-16 w-10 sm:h-24 sm:w-14`} />
            <AppSkeleton className={`${bar} h-16 w-36 sm:h-20 sm:w-48`} />
            <AppSkeleton className={`${bar} h-16 w-10 sm:h-24 sm:w-14`} />
          </div>

          <AppSkeleton className={`${bar} mx-auto mt-5 h-7 w-44`} />
          <AppSkeleton className={`${bar} mx-auto mt-3 h-4 w-4/5`} />
          <AppSkeleton className={`${bar} mx-auto mt-2 h-4 w-28`} />
        </div>

        <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-2 gap-y-7 sm:grid-cols-3 lg:mt-12 lg:grid-cols-[1.2fr_repeat(6,minmax(0,1fr))] lg:gap-y-0">
          <div className="col-span-2 min-w-0 pb-2 sm:col-span-3 lg:col-span-1 lg:pr-5">
            <div className="mx-auto w-full max-w-xs">
              <AppSkeleton className={`${bar} h-5 w-36 max-w-full`} />

              <div className="mt-3 space-y-1.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} className="flex h-4 items-center gap-2">
                    <AppSkeleton className={`${bar} size-2 shrink-0`} />
                    <AppSkeleton className="h-1.5 flex-1 rounded-full bg-muted!" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {categories.map(({ label }, index) => (
            <div
              key={label}
              className={[
                "flex min-w-0 flex-col items-center border-border px-3",
                index % 2 === 1 ? "border-l" : "border-l-0",
                index % 3 === 0 ? "sm:border-l-0" : "sm:border-l",
                "lg:border-l",
              ].join(" ")}
            >
              <div className="flex min-h-10 w-full items-center justify-center">
                <AppSkeleton className={`${bar} h-4 w-full max-w-20`} />
              </div>

              <AppSkeleton className={`${bar} mt-1 h-5 w-8`} />
              <AppSkeleton className={`${bar} mt-5 size-6`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
