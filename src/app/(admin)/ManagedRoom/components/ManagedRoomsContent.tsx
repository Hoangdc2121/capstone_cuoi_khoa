"use client";

import AdminErrorState from "@/components/layout/admin/AdminErrorState";

import useManagedRoomsData from "../hooks/useManagedRoomsData";
import ManagedRoomGrid from "./ManagedRoomGrid";
import ManagedRoomPagination from "./ManagedRoomPagination";

type ManagedRoomsContentProps = {
  refreshVersion: string;
};

export default function ManagedRoomsContent({
  refreshVersion,
}: ManagedRoomsContentProps) {
  const {
    roomsRef,
    keyword,
    loading,
    toolbarLoading,
    pageData,
    result,
    total,
    accessDenied,
    error,
    retry,
  } = useManagedRoomsData(refreshVersion);

  return (
    <div ref={roomsRef} className="min-w-0">
      {!accessDenied && (loading || result) ? (
        <>
          {!loading && pageData?.destinations === null && (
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
            destinations={pageData?.destinations ?? []}
            loading={loading}
            toolbarLoading={toolbarLoading}
          />

          {!loading && result && pageData && pageData.totalPages > 1 && (
            <ManagedRoomPagination
              page={pageData.page}
              pageSize={pageData.pageSize}
              total={result.total}
              keyword={pageData.keyword}
            />
          )}
        </>
      ) : (
        <AdminErrorState
          message={error.message}
          status={error.status}
          onRetry={retry}
        />
      )}
    </div>
  );
}
