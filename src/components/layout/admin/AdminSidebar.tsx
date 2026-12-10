"use client";

import { Layout } from "antd";
import { ChevronLeft, ChevronRight } from "lucide-react";

import BrandLogo from "@/components/common/BrandLogo";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";

import AdminNavigation from "./AdminNavigation";
import AdminSidebarAccount from "./AdminSidebarAccount";

export { AdminNavigation };

type AdminSidebarProps = {
  expanded: boolean;
  onToggle: () => void;
};

export default function AdminSidebar({
  expanded,
  onToggle,
}: AdminSidebarProps) {
  const ToggleIcon = expanded ? ChevronLeft : ChevronRight;
  const toggleLabel = expanded ? "Thu gọn thanh bên" : "Mở rộng thanh bên";

  return (
    <Layout.Sider
      aria-label="Thanh bên quản trị"
      collapsible
      collapsed={!expanded}
      width={232}
      collapsedWidth={68}
      trigger={null}
      className="sticky! top-3 z-20 my-3 ml-3 hidden! h-[calc(100dvh_-_1.5rem)] overflow-visible! bg-transparent! font-sans lg:block!"
    >
      <button
        type="button"
        aria-label={toggleLabel}
        aria-expanded={expanded}
        aria-controls="admin-desktop-navigation"
        title={toggleLabel}
        onClick={onToggle}
        className="absolute left-full top-10 z-10 -ml-px grid h-8 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-r-md border border-l-0 border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ToggleIcon
          aria-hidden="true"
          className="size-3.5"
          strokeWidth={2.25}
        />
      </button>

      <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-card py-3 text-card-foreground ring-1 ring-inset ring-border">
        <div className="flex h-14 w-[68px] shrink-0 items-center justify-center">
          <BrandLogo
            href="/dashboard"
            ariaLabel="Ở Đâu — Về tổng quan quản trị"
            className="h-12 w-14"
            imageClassName="max-w-full"
          />
        </div>

        <div className="mt-2 grid w-[68px] shrink-0 place-items-center">
          <AnimatedThemeToggle className="size-9 rounded-full p-0" />
        </div>

        <div
          id="admin-desktop-navigation"
          className="mt-5 min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
        >
          <AdminNavigation expanded={expanded} />
        </div>

        <AdminSidebarAccount expanded={expanded} />
      </div>
    </Layout.Sider>
  );
}
