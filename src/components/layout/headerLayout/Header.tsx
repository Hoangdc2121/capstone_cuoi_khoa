"use client";

import { ChevronDown, UserRound } from "lucide-react";
import { AppNavigationLink as Link } from "@/components/common/AppNavigation";

import AppButton from "@/components/common/AppButton";
import BrandLogo from "@/components/common/BrandLogo";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";
import { cn } from "@/lib/utils";

import AppAvatar from "@/components/common/AppAvatar";
import AccountDropdown from "../client/components/AccountDropdown";
import useHeader from "../client/hooks/useHeader";
import useHeaderAccount from "../client/hooks/useHeaderAccount";
import { desktopNavigation } from "../client/navigation/navigation";
import { AppNavigationLink } from "@/components/common/AppNavigation";

export default function Header() {
  const { solid, isActive, handleNavigation } = useHeader();
  const {
    authenticated,
    checking,
    accountHref,
    accountLabel,
    accountEmail,
    accountAvatar,
  } = useHeaderAccount();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300 motion-reduce:transition-none",
          solid
            ? "border-border/60 bg-background/65 backdrop-blur-xl"
            : "border-transparent bg-transparent backdrop-blur-none",
        )}
      >
        <Reveal animation="down" duration={1.4} delay={0.2}>
          <Container className="flex h-16 items-center justify-between gap-4 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
            <div className="flex min-w-0 items-center justify-start">
              <BrandLogo className="h-12 lg:h-16" imageClassName="h-full" />
            </div>

            <div className="hidden lg:block">
              <nav
                aria-label="Điều hướng chính"
                className="flex items-center justify-center gap-6 px-4 py-3 xl:gap-8"
              >
                {desktopNavigation.map((item) => {
                  const active = isActive(item.href);
                  const waiting = checking && Boolean(item.requiresAuth);
                  const href =
                    item.requiresAuth && !authenticated ? "/login" : item.href;

                  const className = cn(
                    "animated-underline whitespace-nowrap py-1 text-sm font-medium no-underline! transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                    solid
                      ? active
                        ? "text-[#e9a8b8]!"
                        : "text-foreground! hover:text-[#e9a8b8]!"
                      : active
                        ? "text-primary!"
                        : "text-primary-foreground! hover:text-primary!",
                  );

                  if (waiting) {
                    return (
                      <span
                        key={item.href}
                        aria-disabled="true"
                        aria-busy="true"
                        className={cn(className, "opacity-50")}
                      >
                        {item.label}
                      </span>
                    );
                  }

                  return (
                    <AppNavigationLink
                      key={item.href}
                      href={href}
                      onClick={() => handleNavigation(href)}
                      aria-current={active ? "page" : undefined}
                      className={className}
                    >
                      {item.label}
                    </AppNavigationLink>
                  );
                })}
              </nav>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-3 sm:gap-4">
              <div
                className={cn(
                  "hidden shrink-0 items-center rounded-full text-foreground lg:flex",
                  !solid && "bg-background/80 backdrop-blur-sm",
                )}
              >
                <AnimatedThemeToggle />
              </div>

              {checking ? (
                <div
                  role="status"
                  aria-label="Đang kiểm tra tài khoản"
                  className={cn(
                    "hidden h-10 w-28 rounded-full lg:block",
                    solid ? "bg-muted" : "bg-primary-foreground/20",
                  )}
                />
              ) : (
                <div className="hidden shrink-0 lg:block">
                  <AccountDropdown
                    authenticated={authenticated}
                    accountHref={accountHref}
                  >
                    {authenticated ? (
                      <AppButton
                        type="primary"
                        htmlType="button"
                        aria-haspopup="menu"
                        className="group h-auto! min-h-11! max-w-64 gap-2.5! rounded-full! border-0! bg-primary-hover! px-4! py-2! text-primary-foreground! transition-colors hover:bg-primary-active! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <AppAvatar
                          size={32}
                          src={accountAvatar}
                          icon={<UserRound size={16} aria-hidden="true" />}
                          className="bg-primary-foreground/15! text-primary-foreground!"
                        />

                        <span className="flex min-w-0 flex-col items-start text-left">
                          <span className="whitespace-normal text-sm font-semibold leading-5 [overflow-wrap:anywhere]">
                            {accountLabel}
                          </span>

                          {accountEmail && (
                            <span
                              title={accountEmail}
                              className="max-w-full truncate text-xs font-normal leading-4 opacity-85"
                            >
                              {accountEmail}
                            </span>
                          )}
                        </span>

                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5 motion-reduce:transition-none"
                        />
                      </AppButton>
                    ) : (
                      <AppButton
                        type="text"
                        htmlType="button"
                        aria-label="Mở menu tài khoản"
                        aria-haspopup="menu"
                        className={cn(
                          "inline-flex! size-11! items-center justify-center rounded-full! border! p-0! transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                          solid
                            ? "border-border! bg-card! text-foreground! hover:bg-accent!"
                            : "border-primary-foreground/30! bg-primary-foreground/10! text-primary-foreground! hover:bg-primary-foreground/20!",
                        )}
                      >
                        <UserRound size={20} aria-hidden="true" />
                      </AppButton>
                    )}
                  </AccountDropdown>
                </div>
              )}
            </div>
          </Container>
        </Reveal>
      </div>
    </header>
  );
}
