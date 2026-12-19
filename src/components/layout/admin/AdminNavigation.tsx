"use client";

import { ConfigProvider, Menu, type MenuProps } from "antd";
import {
  BedDouble,
  CalendarDays,
  LayoutDashboard,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";
import { usePathname } from "next/navigation";

type AdminNavigationItem = {
  key: string;
  label: string;
  icon: LucideIcon;
  href?: string;
};

type AdminNavigationProps = {
  expanded: boolean;
  onNavigate?: () => void;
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
    href: "/ManagedBooking",
  },
  {
    key: "users",
    label: "Quản lý người dùng",
    href: "/ManagedUser",
    icon: Users,
  },
  {
    key: "reviews",
    label: "Quản lý đánh giá",
    href: "/ManagedReview",
    icon: Star,
  },
];

export default function AdminNavigation({
  expanded,
  onNavigate,
}: AdminNavigationProps) {
  const pathname = usePathname();
  const activeItem = navigation.find(({ href }) => href === pathname);

  const items: MenuProps["items"] = navigation.map(
    ({ key, label, icon: Icon, href }) => ({
      key,
      icon: <Icon className="size-4" aria-hidden="true" />,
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
