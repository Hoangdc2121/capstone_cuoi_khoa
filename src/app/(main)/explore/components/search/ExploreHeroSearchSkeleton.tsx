import AppSkeleton from "@/components/common/AppSkeleton";

export default function ExploreHeroSearchSkeleton() {
  return (
    <div role="status" className="mx-auto w-full max-w-4xl">
      <span className="sr-only">Đang chuẩn bị bộ lọc tìm kiếm…</span>

      <div
        aria-hidden="true"
        className="grid gap-3 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:rounded-full"
      >
        <div className="space-y-2 px-3">
          <AppSkeleton className="skeleton-overlay h-3 w-24" />
          <AppSkeleton className="skeleton-overlay h-4 w-36 max-w-full" />
        </div>

        <div className="px-3 sm:border-l sm:border-primary-foreground/20">
          <AppSkeleton className="skeleton-overlay h-4 w-24" />
        </div>

        <AppSkeleton className="skeleton-overlay h-11 w-full rounded-full sm:w-36" />
      </div>
    </div>
  );
}
