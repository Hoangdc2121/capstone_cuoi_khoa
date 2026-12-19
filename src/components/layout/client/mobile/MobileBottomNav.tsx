"use client";

import { Dropdown } from "antd";
import { LogIn, LogOut, UserPlus, UserRound } from "lucide-react";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";
import { usePathname } from "next/navigation";
import { Fragment } from "react";

import AppButton from "@/components/common/AppButton";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";
import { cn } from "@/lib/utils";

import useHeaderAccount from "../hooks/useHeaderAccount";
import useLogout from "../hooks/useLogout";
import { mobileNavigation } from "../navigation/navigation";
import AccountDropdown from "../components/AccountDropdown";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { authenticated, checking, accountHref, accountLabel, accountEmail } =
    useHeaderAccount();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav
      aria-label="Điều hướng dưới màn hình"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid h-16 w-full max-w-lg grid-cols-5 px-2">
        {mobileNavigation.map((item, index) => {
          const Icon = item.icon;
          const isAccount = item.href === "/profile";
          const waiting = checking && (isAccount || Boolean(item.requiresAuth));
          const active =
            isActive(item.href) ||
            (isAccount && (pathname === "/login" || pathname === "/register"));

          const label = isAccount && authenticated ? accountLabel : item.label;
          const href =
            item.requiresAuth && !authenticated ? "/login" : item.href;

          const className = cn(
            "flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring",
            active
              ? "text-primary!"
              : "text-muted-foreground! hover:text-primary!",
          );

          const content = (
            <>
              <Icon
                size={22}
                strokeWidth={active ? 2.3 : 1.8}
                aria-hidden="true"
                className="shrink-0"
              />
              <span className="max-w-full truncate">{label}</span>
            </>
          );

          return (
            <Fragment key={item.href}>
              {index === 2 && (
                <div className="flex min-w-0 items-center justify-center text-foreground">
                  <AnimatedThemeToggle />
                </div>
              )}

              {waiting ? (
                <div
                  aria-disabled="true"
                  aria-busy="true"
                  className={cn(className, "opacity-50")}
                >
                  {content}
                </div>
              ) : isAccount ? (
                <AccountDropdown
                  authenticated={authenticated}
                  accountHref={accountHref}
                  accountEmail={accountEmail}
                  placement="topRight"
                >
                  <AppButton
                    type="text"
                    htmlType="button"
                    aria-label={`Mở menu tài khoản${authenticated ? ` của ${accountLabel}` : ""}`}
                    aria-haspopup="menu"
                    className={cn(
                      className,
                      "flex! h-full! w-full! items-center! justify-center! px-1! py-0! text-[11px]! font-medium!",
                      "border-0! bg-transparent! shadow-none! hover:bg-transparent! active:bg-transparent! focus-visible:bg-transparent! [&.ant-dropdown-open]:bg-transparent!",
                    )}
                  >
                    <span className="flex w-full min-w-0 flex-col items-center justify-center gap-1 text-center">
                      {content}
                    </span>
                  </AppButton>
                </AccountDropdown>
              ) : (
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={className}
                >
                  {content}
                </Link>
              )}
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
