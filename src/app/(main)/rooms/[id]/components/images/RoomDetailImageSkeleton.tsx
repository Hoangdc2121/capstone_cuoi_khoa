import AppSkeleton from "@/components/common/AppSkeleton";

import { mobileCollageTiles } from "./data/roomDetailImageData";

const tileClassName = "size-full min-h-0 min-w-0 rounded-none! bg-muted!";

export default function RoomDetailImageSkeleton() {
  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-0 z-10 bg-background"
    >
      <span className="sr-only">Đang tải ảnh chỗ ở…</span>

      <div
        aria-hidden="true"
        className="grid size-full grid-cols-2 grid-rows-4 gap-0.5 sm:hidden"
      >
        {mobileCollageTiles.map(({ viewBox, className }) => (
          <AppSkeleton
            key={viewBox}
            className={`${tileClassName} ${className}`}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="hidden size-full grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-1 sm:grid"
      >
        <AppSkeleton className={`${tileClassName} row-span-2`} />

        {Array.from({ length: 4 }, (_, index) => (
          <AppSkeleton key={index} className={tileClassName} />
        ))}
      </div>
    </div>
  );
}
