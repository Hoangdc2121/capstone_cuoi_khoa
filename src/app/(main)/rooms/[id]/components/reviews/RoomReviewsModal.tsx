"use client";

import { Empty, Modal } from "antd";

import type { RoomCommentType } from "@/features/rooms/types/comment.types";
import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import RoomReviewItem from "./RoomReviewItem";

type RoomReviewsModalProps = {
  open: boolean;
  comments: RoomCommentType[];
  onClose: () => void;
};

export default function RoomReviewsModal({
  open,
  comments,
  onClose,
}: RoomReviewsModalProps) {
  useMobileModalScrollLock(open);

  return (
    <Modal
      open={open}
      wrapClassName="overscroll-y-contain"
      onCancel={onClose}
      centered
      width={720}
      footer={null}
      title={`Bình luận từ khách (${comments.length})`}
    >
      <div className="mt-4 max-h-[65dvh] min-w-0 overflow-y-auto overscroll-contain pe-2 sm:pe-3">
        {comments.length > 0 ? (
          <ul className="m-0 list-none divide-y divide-border p-0">
            {comments.map((review) => (
              <li key={review.id} className="min-w-0 py-5 first:pt-0 sm:py-6">
                <RoomReviewItem review={review} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span className="text-sm leading-6 text-muted-foreground">
                Chưa có bình luận cho chỗ ở này.
              </span>
            }
            styles={{ image: { height: 28, marginBlockEnd: 6 } }}
            className="m-0! py-4"
          />
        )}
      </div>
    </Modal>
  );
}
