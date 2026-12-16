"use client";

import { Input } from "antd";
import { Plus } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import AppSkeleton from "@/components/common/AppSkeleton";

type ManagedRoomToolbarProps = {
  total: number | null;
  keyword: string;
  loading?: boolean;
  addDisabled: boolean;
  onSearch: (value: string) => void;
  onAddRoom: () => void;
};

const layoutClassName =
  "grid min-w-0 gap-2.5 border-b border-border pb-3 md:grid-cols-[minmax(0,24rem)_auto] md:items-center md:justify-between md:gap-6 md:pb-4";

const actionsClassName =
  "flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-4";

export default function ManagedRoomToolbar({
  total,
  keyword,
  loading = false,
  addDisabled,
  onSearch,
  onAddRoom,
}: ManagedRoomToolbarProps) {
  if (loading) {
    return (
      <div aria-hidden="true" className={layoutClassName}>
        <AppSkeleton className="h-10 w-full min-w-0 rounded-xl bg-muted" />

        <div className={actionsClassName}>
          <AppSkeleton className="order-last h-4 w-16 rounded-md bg-muted md:order-none" />
          <AppSkeleton className="h-11 w-full rounded-xl bg-muted md:w-32" />
        </div>
      </div>
    );
  }

  return (
    <div className={layoutClassName}>
      <div role="search" aria-label="Tìm phòng" className="min-w-0">
        <Input.Search
          defaultValue={keyword}
          aria-label="Tìm theo tên hoặc mã phòng"
          placeholder="Tên hoặc mã phòng"
          size="large"
          allowClear
          onChange={(event) => onSearch(event.target.value)}
          onSearch={(value) => {
            if (value.trim()) onSearch(value);
          }}
          className="w-full"
        />
      </div>

      <div className={actionsClassName}>
        {total !== null && (
          <p className="order-last m-0! whitespace-nowrap text-sm! text-muted-foreground! md:order-none">
            <span className="font-semibold tabular-nums text-foreground">
              {total}
            </span>{" "}
            {keyword ? "phòng phù hợp" : "phòng"}
          </p>
        )}

        <AppButton
          type="primary"
          htmlType="button"
          disabled={addDisabled}
          onClick={onAddRoom}
          className="inline-flex! h-11! w-full! items-center! justify-center! gap-2! rounded-xl! px-4! font-semibold! md:w-auto!"
        >
          <Plus aria-hidden="true" className="size-4 shrink-0" />
          <span>Thêm phòng</span>
        </AppButton>
      </div>
    </div>
  );
}
