"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useTransition,
  type ComponentProps,
  type ReactNode,
} from "react";

type NavigateOptions = {
  replace?: boolean;
  scroll?: boolean;
  refresh?: boolean;
};

type Navigate = (href: string, options?: NavigateOptions) => void;

const NavigationContext = createContext<Navigate | null>(null);

export function AppNavigationOverlay({
  message = "Đang mở trang…",
}: {
  message?: string;
}) {
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-0 z-[2000] grid place-items-center bg-[#e93854]"
    >
      <div aria-hidden="true" className="size-56 sm:size-72">
        <DotLottieReact
          src="/video/loading-airplane.lottie"
          autoplay
          loop
          className="h-full w-full"
        />
      </div>

      <span className="sr-only">{message}</span>
    </div>
  );
}

export function AppNavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [navigating, startTransition] = useTransition();

  function navigate(
    href: string,
    { replace = false, scroll = true }: NavigateOptions = {},
  ) {
    startTransition(() => {
      if (replace) {
        router.replace(href, { scroll });
      } else {
        router.push(href, { scroll });
      }
    });
  }

  return (
    <NavigationContext.Provider value={navigate}>
      {children}
      {navigating && <AppNavigationOverlay />}
    </NavigationContext.Provider>
  );
}

export function useAppNavigation() {
  const navigate = useContext(NavigationContext);

  if (!navigate) {
    throw new Error("useAppNavigation phải nằm trong AppNavigationProvider.");
  }

  return navigate;
}

type AppNavigationLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate"
> & {
  href: string;
};

export function AppNavigationLink({
  href,
  replace = false,
  scroll = true,
  ...props
}: AppNavigationLinkProps) {
  const navigate = useAppNavigation();

  return (
    <Link
      {...props}
      href={href}
      replace={replace}
      scroll={scroll}
      onNavigate={(event) => {
        if (href.startsWith("#")) return;

        event.preventDefault();
        navigate(href, { replace, scroll });
      }}
    />
  );
}
