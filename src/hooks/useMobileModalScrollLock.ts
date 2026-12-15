"use client";

import { useEffect } from "react";

let activeLocks = 0;
let restorePage: (() => void) | undefined;

export default function useMobileModalScrollLock(open: boolean) {
  useEffect(() => {
    if (!open || !window.matchMedia("(pointer: coarse)").matches) return;

    if (activeLocks === 0) {
      const { style } = document.body;
      const { scrollX, scrollY } = window;
      const previous = {
        position: style.position,
        top: style.top,
        left: style.left,
        right: style.right,
        overflow: style.overflow,
      };

      Object.assign(style, {
        position: "fixed",
        top: `${-scrollY}px`,
        left: "0",
        right: "0",
        overflow: "hidden",
      });

      restorePage = () => {
        Object.assign(style, previous);
        window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
      };
    }

    activeLocks += 1;

    return () => {
      activeLocks -= 1;

      if (activeLocks === 0) {
        restorePage?.();
        restorePage = undefined;
      }
    };
  }, [open]);
}