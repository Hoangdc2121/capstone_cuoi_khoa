"use client";

import { Avatar } from "antd";
import { ChevronDown, LogIn, UserRound } from "lucide-react";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";

import AppButton from "@/components/common/AppButton";

import AccountDropdown from "../client/components/AccountDropdown";
import useAdminSidebar from "./hook/useAdminSidebar";
import AppAvatar from "@/components/common/AppAvatar";

type AdminSidebarAccountProps = {
  expanded: boolean;
  onLoginClick?: () => void;
};

export default function AdminSidebarAccount({
  expanded,
  onLoginClick,
}: AdminSidebarAccountProps) {
  const { checking, account } = useAdminSidebar();

  if (checking) {
    return (
      <div
        role="status"
        className="mt-3 grid h-14 w-[68px] shrink-0 place-items-center"
      >
        <span className="sr-only">Đang tải thông tin tài khoản</span>
        <span aria-hidden="true" className="size-9 rounded-full bg-muted" />
      </div>
    );
  }

  if (!account) {
    return (
      <AppButton
        type="text"
        href="/login"
        onClick={onLoginClick}
        aria-label="Đăng nhập"
        title={expanded ? undefined : "Đăng nhập"}
        icon={<LogIn size={16} aria-hidden="true" />}
        className={`mt-3 flex! min-h-10 shrink-0 items-center! gap-2! rounded-md! border-0! bg-transparent! text-sm! font-medium! text-primary! no-underline! transition-colors hover:bg-accent! focus-visible:bg-accent! motion-reduce:transition-none ${
          expanded
            ? "mx-1 justify-start! px-3!"
            : "mx-auto size-10! justify-center! px-0!"
        }`}
      >
        {expanded && <span className="whitespace-nowrap">Đăng nhập</span>}
      </AppButton>
    );
  }

  return (
    <div className="mt-3 shrink-0 border-t border-border pt-2">
      <AccountDropdown authenticated placement="topRight">
        <AppButton
          type="text"
          htmlType="button"
          aria-label="Mở menu tài khoản quản trị"
          aria-haspopup="menu"
          className="grid! h-auto! min-h-12! w-full! grid-cols-[68px_minmax(0,1fr)] items-center! gap-0! rounded-none! px-0! py-1! text-card-foreground! hover:bg-muted! focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <span className="grid place-items-center">
            <AppAvatar
              size={36}
              src={account.avatar}
              icon={<UserRound size={18} aria-hidden="true" />}
              tone="accent"
            />
          </span>

          {expanded && (
            <span className="flex min-w-0 items-center gap-2 pr-3 text-left">
              <span className="grid min-w-0 flex-1">
                <span className="truncate text-sm font-semibold">
                  {account.name}
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  {account.email}
                </span>
              </span>

              <ChevronDown size={14} aria-hidden="true" className="shrink-0" />
            </span>
          )}
        </AppButton>
      </AccountDropdown>
    </div>
  );
}
