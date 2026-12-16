"use client";

import { Table, type TableProps } from "antd";
import type { ReactNode } from "react";

import type { UserProfileType } from "@/features/users/types/user.types";

import { UserIdentity, UserRoleTag } from "./ManagedUserIdentity";

export type ManagedUserListProps = {
  items: UserProfileType[];
  renderActions: (user: UserProfileType) => ReactNode;
};

export default function ManagedUserTable({
  items,
  renderActions,
}: ManagedUserListProps) {
  const columns: TableProps<UserProfileType>["columns"] = [
    {
      title: "Người dùng",
      key: "user",
      width: "44%",
      render: (_, user) => <UserIdentity user={user} />,
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      width: "24%",
      render: (phone: UserProfileType["phone"]) => {
        const value = phone?.trim();

        return value ? (
          <span className="font-medium tabular-nums [overflow-wrap:anywhere]">
            {value}
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        );
      },
    },
    {
      title: "Vai trò",
      dataIndex: "role",
      width: "20%",
      render: (role: UserProfileType["role"]) => <UserRoleTag role={role} />,
    },
    {
      title: "Thao tác",
      key: "actions",
      width: "12%",
      align: "center",
      render: (_, user) => renderActions(user),
    },
  ];

  return (
    <div
      className="
        hidden min-w-0 overflow-hidden rounded-2xl border border-border bg-card lg:block
        [&_.ant-table]:bg-card!
        [&_.ant-table]:text-card-foreground!
        [&_.ant-table-thead>tr>th]:border-border!
        [&_.ant-table-thead>tr>th]:bg-muted!
        [&_.ant-table-thead>tr>th]:px-4!
        [&_.ant-table-thead>tr>th]:py-3!
        [&_.ant-table-thead>tr>th]:text-xs!
        [&_.ant-table-thead>tr>th]:font-semibold!
        [&_.ant-table-thead>tr>th]:text-muted-foreground!
        [&_.ant-table-thead>tr>th]:before:hidden!
        [&_.ant-table-tbody>tr>td]:border-border!
        [&_.ant-table-tbody>tr>td]:px-4!
        [&_.ant-table-tbody>tr>td]:py-2!
        [&_.ant-table-tbody>tr>td.ant-table-cell-row-hover]:bg-accent/40!
      "
    >
      <Table<UserProfileType>
        rowKey="id"
        size="middle"
        tableLayout="fixed"
        columns={columns}
        dataSource={items}
        scroll={{ x: 720 }}
        locale={{ emptyText: "Không tìm thấy người dùng." }}
        pagination={false}
      />
    </div>
  );
}
