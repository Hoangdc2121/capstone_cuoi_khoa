"use client";

import { Input, Select } from "antd";

import type { ManagedCommentRoomOption } from "../../type/managed-comment.types";

type ManagedReviewToolbarProps = {
  keyword: string;
  roomId: number | null;
  roomOptions: ManagedCommentRoomOption[];
  total: number | null;
  onSearch: (value: string) => void;
  onRoomChange: (roomId: number | null) => void;
};

export default function ManagedReviewToolbar({
  keyword,
  roomId,
  roomOptions,
  total,
  onSearch,
  onRoomChange,
}: ManagedReviewToolbarProps) {
  return (
    <div className="flex min-w-0 flex-col gap-3 border-b border-border pb-3 sm:pb-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="grid w-full min-w-0 gap-2.5 sm:grid-cols-[minmax(0,24rem)_minmax(0,15rem)] sm:gap-3 lg:flex-1">
        <div role="search" aria-label="Tìm đánh giá" className="min-w-0">
          <Input.Search
            defaultValue={keyword}
            allowClear
            size="large"
            aria-label="Từ khóa tìm đánh giá"
            placeholder="Tìm theo khách, phòng hoặc nội dung"
            onChange={(event) => onSearch(event.target.value)}
            onSearch={(value) => {
              if (value.trim()) onSearch(value);
            }}
            className="w-full!"
          />
        </div>

        <Select<number>
          aria-label="Lọc đánh giá theo phòng"
          placeholder="Tất cả phòng"
          value={roomId ?? undefined}
          options={roomOptions}
          size="large"
          allowClear
          showSearch={{ optionFilterProp: "label" }}
          notFoundContent="Không tìm thấy phòng"
          onChange={(value) => onRoomChange(value ?? null)}
          className="w-full min-w-0"
        />
      </div>

      {total !== null && (
        <p className="m-0! shrink-0 text-sm tabular-nums text-muted-foreground">
          {total} đánh giá
        </p>
      )}
    </div>
  );
}
