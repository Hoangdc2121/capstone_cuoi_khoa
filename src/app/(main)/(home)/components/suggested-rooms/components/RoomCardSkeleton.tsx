import AppSkeleton from "@/components/common/AppSkeleton";

export default function RoomCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-7/8 overflow-hidden rounded-2xl border border-border bg-muted/50"
    >
      {/* Giá phòng */}
      <AppSkeleton className="absolute left-3 top-3 h-7 w-24 rounded-full sm:left-4 sm:top-4" />

      {/* Địa điểm, tên phòng và nút mở chi tiết */}
      <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-4 sm:gap-3 sm:p-5">
        <div className="min-w-0 flex-1">
          <AppSkeleton className="h-4 w-2/5 rounded-md sm:h-5" />

          <div className="mt-1.5 flex min-h-12 flex-col justify-center gap-2 sm:mt-2 sm:min-h-14">
            <AppSkeleton className="h-4 w-5/6 rounded-md sm:h-5" />
            <AppSkeleton className="h-4 w-2/3 rounded-md sm:h-5" />
          </div>
        </div>

        <AppSkeleton className="size-9 shrink-0 rounded-full sm:size-10" />
      </div>
    </div>
  );
}
