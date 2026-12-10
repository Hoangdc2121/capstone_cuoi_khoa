"use client";

import { Input } from "antd";
import { Plus } from "lucide-react";

import AppButton from "@/components/common/AppButton";

type AdminBookingToolbarProps = {
  query: string;
  addDisabled: boolean;
  onQueryChange: (query: string) => void;
  onAdd: () => void;
};

export default function AdminBookingToolbar({
  query,
  addDisabled,
  onQueryChange,
  onAdd,
}: AdminBookingToolbarProps) {
  return (
    <div className="grid min-w-0 gap-2.5 border-b border-border pb-3 sm:grid-cols-[minmax(0,24rem)_auto] sm:items-center sm:justify-between sm:gap-3 sm:pb-4">
      <div role="search" aria-label="Tìm đơn đặt phòng" className="min-w-0">
        <Input.Search
          allowClear
          size="large"
          aria-label="Tìm theo mã đơn, tên khách hoặc tên phòng"
          placeholder="Mã đơn, khách hoặc phòng"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onSearch={onQueryChange}
          className="w-full!"
        />
      </div>

      <AppButton
        type="primary"
        htmlType="button"
        disabled={addDisabled}
        onClick={onAdd}
        className="inline-flex! h-11! w-full! items-center! justify-center! gap-2! rounded-xl! px-4! font-semibold! sm:w-auto!"
      >
        <Plus size={16} aria-hidden="true" className="shrink-0" />
        <span>Thêm đơn</span>
      </AppButton>
    </div>
  );
}
