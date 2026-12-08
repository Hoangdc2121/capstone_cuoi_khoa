import AppSkeleton from "@/components/common/AppSkeleton";

export default function ExploreRoomGridSkeleton() {
  return (
    <div role="status" className="mt-6">
      <p className="m-0! text-sm! text-muted-foreground!">
        Đang tải danh sách phòng…
      </p>

      <div
        aria-hidden="true"
        className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="min-w-0">
            <AppSkeleton className="aspect-4/3 w-full rounded-2xl bg-muted!" />

            <div className="mt-3 flex h-5 items-center sm:mt-4">
              <AppSkeleton className="h-3 w-2/5 rounded bg-muted!" />
            </div>

            <div className="mt-1.5 flex h-6 flex-col justify-center gap-2 sm:mt-2 sm:h-12 sm:justify-start sm:pt-1.5">
              <AppSkeleton className="h-4 w-4/5 rounded bg-muted!" />
              <AppSkeleton className="hidden h-4 w-3/5 rounded sm:block bg-muted!" />
            </div>

            <div className="mt-2 flex h-6 items-center">
              <AppSkeleton className="h-3.5 w-3/4 rounded bg-muted!" />
            </div>

            <div className="mt-2 flex h-6 items-center sm:mt-3">
              <AppSkeleton className="h-4 w-1/3 rounded bg-muted!" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
