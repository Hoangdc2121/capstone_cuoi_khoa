import AppSkeleton from "@/components/common/AppSkeleton";

type HeroContentSkeletonProps = {
  showSearch?: boolean;
};

export default function HeroContentSkeleton({
  showSearch = true,
}: HeroContentSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-4 top-28 sm:inset-x-6 sm:top-32 lg:inset-x-8 lg:top-1/2 lg:-translate-y-1/2"
    >
      <div className="flex w-full max-w-lg flex-col gap-3 lg:mx-auto lg:max-w-4xl lg:items-center">
        <AppSkeleton className="skeleton-overlay h-9 w-4/5 rounded-lg lg:h-20" />
        <AppSkeleton className="skeleton-overlay h-9 w-3/4 rounded-lg lg:h-20" />
        <AppSkeleton className="skeleton-overlay mt-1 h-5 w-4/5 rounded-md lg:mt-3 lg:w-2/3" />
      </div>

      {showSearch && (
        <AppSkeleton className="skeleton-overlay mt-6 h-14 w-full rounded-2xl sm:mt-8 lg:mx-auto lg:mt-12 lg:h-20 lg:max-w-5xl lg:rounded-full" />
      )}
    </div>
  );
}
