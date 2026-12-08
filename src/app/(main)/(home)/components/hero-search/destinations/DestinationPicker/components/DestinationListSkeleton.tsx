import AppSkeleton from "@/components/common/AppSkeleton";

export default function DestinationListSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Đang tải địa điểm…</span>

      <div aria-hidden="true" className="grid grid-cols-2 gap-3 p-1">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="rounded-xl border border-border bg-card p-2"
          >
            <AppSkeleton className="aspect-4/3 w-full rounded-lg bg-muted" />

            <div className="px-1 pb-1 pt-2">
              <AppSkeleton className="h-5 w-3/4 rounded bg-muted" />
              <AppSkeleton className="mt-1 h-4 w-1/2 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
