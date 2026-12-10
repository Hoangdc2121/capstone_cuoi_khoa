import AppSkeleton from "@/components/common/AppSkeleton";

import RoomCardSkeleton from "./RoomCardSkeleton";

const slideLayouts = [
  "",
  "lg:translate-y-6",
  "hidden sm:block lg:translate-y-12",
];

export default function SuggestedRoomsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Đang tải gợi ý chỗ ở…</span>

      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4 lg:justify-end lg:gap-5 lg:pb-5">
          <AppSkeleton className="skeleton-overlay h-5 w-36 rounded-md" />

          <div className="flex shrink-0 items-center gap-2">
            <AppSkeleton className="skeleton-overlay size-11 rounded-full" />
            <AppSkeleton className="skeleton-overlay size-11 rounded-full" />
          </div>
        </div>

        <div className="mt-5 overflow-hidden sm:mt-6 lg:mt-7">
          <div className="-ml-3 flex pb-2 sm:-ml-4 lg:-ml-6 lg:pb-14">
            {slideLayouts.map((layout, index) => (
              <div
                key={index}
                className={`min-w-0 shrink-0 basis-[86%] pl-3 sm:basis-1/2 sm:pl-4 lg:basis-1/3 lg:pl-6 ${layout}`}
              >
                <RoomCardSkeleton />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
