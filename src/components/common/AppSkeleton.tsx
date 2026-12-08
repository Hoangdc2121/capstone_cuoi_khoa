"use client";

import { Skeleton } from "antd";

type AppSkeletonProps = {
  className?: string;
};

export default function AppSkeleton({ className }: AppSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${className ?? ""}`}
    >
      <Skeleton.Input
        active
        block
        className="block! h-full! w-full! min-w-0! [&_.ant-skeleton-input]:h-full! [&_.ant-skeleton-input]:w-full! [&_.ant-skeleton-input]:min-w-0!"
      />
    </div>
  );
}
