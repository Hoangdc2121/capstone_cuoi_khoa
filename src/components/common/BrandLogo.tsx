import { AppNavigationLink as Link } from "@/components/common/AppNavigation";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  href?: string;
  ariaLabel?: string;
};

export default function BrandLogo({
  className,
  imageClassName,
  href = "/",
  ariaLabel = "Ở Đâu — Về trang chủ",
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex h-16 shrink-0 items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      )}
    >
      <img
        src="/img/logo.png"
        alt="Ở Đâu"
        className={cn(
          "block h-full w-auto object-contain transition-transform duration-300 ease-out hover:scale-105 motion-reduce:transition-none",
          imageClassName,
        )}
      />
    </Link>
  );
}
