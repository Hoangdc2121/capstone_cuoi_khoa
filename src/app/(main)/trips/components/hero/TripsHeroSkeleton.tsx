import AppSkeleton from "@/components/common/AppSkeleton";

export default function TripsHeroSkeleton() {
  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-0 z-10 max-w-3xl"
    >
      <span className="sr-only">Đang tải ảnh chuyến đi…</span>

      <div aria-hidden="true">
        <AppSkeleton className="skeleton-overlay h-9 w-3/4 rounded-lg sm:h-12 lg:h-16" />

        <div className="mt-5 max-w-lg space-y-2 sm:mt-6">
          <AppSkeleton className="skeleton-overlay h-4 w-full rounded-md" />
          <AppSkeleton className="skeleton-overlay h-4 w-2/3 rounded-md" />
        </div>
      </div>
    </div>
  );
}
