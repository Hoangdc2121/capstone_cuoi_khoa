"use client";

import { Avatar, Drawer } from "antd";
import {
  CalendarDays,
  Mail,
  Pencil,
  Phone,
  Trash2,
  UserRound,
} from "lucide-react";

import AppButton from "@/components/common/AppButton";
import type { UserProfileType } from "@/features/users/types/user.types";
import { formatDate } from "@/lib/format-date";

import { UserRoleTag } from "../user-list/ManagedUserIdentity";

type ManagedUserDetailsDrawerProps = {
  user: UserProfileType | null;
  onClose: () => void;
  onEdit: (user: UserProfileType) => void;
  onDelete: (user: UserProfileType) => void;
};

export default function ManagedUserDetailsDrawer({
  user,
  onClose,
  onEdit,
  onDelete,
}: ManagedUserDetailsDrawerProps) {
  return (
    <Drawer
      open={user !== null}
      title="Chi tiết người dùng"
      placement="right"
      size="min(100vw, 440px)"
      onClose={onClose}
      classNames={{
        section: "bg-card! text-card-foreground!",
        header: "border-border! bg-card! px-4! py-3! sm:px-5!",
        title: "font-heading! text-base! font-semibold!",
        close: "size-10! rounded-lg! text-muted-foreground! hover:bg-accent!",
        body: "min-w-0 overscroll-contain bg-background! p-4! sm:p-5!",
        footer:
          "border-border! bg-card! px-4! pt-3! pb-[max(0.75rem,env(safe-area-inset-bottom))]! sm:px-5!",
      }}
      footer={
        user && (
          <div className="grid grid-cols-2 gap-2">
            <AppButton
              type="default"
              htmlType="button"
              danger
              icon={<Trash2 size={16} aria-hidden="true" />}
              onClick={() => onDelete(user)}
              className="h-11! rounded-xl! px-3!"
            >
              Xóa người dùng
            </AppButton>

            <AppButton
              type="primary"
              htmlType="button"
              icon={<Pencil size={16} aria-hidden="true" />}
              onClick={() => onEdit(user)}
              className="h-11! rounded-xl! px-3! font-semibold!"
            >
              Chỉnh sửa
            </AppButton>
          </div>
        )
      }
    >
      {user && (
        <div className="grid min-w-0 gap-4 text-card-foreground">
          <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-border bg-card p-4">
            <Avatar
              size={64}
              src={user.avatar?.trim() || undefined}
              alt=""
              className="shrink-0 bg-accent! text-accent-foreground!"
            >
              {Array.from(user.name.trim())[0]?.toUpperCase() || "?"}
            </Avatar>

            <div className="grid min-w-0 justify-items-start gap-1">
              <h2 className="m-0! font-heading text-xl! font-semibold! leading-tight! [overflow-wrap:anywhere]">
                {user.name}
              </h2>
              <p className="m-0! text-xs! tabular-nums text-muted-foreground!">
                Mã người dùng #{user.id}
              </p>
              <div className="mt-1">
                <UserRoleTag role={user.role} />
              </div>
            </div>
          </div>

          <dl className="m-0! grid min-w-0 grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card">
            {[
              {
                label: "Email",
                value: user.email,
                icon: Mail,
                className: "col-span-2 border-b border-border",
              },
              {
                label: "Số điện thoại",
                value: user.phone?.trim() || "—",
                icon: Phone,
                className: "col-span-2 border-b border-border",
              },
              {
                label: "Ngày sinh",
                value: formatDate(user.birthday),
                icon: CalendarDays,
                className: "border-e border-border",
              },
              {
                label: "Giới tính",
                value: user.gender == null ? "—" : user.gender ? "Nam" : "Nữ",
                icon: UserRound,
              },
            ].map(({ label, value, icon: Icon, className }) => (
              <div
                key={label}
                className={`grid min-w-0 content-start gap-1.5 px-4 py-3.5 ${className ?? ""}`}
              >
                <dt className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                  <Icon size={15} className="shrink-0" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="m-0! text-sm font-medium [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </Drawer>
  );
}
