"use client";

import { ConfigProvider, Dropdown, type MenuProps } from "antd";
import { LogIn, LogOut, UserPlus, UserRound } from "lucide-react";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";
import type { ReactElement } from "react";

import useLogout from "../hooks/useLogout";

type AccountDropdownProps = {
  authenticated: boolean;
  accountHref?: string;
  accountEmail?: string | undefined;
  placement?: "bottomRight" | "topRight";
  children: ReactElement;
};

const itemClassName =
  "min-h-10 rounded-md! px-3! text-sm! font-medium! transition-colors motion-reduce:transition-none";

const pinkItemClassName = `${itemClassName} bg-transparent! text-accent-foreground! hover:bg-accent!`;
const menuLinkClassName = "block text-inherit! no-underline!";

export default function AccountDropdown({
  authenticated,
  accountHref,
  accountEmail,
  placement = "bottomRight",
  children,
}: AccountDropdownProps) {
  const { signingOut, handleLogout } = useLogout();

  const items: NonNullable<MenuProps["items"]> = authenticated
    ? [
        ...(accountHref
          ? [
              {
                key: "profile",
                icon: <UserRound size={16} aria-hidden="true" />,
                className: pinkItemClassName,
                label: (
                  <Link href={accountHref} className={menuLinkClassName}>
                    Hồ sơ cá nhân
                  </Link>
                ),
              },
            ]
          : []),
        {
          key: "logout",
          icon: <LogOut size={16} aria-hidden="true" />,
          label: signingOut ? "Đang đăng xuất…" : "Đăng xuất",
          className: `${itemClassName} border-0! bg-transparent! text-primary! hover:bg-accent!`,
          disabled: signingOut,
        },
      ]
    : [
        {
          key: "login",
          icon: <LogIn size={16} aria-hidden="true" />,
          className: pinkItemClassName,
          label: (
            <Link href={accountHref ?? "/login"} className={menuLinkClassName}>
              Đăng nhập
            </Link>
          ),
        },
        {
          key: "register",
          icon: <UserPlus size={16} aria-hidden="true" />,
          className: `${itemClassName} text-popover-foreground! hover:bg-accent! hover:text-accent-foreground!`,
          label: (
            <Link href="/register" className={menuLinkClassName}>
              Đăng ký
            </Link>
          ),
        },
      ];

  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "var(--font-be-vietnam-pro), sans-serif",
          colorBgElevated: "var(--popover)",
          colorText: "var(--popover-foreground)",
        },
      }}
    >
      <Dropdown
        trigger={["click"]}
        placement={placement}
        menu={{
          items:
            authenticated && accountEmail
              ? [
                  {
                    key: "account-info",
                    type: "group",
                    label: (
                      <span className="block max-w-60 whitespace-normal text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">
                        {accountEmail}
                      </span>
                    ),
                    children: items,
                  },
                ]
              : items,
          selectable: false,
          className:
            "min-w-44 rounded-xl! border! border-border! bg-popover! p-1! font-sans! shadow-md!",
          onClick: ({ key }) => {
            if (key === "logout") void handleLogout();
          },
        }}
      >
        {children}
      </Dropdown>
    </ConfigProvider>
  );
}
