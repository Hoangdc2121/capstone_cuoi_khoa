"use client";

import { Alert } from "antd";
import { useEffect, useRef, useState } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import loadManagedRoomsAction from "../server/loadManagedRoomsAction";
import type { ManagedRoomsSearchParams } from "../server/loadManagedRoomsPage";
import ManagedRoomGrid from "./ManagedRoomGrid";
import ManagedRoomPagination from "./ManagedRoomPagination";

type ManagedRoomsData = Awaited<ReturnType<typeof loadManagedRoomsAction>>;

type ManagedRoomsContentProps = {
  params: ManagedRoomsSearchParams;
  refreshVersion: string;
};

export default function ManagedRoomsContent({
  params,
  refreshVersion,
}: ManagedRoomsContentProps) {
  const roomsRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<{
    version: string;
    promise: Promise<ManagedRoomsData>;
  } | null>(null);

  const [loaded, setLoaded] = useState<{
    version: string;
    data: ManagedRoomsData;
  }>();

  const page = typeof params.page === "string" ? params.page : "";
  const keyword = typeof params.q === "string" ? params.q.trim() : "";

  const shouldLoadRooms = useIntersectionObserver(roomsRef, {
    rootMargin: "0px 0px 200px 0px",
    threshold: 0,
    once: true,
  });

  useEffect(() => {
    if (!shouldLoadRooms) return;

    const previousRequest = requestRef.current;
    const request =
      previousRequest?.version === refreshVersion
        ? previousRequest
        : {
            version: refreshVersion,
            promise: loadManagedRoomsAction({ page, q: keyword }).catch(
              () => null,
            ),
          };

    requestRef.current = request;

    let active = true;

    void request.promise.then((data) => {
      if (active) {
        setLoaded({ version: request.version, data });
      }
    });

    return () => {
      active = false;
    };
  }, [page, keyword, refreshVersion, shouldLoadRooms]);

  const loading = loaded?.version !== refreshVersion;
  const toolbarLoading = loaded === undefined;
  const data = loaded?.data;
  const result = data?.result;
  const total = data?.keyword === keyword ? (result?.total ?? null) : null;

  return (
    <div ref={roomsRef} className="min-w-0">
      {loading || result ? (
        <>
          {!loading && data?.destinations === null && (
            <p
              role="alert"
              className="m-0! mb-4! rounded-xl border border-border bg-card px-4 py-3 text-sm text-destructive"
            >
              Chưa tải được danh sách khu vực. Vui lòng tải lại trang để chọn
              khu vực cho phòng.
            </p>
          )}

          <ManagedRoomGrid
            rooms={result?.rooms ?? []}
            total={total}
            keyword={keyword}
            destinations={data?.destinations ?? []}
            loading={loading}
            toolbarLoading={toolbarLoading}
          />

          {!loading && data?.result && data.totalPages > 1 && (
            <ManagedRoomPagination
              page={data.page}
              pageSize={data.pageSize}
              total={data.result.total}
              keyword={data.keyword}
            />
          )}
        </>
      ) : (
        <Alert
          type="error"
          showIcon
          title="Chưa tải được danh sách phòng. Vui lòng tải lại trang."
          className="mt-5"
        />
      )}
    </div>
  );
}
