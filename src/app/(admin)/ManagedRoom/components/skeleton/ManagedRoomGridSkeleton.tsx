import AppSkeleton from "@/components/common/AppSkeleton";

export default function ManagedRoomGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Đang tải danh sách phòng…</span>

      <ul
        aria-hidden="true"
        className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 12 }, (_, index) => (
          <li
            key={index}
            className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card"
          >
            <AppSkeleton className="aspect-video w-full rounded-none bg-muted!" />

            <div className="space-y-3 p-4">
              <AppSkeleton className="h-3 w-20 rounded bg-muted!" />
              <AppSkeleton className="h-5 w-4/5 rounded bg-muted!" />
              <AppSkeleton className="h-4 w-24 rounded bg-muted!" />
              <AppSkeleton className="h-4 w-3/4 rounded bg-muted!" />
              <AppSkeleton className="h-9 w-full rounded-lg bg-muted!" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
