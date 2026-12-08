import AppSkeleton from "@/components/common/AppSkeleton";

type TripsGridSkeletonProps = {
  showEdit?: boolean;
  showDelete?: boolean;
};

export default function TripsGridSkeleton({
  showEdit = false,
  showDelete = false,
}: TripsGridSkeletonProps) {
  const hasActions = showEdit || showDelete;

  return (
    <div role="status">
      <p className="sr-only">Đang tải danh sách chuyến đi…</p>

      <div aria-hidden="true">
        <div className="flex h-5 items-center">
          <AppSkeleton className="h-3.5 w-24 rounded bg-muted!" />
        </div>

        <ul className="mx-auto mt-5 mb-0 grid w-full list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <li
              key={index}
              className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card"
            >
              <AppSkeleton className="aspect-video w-full rounded-none bg-muted!" />

              <div
                className={
                  hasActions ? "px-4 pt-4 pb-2 sm:px-5 sm:pt-5" : "p-4 sm:p-5"
                }
              >
                <div className="flex h-5 items-center">
                  <AppSkeleton className="h-3 w-28 rounded bg-muted!" />
                </div>

                <div className="mt-1 flex h-6 items-center">
                  <AppSkeleton className="h-4 w-3/4 rounded bg-muted!" />
                </div>

                <div className="mt-2 grid grid-cols-2 divide-x divide-border rounded-xl border border-border py-2.5">
                  <div className="min-w-0 space-y-1 px-3">
                    <AppSkeleton className="h-3 w-2/3 rounded bg-muted!" />
                    <AppSkeleton className="h-4 w-4/5 rounded bg-muted!" />
                  </div>

                  <div className="min-w-0 space-y-1 px-3">
                    <AppSkeleton className="h-3 w-2/3 rounded bg-muted!" />
                    <AppSkeleton className="h-4 w-4/5 rounded bg-muted!" />
                  </div>
                </div>
              </div>

              {hasActions && (
                <div className="flex flex-wrap items-center justify-end gap-1.5 px-4 pb-3 sm:px-5 sm:pb-4">
                  {showEdit && (
                    <AppSkeleton className="h-11 w-20 rounded-lg bg-muted! sm:h-9" />
                  )}

                  {showDelete && (
                    <AppSkeleton className="h-11 w-24 rounded-lg bg-muted! sm:h-9" />
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
