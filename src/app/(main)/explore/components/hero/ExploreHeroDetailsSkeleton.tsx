import AppSkeleton from "@/components/common/AppSkeleton";

export default function ExploreHeroDetailsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Đang tải thông tin khu vực…</span>

      <div aria-hidden="true">
        <AppSkeleton className="skeleton-overlay h-3 w-52 max-w-full rounded-md" />

        <AppSkeleton className="skeleton-overlay mt-3 h-10 w-4/5 max-w-3xl rounded-lg sm:mt-4 sm:h-14 lg:h-16" />

        <div className="mt-5 max-w-lg space-y-2">
          <AppSkeleton className="skeleton-overlay h-4 w-full rounded-md" />
          <AppSkeleton className="skeleton-overlay h-4 w-2/3 rounded-md" />
        </div>
      </div>
    </div>
  );
}
