import AppSkeleton from "@/components/common/AppSkeleton";

export default function ExploreHeroDestinationsSkeleton() {
  return (
    <div role="status" className="min-w-0">
      <span className="sr-only">Đang tải danh sách khu vực…</span>

      <div aria-hidden="true" className="flex flex-col items-center gap-3">
        <AppSkeleton className="skeleton-overlay size-11 rounded-full" />

        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={index}
            className="flex min-h-25 w-full items-center gap-3 rounded-2xl border border-border bg-card/80 p-3"
          >
            <AppSkeleton className="skeleton-overlay size-14 shrink-0 rounded-xl" />

            <div className="min-w-0 flex-1 space-y-2">
              <AppSkeleton className="skeleton-overlay h-4 w-3/5" />
              <AppSkeleton className="skeleton-overlay h-3 w-2/5" />
            </div>
          </div>
        ))}

        <AppSkeleton className="skeleton-overlay size-11 rounded-full" />
      </div>
    </div>
  );
}
