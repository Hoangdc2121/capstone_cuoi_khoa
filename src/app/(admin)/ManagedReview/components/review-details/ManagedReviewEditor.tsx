"use client";

import { Alert, Modal } from "antd";

import ReviewFields from "@/features/rooms/components/ReviewFields";

import type { ManagedReviewDialog } from "../../hooks/useManagedReviewEditor";

type ManagedReviewEditorProps = {
  dialog: ManagedReviewDialog | null;
  pending: boolean;
  error: string | null;
  onContentChange: (content: string) => void;
  onRatingChange: (rating: number) => void;
  onClose: () => void;
  onSubmit: () => Promise<void>;
};

export default function ManagedReviewEditor({
  dialog,
  pending,
  error,
  onContentChange,
  onRatingChange,
  onClose,
  onSubmit,
}: ManagedReviewEditorProps) {
  const isDeleting = dialog?.mode === "delete";

  return (
    <Modal
      open={dialog !== null}
      title={isDeleting ? "Xóa đánh giá" : "Sửa đánh giá"}
      okText={isDeleting ? "Xóa đánh giá" : "Lưu thay đổi"}
      cancelText="Hủy"
      okButtonProps={{
        danger: isDeleting,
        className: "h-10! rounded-xl! px-4! font-semibold!",
      }}
      cancelButtonProps={{
        disabled: pending,
        className: "h-10! rounded-xl! px-4!",
      }}
      confirmLoading={pending}
      closable={!pending}
      keyboard={!pending}
      mask={{ closable: !pending }}
      wrapClassName="overscroll-y-contain"
      onCancel={onClose}
      onOk={() => void onSubmit()}
    >
      {dialog && (
        <div aria-busy={pending} className="grid min-w-0 gap-5 py-2">
          {error && <Alert type="error" showIcon title={error} />}

          {dialog.mode === "edit" ? (
            <ReviewFields
              rating={dialog.rating}
              content={dialog.content}
              disabled={pending}
              contentLabel={`Bình luận của ${dialog.review.reviewerName}`}
              placeholder="Nhập nội dung đánh giá…"
              onRatingChange={onRatingChange}
              onContentChange={onContentChange}
            />
          ) : (
            <p className="m-0! rounded-xl bg-muted/50 p-4 text-sm leading-6 [overflow-wrap:anywhere]">
              Bạn có muốn xóa đánh giá của{" "}
              <strong>{dialog.review.reviewerName}</strong> cho phòng{" "}
              <strong>{dialog.review.roomName}</strong>?
            </p>
          )}
        </div>
      )}
    </Modal>
  );
}
