"use client";

import { Input } from "antd";
import { Plus } from "lucide-react";

import AppButton from "@/components/common/AppButton";

type ManagedRoomToolbarProps = {
  total: number;
  keyword: string;
  addDisabled: boolean;
  onSearch: (value: string) => void;
  onAddRoom: () => void;
};

export default function ManagedRoomToolbar({
  total,
  keyword,
  addDisabled,
  onSearch,
  onAddRoom,
}: ManagedRoomToolbarProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-b border-border pb-4 md:flex-row md:items-center md:justify-between md:gap-6">
      <div
        role="search"
        aria-label="Tìm phòng"
        className="w-full min-w-0 md:max-w-[24rem]"
      >
        <Input.Search
          key={keyword}
          defaultValue={keyword}
          aria-label="Tên hoặc mã phòng"
          placeholder="Tìm tên hoặc mã phòng"
          size="large"
          allowClear
          onSearch={onSearch}
          className="w-full"
        />
      </div>

      <div className="flex items-center justify-between gap-4 md:shrink-0">
        <p className="m-0! text-sm! text-muted-foreground!">
          <span className="font-semibold tabular-nums text-foreground">
            {total}
          </span>{" "}
          {keyword ? "phòng phù hợp" : "phòng"}
        </p>

        <AppButton
          htmlType="button"
          disabled={addDisabled}
          onClick={onAddRoom}
          className="h-11! shrink-0 rounded-xl! px-4!"
        >
          <Plus aria-hidden="true" className="size-4" />
          Thêm phòng
        </AppButton>
      </div>
    </div>
  );
}
