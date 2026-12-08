"use client";

import type { ReactNode } from "react";

import Reveal from "@/components/common/Reveal";
import useScrollReveal from "@/hooks/useScrollReveal";

type ProfileBookingRowProps = {
  children: ReactNode;
};

export default function ProfileBookingRow({
  children,
}: ProfileBookingRowProps) {
  const { ref, visible } = useScrollReveal<HTMLLIElement>();

  return (
    <li ref={ref} className="min-w-0 py-3 first:pt-0 sm:py-4">
      <Reveal
        animation="up"
        visible={visible}
        duration={0.5}
        from={{ opacity: 0, y: 16 }}
        to={{ opacity: 1, y: 0 }}
      >
        {children}
      </Reveal>
    </li>
  );
}
