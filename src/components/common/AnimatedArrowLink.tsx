import { AppNavigationLink as Link } from "@/components/common/AppNavigation";
import type { ComponentProps, ReactNode } from "react";

type AnimatedArrowLinkProps = {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export default function AnimatedArrowLink({
  href,
  children,
  icon,
  className = "",
}: AnimatedArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${className}`}
    >
      <span className="animated-underline text-accent-foreground transition-colors group-hover:text-primary group-hover:after:scale-x-100 group-focus-visible:text-primary group-focus-visible:after:scale-x-100">
        {children}
      </span>

      {icon && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 text-accent-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary"
        >
          {icon}
        </span>
      )}
    </Link>
  );
}
