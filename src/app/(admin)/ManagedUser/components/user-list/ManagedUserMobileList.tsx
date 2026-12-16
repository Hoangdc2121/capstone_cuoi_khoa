"use client";

import { Empty } from "antd";

import { UserIdentity, UserRoleTag } from "./ManagedUserIdentity";
import type { ManagedUserListProps } from "./ManagedUserTable";

export default function ManagedUserMobileList({
  items,
  renderActions,
}: ManagedUserListProps) {
  return (
    <div className="grid min-w-0 gap-3 lg:hidden">
      {items.length > 0 ? (
        <ul className="m-0 grid min-w-0 list-none gap-2.5 p-0">
          {items.map((user) => (
            <li
              key={user.id}
              className="grid min-w-0 gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground"
            >
              <div className="flex min-w-0 items-center justify-between gap-2">
                <UserIdentity user={user} />
                {renderActions(user)}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {user.phone?.trim() || "Chưa có số điện thoại"}
                </span>
                <UserRoleTag role={user.role} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Không tìm thấy người dùng."
        />
      )}
    </div>
  );
}
