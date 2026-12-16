"use client";

import { Input } from "antd";
import { Plus } from "lucide-react";

import AppButton from "@/components/common/AppButton";

type AdminBookingToolbarProps = {
  query: string;
  total: number;
  addDisabled: boolean;
  onQueryChange: (query: string) => void;
  onAdd: () => void;
};

export default function AdminBookingToolbar({
  query,
  total,
  addDisabled,
  onQueryChange,
  onAdd,
}: AdminBookingToolbarProps) {
  return (
    <div className="grid min-w-0 gap-2.5 border-b border-border pb-3 md:grid-cols-[minmax(0,24rem)_auto] md:items-center md:justify-between md:gap-6 md:pb-4">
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

      <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-4">
        <p className="order-last m-0! whitespace-nowrap text-sm! text-muted-foreground! md:order-none">
          <span className="font-semibold tabular-nums text-foreground">
            {total.toLocaleString("vi-VN")}
          </span>{" "}
          {query.trim() ? "đơn phù hợp" : "đơn"}
        </p>

        <AppButton
          type="primary"
          htmlType="button"
          disabled={addDisabled}
          onClick={onAdd}
          className="inline-flex! h-11! w-full! items-center! justify-center! gap-2! rounded-xl! px-4! font-semibold! md:w-auto!"
        >
          <Plus size={16} aria-hidden="true" className="shrink-0" />
          <span>Thêm đơn</span>
        </AppButton>
      </div>
    </div>
  );
}
