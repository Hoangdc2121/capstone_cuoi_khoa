import AppSkeleton from "@/components/common/AppSkeleton";

const bar = "rounded-md bg-muted!";

export default function RoomReviewFormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-8 border-t border-border pt-8 sm:mt-10 sm:pt-10"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-2">
          {Array.from({ length: 5 }, (_, index) => (
            <AppSkeleton key={index} className={`${bar} size-7`} />
          ))}
        </div>

        <AppSkeleton className={`${bar} h-4 w-24`} />
      </div>

      <div className="mt-5">
        <AppSkeleton className={`${bar} mb-2 h-5 w-32`} />
        <AppSkeleton className="h-42 w-full rounded-2xl bg-muted!" />
        <AppSkeleton className={`${bar} mt-2 ml-auto h-3 w-24`} />
      </div>

      <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <AppSkeleton className={`${bar} h-4 w-72 max-w-full`} />
        <AppSkeleton className="h-11 w-full rounded-xl bg-muted! sm:w-40" />
      </div>
    </div>
  );
}
