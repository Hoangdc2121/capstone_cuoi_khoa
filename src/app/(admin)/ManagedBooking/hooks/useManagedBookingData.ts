"use client";

import { useEffect, useRef, useState } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import { loadManagedBookingsAction } from "../server/adminBookingActions";
import type { AdminBookingsResult } from "../types/adminBooking.types";

export default function useManagedBookingData(refreshVersion: string) {
  const contentRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<{
    version: string;
    promise: Promise<AdminBookingsResult>;
  } | null>(null);

  const [data, setData] = useState<AdminBookingsResult>();

  const shouldLoad = useIntersectionObserver(contentRef, {
    rootMargin: "0px 0px 200px 0px",
    threshold: 0,
    once: true,
  });

  useEffect(() => {
    if (!shouldLoad) return;

    const previousRequest = requestRef.current;
    const request =
      previousRequest?.version === refreshVersion
        ? previousRequest
        : {
            version: refreshVersion,
            promise: loadManagedBookingsAction().catch(
              (): AdminBookingsResult => ({ ok: false, reason: "load" }),
            ),
          };

    requestRef.current = request;

    let active = true;

    void request.promise.then((result) => {
      if (active) setData(result);
    });

    return () => {
      active = false;
    };
  }, [refreshVersion, shouldLoad]);

  return { contentRef, data };
}