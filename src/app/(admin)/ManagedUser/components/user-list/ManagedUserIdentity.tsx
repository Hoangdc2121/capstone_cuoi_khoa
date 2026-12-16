"use client";

import { Avatar, Tag } from "antd";

import type { UserProfileType } from "@/features/users/types/user.types";

const roleStyles = {
  ADMIN: {
    label: "Quản trị viên",
    className: "border-primary/25! bg-accent! text-accent-foreground!",
  },
  USER: {
    label: "Người dùng",
    className: "border-border! bg-muted! text-foreground!",
  },
  UNKNOWN: {
    label: "Chưa xác định",
    className: "border-border! bg-muted! text-muted-foreground!",
  },
};

export function UserIdentity({ user }: { user: UserProfileType }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar
        size={36}
        src={user.avatar?.trim() || undefined}
        alt=""
        className="shrink-0 bg-accent! text-accent-foreground!"
      >
        {Array.from(user.name.trim())[0]?.toUpperCase() || "?"}
      </Avatar>

      <div className="min-w-0">
        <div className="truncate font-semibold" title={user.name}>
          {user.name}
        </div>
        <div
          className="truncate text-xs text-muted-foreground"
          title={user.email}
        >
          {user.email}
        </div>
      </div>
    </div>
  );
}

export function UserRoleTag({ role }: { role: UserProfileType["role"] }) {
  const { label, className } = roleStyles[role ?? "UNKNOWN"];

  return (
    <Tag
      className={`m-0! inline-flex! min-h-6 items-center rounded-full! border! px-2.5! py-0.5! text-xs! font-medium! leading-4! ${className}`}
    >
      {label}
    </Tag>
  );
}
