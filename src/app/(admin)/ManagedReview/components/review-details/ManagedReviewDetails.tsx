"use client";

import { Empty } from "antd";
import { CalendarDays, ImageOff, Star } from "lucide-react";
import { useState } from "react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import type { ManagedComment } from "../../type/managed-comment.types";
import AppAvatar from "@/components/common/AppAvatar";

type ManagedReviewDetailsProps = {
  review: ManagedComment | null;
  onEdit: (review: ManagedComment) => void;
  onDelete: (review: ManagedComment) => void;
};

export default function ManagedReviewDetails({
  review,
  onEdit,
  onDelete,
}: ManagedReviewDetailsProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  if (!review) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description="Chọn một đánh giá để xem chi tiết."
        className="mx-0! my-6!"
      />
    );
  }

  const { reviewerName, reviewerEmail, reviewerAvatar, saoBinhLuan, roomName } =
    review;
  const roomImage = review.roomImage?.trim() || "";

  return (
    <div className="grid min-w-0 gap-4">
      <header className="grid min-w-0 justify-items-center gap-2 border-b border-border pb-4 text-center">
        <div className="relative mb-2">
          <AppAvatar
            size={72}
            src={reviewerAvatar}
            name={reviewerName}
            tone="accent"
            className="text-xl! font-semibold!"
          />

          <span className="absolute -right-1 -bottom-1 inline-flex items-center gap-1 rounded-full border-2 border-card bg-primary px-2 py-0.5 text-xs font-semibold tabular-nums text-primary-foreground">
            <Star aria-hidden="true" className="size-3 fill-current" />
            {saoBinhLuan}/5
          </span>
        </div>

        <div className="min-w-0 max-w-full">
          <h3 className="m-0! text-base! font-semibold! [overflow-wrap:anywhere]">
            {reviewerName}
          </h3>

          {reviewerEmail && (
            <p className="m-0! text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">
              {reviewerEmail}
            </p>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
          <CalendarDays aria-hidden="true" className="size-3.5 shrink-0" />
          {formatDate(review.ngayBinhLuan)}
        </span>
      </header>

      <figure className="m-0 overflow-hidden rounded-xl border border-border bg-card">
        <figcaption className="border-b border-border px-4 py-3">
          <span className="block text-xs font-medium text-muted-foreground">
            Tên phòng
          </span>
          <span className="mt-0.5 block text-sm leading-5 font-semibold [overflow-wrap:anywhere]">
            {roomName}
          </span>
        </figcaption>

        <div className="overflow-hidden bg-muted">
          {roomImage && roomImage !== failedImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- URL ảnh phòng được API cung cấp.
            <img
              src={roomImage}
              alt={`Ảnh phòng ${roomName}`}
              className="block h-auto w-full"
              onError={() => setFailedImage(roomImage)}
            />
          ) : (
            <div className="flex aspect-[16/9] items-center justify-center gap-2 px-3 text-sm text-muted-foreground">
              <ImageOff aria-hidden="true" className="size-4 shrink-0" />
              Ảnh phòng không khả dụng
            </div>
          )}
        </div>
      </figure>

      <div className="min-w-0 rounded-xl bg-muted/50 p-3">
        <h4 className="m-0! text-sm! font-semibold! [overflow-wrap:anywhere]">
          Bình luận của {reviewerName}
        </h4>

        <p className="m-0! mt-1.5! whitespace-pre-wrap text-sm leading-6 [overflow-wrap:anywhere]">
          {review.noiDung.trim()
            ? review.noiDung
            : "Khách chưa để lại nội dung bình luận."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <AppButton
          type="primary"
          htmlType="button"
          onClick={() => onEdit(review)}
          className="w-full"
        >
          Sửa đánh giá
        </AppButton>

        <AppButton
          type="default"
          htmlType="button"
          danger
          onClick={() => onDelete(review)}
          className="w-full"
        >
          Xóa đánh giá
        </AppButton>
      </div>
    </div>
  );
}
