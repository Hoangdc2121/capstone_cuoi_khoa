"use client";

import { Menu } from "lucide-react";

import BrandLogo from "@/components/common/BrandLogo";
import AppButton from "@/components/common/AppButton";

type AdminHeaderProps = {
  menuOpen: boolean;
  onOpenMenu: () => void;
};

export default function AdminHeader({
  menuOpen,
  onOpenMenu,
}: AdminHeaderProps) {
  return (
    <header className="flex min-h-16 items-center justify-between gap-3 border-b border-border bg-background px-4 text-foreground sm:px-6 lg:hidden">
      <BrandLogo
        href="/dashboard"
        ariaLabel="Ở Đâu — Về tổng quan quản trị"
        className="h-12"
      />

      <AppButton
        type="default"
        htmlType="button"
        aria-label="Mở menu quản trị"
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        onClick={onOpenMenu}
        icon={<Menu aria-hidden="true" className="size-5" />}
        className="size-11! shrink-0 rounded-xl! border-border! bg-card! p-0! text-card-foreground! hover:bg-muted! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      />
    </header>
  );
}
