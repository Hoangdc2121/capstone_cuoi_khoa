"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import loadManagedRoomsAction from "../server/loadManagedRoomsAction";

const roomsLoadFailure = {
  ok: false,
  status: 502,
  message: "Không thể tải danh sách phòng. Vui lòng thử lại.",
} as const;

type ManagedRoomsData =
  | Awaited<ReturnType<typeof loadManagedRoomsAction>>
  | typeof roomsLoadFailure;

export default function useManagedRoomsData(refreshVersion: string) {
  const searchParams = useSearchParams();
  const roomsRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<{
    key: string;
    promise: Promise<ManagedRoomsData>;
  } | null>(null);

  const [loaded, setLoaded] = useState<{
    key: string;
    data: ManagedRoomsData;
  }>();
  const [reloadCount, setReloadCount] = useState(0);

  const page = searchParams.get("pageIndex") ?? searchParams.get("page") ?? "";
  const keyword = (
    searchParams.get("keyword") ?? searchParams.get("q") ?? ""
  ).trim();

  const requestKey = JSON.stringify([
    refreshVersion,
    page,
    keyword,
    reloadCount,
  ]);

  const shouldLoadRooms = useIntersectionObserver(roomsRef, {
    rootMargin: "0px 0px 200px 0px",
    threshold: 0,
    once: true,
  });

  useEffect(() => {
    if (!shouldLoadRooms) return;

    const previousRequest = requestRef.current;
    const request =
      previousRequest?.key === requestKey
        ? previousRequest
        : {
            key: requestKey,
            promise: loadManagedRoomsAction({ page, q: keyword }).catch(
              () => roomsLoadFailure,
            ),
          };

    requestRef.current = request;

    let active = true;

    void request.promise.then((data) => {
      if (active) {
        setLoaded({ key: request.key, data });
      }
    });

    return () => {
      active = false;
    };
  }, [page, keyword, requestKey, shouldLoadRooms]);

  const loading = loaded?.key !== requestKey;
  const data = loaded?.data;
  const failure = data && "ok" in data ? data : null;
  const pageData = data && !("ok" in data) ? data : null;
  const result = pageData?.result;

  function retry() {
    setReloadCount((count) => count + 1);
  }

  return {
    roomsRef,
    keyword,
    loading,
    toolbarLoading: loaded === undefined,
    pageData,
    result,
    total: pageData?.keyword === keyword ? (result?.total ?? null) : null,
    accessDenied: failure?.status === 401 || failure?.status === 403,
    error: failure ?? roomsLoadFailure,
    retry,
  };
}