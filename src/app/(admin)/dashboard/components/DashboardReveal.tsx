"use client";

import { useRef, type ComponentProps } from "react";

import Reveal from "@/components/common/Reveal";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

type DashboardRevealProps = Pick<
  ComponentProps<typeof Reveal>,
  "children" | "animation" | "duration" | "delay" | "from"
>;

export default function DashboardReveal({
  children,
  animation = "up",
  duration = 0.55,
  ...revealProps
}: DashboardRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const visible = useIntersectionObserver(ref, {
    rootMargin: "0px 0px -64px 0px",
    threshold: 0,
    once: true,
  });

  return (
    <div ref={ref} className="min-w-0">
      <Reveal
        {...revealProps}
        animation={animation}
        visible={visible}
        duration={duration}
      >
        {children}
      </Reveal>
    </div>
  );
}
