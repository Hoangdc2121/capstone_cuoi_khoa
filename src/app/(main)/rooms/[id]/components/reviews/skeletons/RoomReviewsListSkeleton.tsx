import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

export default function RoomReviewsListSkeleton() {
  return (
    <div aria-hidden="true" className="border-t border-border py-8 sm:py-10">
      <div className="grid min-w-0 grid-cols-1 gap-y-9 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-16">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="min-w-0">
            <div className="flex items-center gap-3">
              <AppSkeleton className="size-11 shrink-0 rounded-full bg-muted!" />
              <AppSkeleton className={`${bar} h-4 w-32 max-w-full`} />
            </div>

            <div className="mt-3 flex gap-0.5">
              {Array.from({ length: 5 }, (_, star) => (
                <AppSkeleton key={star} className={`${bar} size-3`} />
              ))}
            </div>

            <div className="mt-2 flex h-7 items-center">
              <AppSkeleton className={`${bar} h-4 w-3/4`} />
            </div>

            <AppSkeleton className={`${bar} mt-2 h-3 w-16`} />
          </div>
        ))}
      </div>

      <AppSkeleton className="mt-8 h-11 w-56 max-w-full rounded-xl bg-muted!" />
    </div>
  );
}
