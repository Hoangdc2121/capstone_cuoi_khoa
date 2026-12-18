"use client";

import { useEffect, useRef, useState } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import { loadManagedBookingsAction } from "../server/adminBookingActions";

type ManagedBookingData = Awaited<
  ReturnType<typeof loadManagedBookingsAction>
>;

export default function useManagedBookingData(refreshVersion: string) {
  const contentRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<{
    version: string;
    promise: Promise<ManagedBookingData>;
  } | null>(null);

  const [data, setData] = useState<ManagedBookingData>();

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
              (): ManagedBookingData => ({
                ok: false,
                reason: "load",
                status: 502,
                message:
                  "Không thể tải dữ liệu quản lý đặt phòng. Vui lòng thử lại.",
              }),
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