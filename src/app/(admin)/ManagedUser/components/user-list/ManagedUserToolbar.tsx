"use client";

import { Input, Select } from "antd";
import { Plus } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import type { UserRole } from "@/features/users/types/user.types";

type RoleFilterValue = UserRole | "ALL";

const roleOptions: { value: RoleFilterValue; label: string }[] = [
  { value: "ALL", label: "Tất cả vai trò" },
  { value: "ADMIN", label: "Quản trị viên" },
  { value: "USER", label: "Người dùng" },
];

type ManagedUserToolbarProps = {
  keyword: string;
  role: UserRole | null;
  total: number | null;
  onSearch: (value: string) => void;
  onRoleChange: (role: UserRole | null) => void;
  onCreate: () => void;
};

export default function ManagedUserToolbar({
  keyword,
  role,
  total,
  onSearch,
  onRoleChange,
  onCreate,
}: ManagedUserToolbarProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2 border-b border-border pb-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
      <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_10rem] lg:max-w-lg lg:flex-1">
        <div role="search" aria-label="Tìm người dùng" className="min-w-0">
          <Input.Search
            defaultValue={keyword}
            allowClear
            size="large"
            aria-label="Từ khóa tìm người dùng"
            placeholder="Tìm người dùng"
            onChange={(event) => onSearch(event.target.value)}
            onSearch={(value) => {
              if (value.trim()) onSearch(value);
            }}
            className="w-full!"
          />
        </div>

        <Select<RoleFilterValue>
          size="large"
          aria-label="Lọc theo vai trò"
          value={role ?? "ALL"}
          options={roleOptions}
          onChange={(value) => onRoleChange(value === "ALL" ? null : value)}
          className="w-full!"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
        {total !== null && (
          <p className="order-last m-0! shrink-0 text-sm! text-muted-foreground! lg:order-none">
            {total} người dùng
          </p>
        )}

        <AppButton
          type="primary"
          htmlType="button"
          onClick={onCreate}
          className="inline-flex! h-11! w-full! shrink-0! items-center! justify-center! gap-2! rounded-xl! lg:w-auto!"
        >
          <Plus size={16} aria-hidden="true" />
          Thêm người dùng
        </AppButton>
      </div>
    </div>
  );
}
