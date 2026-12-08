"use client";

import { Drawer } from "antd";
import { LogIn, X } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

import AppButton from "@/components/common/AppButton";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";

import AdminHeader from "./AdminHeader";
import AdminSidebar, { AdminNavigation } from "./AdminSidebar";

type AdminShellProps = {
  children: ReactNode;
};

export default function AdminShell({ children }: AdminShellProps) {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <div className="flex min-h-dvh bg-background font-sans text-foreground">
      <AdminSidebar
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((expanded) => !expanded)}
      />

      <div className="min-w-0 flex-1">
        <AdminHeader
          menuOpen={mobileMenuOpen}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />

        <main className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <Drawer
        title={
          <span className="font-heading text-base font-semibold text-card-foreground">
            Quản trị Ở Đâu
          </span>
        }
        extra={
          <AppButton
            type="text"
            htmlType="button"
            aria-label="Đóng menu quản trị"
            onClick={closeMobileMenu}
            icon={<X aria-hidden="true" className="size-5" />}
            className="size-11! shrink-0 rounded-xl! p-0! text-muted-foreground! hover:bg-muted! hover:text-foreground! focus-visible:outline-2 focus-visible:outline-ring"
          />
        }
        placement="left"
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        size="min(280px, 88vw)"
        closable={false}
        rootClassName="lg:hidden"
        styles={{
          wrapper: {
            boxSizing: "border-box",
            padding:
              "calc(12px + env(safe-area-inset-top, 0px)) 0 calc(12px + env(safe-area-inset-bottom, 0px)) 12px",
          },
          section: {
            overflow: "hidden",
            borderRadius: 20,
            border: "1px solid var(--border)",
            backgroundColor: "var(--card)",
            color: "var(--card-foreground)",
          },
          header: {
            borderBottomColor: "var(--border)",
            padding: "12px 16px",
          },
          body: {
            display: "flex",
            flexDirection: "column",
            padding: 12,
          },
        }}
      >
        <div className="mb-3 flex shrink-0 items-center px-3">
          <AnimatedThemeToggle className="size-9 shrink-0 rounded-full p-0" />
        </div>

        <AdminNavigation expanded onNavigate={closeMobileMenu} />

        <div className="mt-auto shrink-0 pt-4">
          <Link
            href="/login"
            onClick={closeMobileMenu}
            className="flex min-h-11 items-center gap-3 rounded-xl px-4 font-sans text-sm font-medium text-card-foreground! no-underline! transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            <LogIn aria-hidden="true" className="size-4 shrink-0" />
            Đăng nhập
          </Link>
        </div>
      </Drawer>
    </div>
  );
}
