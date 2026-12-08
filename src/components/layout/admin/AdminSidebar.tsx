"use client";

import { ConfigProvider, Layout, Menu, type MenuProps } from "antd";
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  LogIn,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";
import BrandLogo from "@/components/common/BrandLogo";

type AdminNavigationItem = {
  key: string;
  label: string;
  icon: LucideIcon;
  href?: string;
};

const navigation: AdminNavigationItem[] = [
  {
    key: "overview",
    label: "Tổng quan",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    key: "rooms",
    label: "Quản lý phòng",
    icon: BedDouble,
    href: "/ManagedRoom",
  },
  {
    key: "bookings",
    label: "Quản lý đặt phòng",
    icon: CalendarDays,
  },
  {
    key: "users",
    label: "Quản lý người dùng",
    icon: Users,
  },
  {
    key: "reviews",
    label: "Quản lý đánh giá",
    icon: Star,
  },
];

type AdminNavigationProps = {
  expanded: boolean;
  onNavigate?: () => void;
};

type AdminSidebarProps = {
  expanded: boolean;
  onToggle: () => void;
};

export function AdminNavigation({
  expanded,
  onNavigate,
}: AdminNavigationProps) {
  const pathname = usePathname();
  const activeItem = navigation.find(({ href }) => href === pathname);

  const items: MenuProps["items"] = navigation.map(
    ({ key, label, icon: Icon, href }) => ({
      key,
      icon: <Icon className="size-4" aria-hidden="true" />,
      title: label,
      className: !href
        ? "pointer-events-auto! hover:bg-muted! hover:text-foreground!"
        : undefined,
      label: href ? (
        <Link
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onClick={onNavigate}
          className="text-inherit! no-underline!"
        >
          {label}
        </Link>
      ) : (
        label
      ),
    }),
  );

  return (
    <ConfigProvider
      theme={{
        components: {
          Menu: {
            collapsedWidth: 68,
            itemBg: "transparent",
            itemColor: "var(--foreground)",
            itemHoverBg: "var(--muted)",
            itemHoverColor: "var(--foreground)",
            itemSelectedBg: "var(--accent)",
            itemSelectedColor: "var(--accent-foreground)",
            itemDisabledColor: "var(--muted-foreground)",
            itemBorderRadius: 12,
          },
        },
      }}
    >
      <nav aria-label="Điều hướng quản trị">
        <Menu
          mode="inline"
          inlineCollapsed={!expanded}
          selectedKeys={activeItem ? [activeItem.key] : []}
          items={items}
          className="border-0! bg-transparent! font-sans"
        />
      </nav>
    </ConfigProvider>
  );
}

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

        <Link
          href="/login"
          aria-label="Đăng nhập"
          title={expanded ? undefined : "Đăng nhập"}
          className="mt-3 grid h-11 shrink-0 grid-cols-[68px_minmax(0,1fr)] items-center text-muted-foreground! no-underline! transition-colors hover:bg-muted hover:text-foreground! focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <span className="grid place-items-center">
            <LogIn aria-hidden="true" className="size-4" />
          </span>

          <span
            aria-hidden="true"
            className={`whitespace-nowrap text-sm transition-opacity duration-150 motion-reduce:transition-none ${
              expanded ? "opacity-100 delay-75" : "opacity-0"
            }`}
          >
            Đăng nhập
          </span>
        </Link>
      </div>
    </Layout.Sider>
  );
}
