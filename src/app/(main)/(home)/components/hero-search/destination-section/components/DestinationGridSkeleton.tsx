import AppSkeleton from "@/components/common/AppSkeleton";

import {
  destinationGridClassName,
  destinationGridLimit,
  getDestinationCardClassName,
} from "./destinationGridLayout";

export default function DestinationGridSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Đang tải danh sách điểm đến…</span>

      <div aria-hidden="true" className={destinationGridClassName}>
        {Array.from({ length: destinationGridLimit }, (_, index) => (
          <AppSkeleton
            key={index}
            className={`rounded-2xl bg-muted ${getDestinationCardClassName(index, destinationGridLimit)}`}
          />
        ))}
      </div>
    </div>
  );
}
