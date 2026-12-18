"use client";

import { Dropdown, Empty } from "antd";
import { MoreHorizontal, Star } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import type { ManagedComment } from "../../type/managed-comment.types";
import AppAvatar from "@/components/common/AppAvatar";

type ManagedReviewMobileListProps = {
  items: ManagedComment[];
  onDetails: (review: ManagedComment) => void;
  onEdit: (review: ManagedComment) => void;
  onDelete: (review: ManagedComment) => void;
};

export default function ManagedReviewMobileList({
  items,
  onDetails,
  onEdit,
  onDelete,
}: ManagedReviewMobileListProps) {
  if (items.length === 0) {
    return (
      <div className="min-w-0 lg:hidden">
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="Không tìm thấy đánh giá."
          className="m-0! py-6"
        />
      </div>
    );
  }

  return (
    <ul className="m-0 grid min-w-0 list-none gap-2.5 p-0 lg:hidden">
      {items.map((review) => (
        <li
          key={review.id}
          className="grid min-w-0 gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AppAvatar
              size={36}
              src={review.reviewerAvatar}
              name={review.reviewerName}
              tone="accent"
            />

            <div className="min-w-0 flex-1">
              <p className="m-0! text-sm leading-5 font-semibold [overflow-wrap:anywhere]">
                {review.reviewerName}
              </p>
              <p className="m-0! text-xs leading-4 text-muted-foreground [overflow-wrap:anywhere]">
                {review.reviewerEmail || "—"}
              </p>
            </div>

            <Dropdown
              trigger={["click"]}
              placement="bottomRight"
              menu={{
                items: [
                  { key: "details", label: "Chi tiết" },
                  { key: "edit", label: "Chỉnh sửa" },
                  { key: "delete", label: "Xóa đánh giá", danger: true },
                ],
                onClick: ({ key }) => {
                  switch (key) {
                    case "details":
                      onDetails(review);
                      break;
                    case "edit":
                      onEdit(review);
                      break;
                    case "delete":
                      onDelete(review);
                      break;
                  }
                },
              }}
            >
              <AppButton
                type="text"
                htmlType="button"
                aria-label={`Thao tác với đánh giá của ${review.reviewerName}`}
                aria-haspopup="menu"
                icon={<MoreHorizontal size={18} aria-hidden="true" />}
                className="size-11! shrink-0"
              />
            </Dropdown>
          </div>

          <div className="grid min-w-0 gap-1 border-t border-border pt-3">
            <p className="m-0! text-sm leading-5 font-medium [overflow-wrap:anywhere]">
              {review.roomName}
            </p>
            <p className="m-0! line-clamp-2 text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere]">
              {review.noiDung}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs tabular-nums text-muted-foreground">
              {formatDate(review.ngayBinhLuan)}
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-xs font-semibold tabular-nums text-accent-foreground">
              <Star
                aria-hidden="true"
                className="size-3 shrink-0 fill-current"
              />
              {review.saoBinhLuan}/5
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
