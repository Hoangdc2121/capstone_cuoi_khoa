import { AppNavigationLink as Link } from "@/components/common/AppNavigation";
import { AnimatedThemeToggle } from "@/components/ui/animated-theme-toggle";
import { AppNavigationLink } from "@/components/common/AppNavigation";

export default function AuthHeader() {
  return (
    <section>
      {/* Mobile và tablet */}
      <header className="relative h-72 shrink-0 overflow-hidden rounded-b-3xl sm:h-80 lg:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <img
            src="/img/light_auth.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 dark:opacity-0"
          />

          <img
            src="/img/dark_auth.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-700 dark:opacity-100"
          />

          <div className="hero-background-overlay absolute inset-0" />
        </div>
        <Link
          href="/"
          aria-label="Ở Đâu — Về trang chủ"
          className="group absolute left-0 top-0 rounded-br-2xl bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <img
            src="/img/logo.png"
            alt="Ở Đâu"
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <div className="absolute right-3 top-3">
          <AnimatedThemeToggle />
        </div>
      </header>

      {/* Desktop */}
      <header className="hidden items-center justify-between gap-4 lg:flex">
        <AppNavigationLink
          href="/"
          aria-label="Ở Đâu — Về trang chủ"
          className="group inline-flex shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <img
            src="/img/logo.png"
            alt="Ở Đâu"
            className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </AppNavigationLink>

        <AnimatedThemeToggle />
      </header>
    </section>
  );
}
