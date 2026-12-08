"use client";

import { useEffect, useState } from "react";

type AvailabilityResult = {
  key: string;
  ids: Set<number>;
  error: string | null;
};

export default function useUnavailableRooms(
  checkIn: string | null,
  checkOut: string | null,
  enabled: boolean,
) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<AvailabilityResult>();

  const hasDateFilter = checkIn !== null || checkOut !== null;

  const query =
    enabled && hasDateFilter
      ? new URLSearchParams({
          checkIn: checkIn ?? "",
          checkOut: checkOut ?? "",
        }).toString()
      : null;

  const key = query === null ? null : `${query}&attempt=${attempt}`;
  const current = key !== null && result?.key === key ? result : undefined;

  useEffect(() => {
    if (query === null || key === null) return;

    const requestKey = key;
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`/api/booking/unavailable-rooms?${query}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        const body = await response.json().catch(() => null);

        if (
          !response.ok ||
          body?.success !== true ||
          !Array.isArray(body.data) ||
          !body.data.every(Number.isSafeInteger)
        ) {
          throw new Error(
            typeof body?.error?.message === "string"
              ? body.error.message
              : "Không thể kiểm tra lịch phòng.",
          );
        }

        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            ids: new Set<number>(body.data),
            error: null,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            ids: new Set<number>(),
            error:
              error instanceof Error
                ? error.message
                : "Không thể kiểm tra lịch phòng.",
          });
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [key, query]);

  return {
    hasDateFilter,
    unavailableRoomIds: current?.ids,
    loading: key !== null && current === undefined,
    error: current?.error ?? null,
    retry: () => setAttempt((currentAttempt) => currentAttempt + 1),
  };
}