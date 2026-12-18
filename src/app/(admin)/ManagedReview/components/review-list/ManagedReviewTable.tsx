"use client";

import { Dropdown, Table, type TableProps } from "antd";
import { MoreHorizontal, Star } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import type { ManagedComment } from "../../type/managed-comment.types";
import AppAvatar from "@/components/common/AppAvatar";

type ManagedReviewTableProps = {
  items: ManagedComment[];
  selectedReviewId: number | null;
  onDetails: (review: ManagedComment) => void;
  onEdit: (review: ManagedComment) => void;
  onDelete: (review: ManagedComment) => void;
};

export default function ManagedReviewTable({
  items,
  selectedReviewId,
  onDetails,
  onEdit,
  onDelete,
}: ManagedReviewTableProps) {
  const columns: TableProps<ManagedComment>["columns"] = [
    {
      title: "Ngày",
      key: "date",
      width: 108,
      render: (_, review) => (
        <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
          {formatDate(review.ngayBinhLuan)}
        </span>
      ),
    },
    {
      title: "Khách đánh giá",
      key: "reviewer",
      width: "22%",
      render: (_, review) => (
        <div className="flex min-w-0 items-start gap-2.5">
          <AppAvatar
            size={32}
            src={review.reviewerAvatar}
            name={review.reviewerName}
            tone="accent"
          />

          <div className="min-w-0 flex-1">
            <div className="whitespace-normal text-sm leading-5 font-semibold [overflow-wrap:anywhere]">
              {review.reviewerName}
            </div>
            <div className="whitespace-normal text-xs leading-4 text-muted-foreground [overflow-wrap:anywhere]">
              {review.reviewerEmail || "—"}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Phòng",
      dataIndex: "roomName",
      width: "21%",
      render: (roomName: string) => (
        <span className="block whitespace-normal text-sm leading-5 font-medium [overflow-wrap:anywhere]">
          {roomName}
        </span>
      ),
    },
    {
      title: "Nội dung",
      dataIndex: "noiDung",
      render: (content: string) => (
        <p className="m-0! whitespace-pre-wrap text-sm leading-5 [overflow-wrap:anywhere]">
          {content}
        </p>
      ),
    },
    {
      title: "Số sao",
      key: "rating",
      width: 84,
      align: "center",
      render: (_, review) => (
        <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-accent px-2 py-1 text-xs font-semibold tabular-nums text-accent-foreground">
          <Star aria-hidden="true" className="size-3 shrink-0 fill-current" />
          {review.saoBinhLuan}/5
        </span>
      ),
    },
    {
      title: "Thao tác",
      key: "actions",
      width: 82,
      align: "center",
      render: (_, review) => (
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
            className="size-9! rounded-lg!"
          />
        </Dropdown>
      ),
    },
  ];

  return (
    <div
      className="
        hidden min-w-0 overflow-hidden rounded-2xl border border-border bg-card lg:block
        [&_.ant-table]:bg-card!
        [&_.ant-table]:text-card-foreground!
        [&_.ant-table-thead>tr>th]:border-border!
        [&_.ant-table-thead>tr>th]:bg-muted!
        [&_.ant-table-thead>tr>th]:px-3!
        [&_.ant-table-thead>tr>th]:py-3!
        [&_.ant-table-thead>tr>th]:text-xs!
        [&_.ant-table-thead>tr>th]:font-semibold!
        [&_.ant-table-thead>tr>th]:text-muted-foreground!
        [&_.ant-table-thead>tr>th]:before:hidden!
        [&_.ant-table-tbody>tr>td]:border-border!
        [&_.ant-table-tbody>tr>td]:px-3!
        [&_.ant-table-tbody>tr>td]:py-3!
        [&_.ant-table-tbody>tr>td]:align-top!
        [&_.ant-table-tbody>tr>td.ant-table-cell-row-hover]:bg-accent/35!
        [&_.ant-table-tbody>tr.ant-table-row-selected>td]:bg-accent/45!
        [&_.ant-table-tbody>tr.ant-table-row-selected>td:first-child]:shadow-[inset_3px_0_0_var(--primary)]!
      "
    >
      <Table<ManagedComment>
        rowKey="id"
        size="middle"
        tableLayout="fixed"
        columns={columns}
        dataSource={items}
        scroll={{ x: 860 }}
        pagination={false}
        locale={{ emptyText: "Không tìm thấy đánh giá." }}
        rowClassName={(review) =>
          review.id === selectedReviewId ? "ant-table-row-selected" : ""
        }
      />
    </div>
  );
}
