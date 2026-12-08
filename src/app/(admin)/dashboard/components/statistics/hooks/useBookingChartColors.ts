"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function useBookingChartColors() {
  const { resolvedTheme } = useTheme();
  const [colors, setColors] = useState<[string, string] | null>(null);

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);

    setColors([
      styles.getPropertyValue("--primary").trim(),
      styles.getPropertyValue("--secondary").trim(),
    ]);
  }, [resolvedTheme]);

  return {
    colors,
    chartTheme: resolvedTheme === "dark" ? "classicDark" : "classic",
  };
}