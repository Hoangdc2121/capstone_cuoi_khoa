"use client";

import { Drawer, Grid, Pagination } from "antd";
import { useState } from "react";

import Reveal from "@/components/common/Reveal";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";
import { notifySuccess } from "@/utils/notification";

import useManagedReviewEditor from "../hooks/useManagedReviewEditor";
import useManagedReviews from "../hooks/useManagedReviews";
import ManagedReviewsSkeleton from "../skeleton/ManagedReviewsSkeleton";
import type { ManagedComment } from "../type/managed-comment.types";
import ManagedReviewDetails from "./review-details/ManagedReviewDetails";
import ManagedReviewEditor from "./review-details/ManagedReviewEditor";
import ManagedReviewMobileList from "./review-list/ManagedReviewMobileList";
import ManagedReviewTable from "./review-list/ManagedReviewTable";
import ManagedReviewToolbar from "./review-list/ManagedReviewToolbar";

export default function ManagedReviewsContent() {
  const {
    items,
    total,
    pageIndex,
    pageSize,
    roomOptions,
    keyword,
    roomId,
    loading,
    initialLoading,
    error,
    errorStatus,
    accessDenied,
    changePage,
    search,
    changeRoom,
    retry,
  } = useManagedReviews();

  const { sm, xxl } = Grid.useBreakpoint();
  const [selectedReviewId, setSelectedReviewId] = useState<number | null>(null);

  const selectedReview =
    items.find((review) => review.id === selectedReviewId) ??
    (xxl ? (items[0] ?? null) : null);

  const editor = useManagedReviewEditor({
    onSaved: retry,
    onDeleted: (reviewId) => {
      setSelectedReviewId((currentId) =>
        currentId === reviewId ? null : currentId,
      );
      retry();
    },
    onSuccess: (message) => {
      notifySuccess(message);
    },
  });

  function openDetails(review: ManagedComment) {
    setSelectedReviewId(review.id);
  }

  function closeDetails() {
    setSelectedReviewId(null);
  }

  if (initialLoading) {
    return <ManagedReviewsSkeleton />;
  }

  return (
    <section aria-label="Danh sách đánh giá" className="grid min-w-0 gap-4">
      {!accessDenied && (
        <ManagedReviewToolbar
          keyword={keyword}
          roomId={roomId}
          roomOptions={roomOptions}
          total={error ? null : total}
          onSearch={(value) => {
            closeDetails();
            search(value);
          }}
          onRoomChange={(nextRoomId) => {
            closeDetails();
            changeRoom(nextRoomId);
          }}
        />
      )}

      {loading ? (
        <ManagedReviewsSkeleton resultsOnly />
      ) : error ? (
        <AdminErrorState message={error} status={errorStatus} onRetry={retry} />
      ) : (
        <Reveal
          animation="up"
          duration={0.35}
          from={{ opacity: 0, y: 12 }}
          className="min-w-0"
        >
          <div
            className={
              xxl
                ? "grid min-w-0 grid-cols-[minmax(0,1fr)_320px] items-start gap-4"
                : "min-w-0"
            }
          >
            <div className="grid min-w-0 gap-4">
              <ManagedReviewTable
                items={items}
                selectedReviewId={selectedReview?.id ?? null}
                onDetails={openDetails}
                onEdit={editor.openEdit}
                onDelete={editor.openDelete}
              />

              <ManagedReviewMobileList
                items={items}
                onDetails={openDetails}
                onEdit={editor.openEdit}
                onDelete={editor.openDelete}
              />

              {total > pageSize && (
                <nav
                  aria-label="Phân trang danh sách đánh giá"
                  className="flex justify-center sm:justify-end"
                >
                  <Pagination
                    current={pageIndex}
                    pageSize={pageSize}
                    total={total}
                    showSizeChanger={false}
                    responsive
                    onChange={(nextPage) => {
                      closeDetails();
                      changePage(nextPage);
                    }}
                  />
                </nav>
              )}
            </div>

            {xxl && (
              <aside
                aria-label="Chi tiết đánh giá"
                className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground"
              >
                <ManagedReviewDetails
                  review={selectedReview}
                  onEdit={editor.openEdit}
                  onDelete={editor.openDelete}
                />
              </aside>
            )}
          </div>
        </Reveal>
      )}

      <Drawer
        placement="right"
        size={sm ? 420 : "100%"}
        open={
          !xxl &&
          !loading &&
          !error &&
          selectedReview !== null &&
          editor.dialog === null
        }
        title="Chi tiết đánh giá"
        onClose={closeDetails}
      >
        <ManagedReviewDetails
          review={selectedReview}
          onEdit={editor.openEdit}
          onDelete={editor.openDelete}
        />
      </Drawer>

      <ManagedReviewEditor
        dialog={editor.dialog}
        pending={editor.pending}
        error={editor.error}
        onContentChange={editor.changeContent}
        onRatingChange={editor.changeRating}
        onClose={editor.close}
        onSubmit={editor.submit}
      />
    </section>
  );
}
