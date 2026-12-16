"use client";

import { Avatar, Table, Tag, type TableProps } from "antd";
import { ChevronRight, UserRound } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import type { AdminBookingRow } from "../../types/adminBooking.types";
import AdminBookingMobileList from "./AdminBookingMobileList";

type AdminBookingTableProps = {
  bookings: AdminBookingRow[];
  total: number;
  scheduleDate?: string;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onDetails: (booking: AdminBookingRow) => void;
};

type BookingColumns = NonNullable<TableProps<AdminBookingRow>["columns"]>;

const bookingColumns: BookingColumns = [
  {
    title: "Mã đơn",
    dataIndex: "id",
    width: 100,
    render: (id: number) => (
      <span className="whitespace-nowrap font-medium tabular-nums">#{id}</span>
    ),
  },
  {
    title: "Khách đặt",
    key: "guest",
    width: 190,
    render: (_, booking) => (
      <div className="flex min-w-0 items-center gap-2">
        <Avatar
          size={32}
          src={booking.guestAvatar ?? undefined}
          alt=""
          icon={<UserRound size={16} aria-hidden="true" />}
          className="shrink-0 bg-muted! text-muted-foreground!"
        />

        <div className="min-w-0 flex-1">
          <div className="truncate font-medium" title={booking.guestName}>
            {booking.guestName}
          </div>
          <div className="truncate text-xs tabular-nums text-muted-foreground">
            Mã khách #{booking.maNguoiDung}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Phòng",
    dataIndex: "roomName",
    width: 260,
    ellipsis: true,
  },
  {
    title: "Ngày nhận",
    dataIndex: "ngayDen",
    width: 120,
    render: (date: string) => (
      <span className="whitespace-nowrap tabular-nums">{formatDate(date)}</span>
    ),
  },
  {
    title: "Ngày trả",
    dataIndex: "ngayDi",
    width: 120,
    render: (date: string) => (
      <span className="whitespace-nowrap tabular-nums">{formatDate(date)}</span>
    ),
  },
  {
    title: "Số khách",
    dataIndex: "soLuongKhach",
    width: 95,
    align: "center",
  },
];

export default function AdminBookingTable({
  bookings,
  total,
  scheduleDate,
  page,
  pageSize,
  onPageChange,
  onDetails,
}: AdminBookingTableProps) {
  const columns: BookingColumns = [...bookingColumns];

  if (scheduleDate) {
    columns.push({
      title: "Lịch trong ngày",
      key: "activity",
      width: 150,
      render: (_, booking) => (
        <div className="flex flex-wrap gap-1">
          {booking.ngayDen.slice(0, 10) === scheduleDate && (
            <Tag color="green" className="m-0!">
              Nhận phòng
            </Tag>
          )}
          {booking.ngayDi.slice(0, 10) === scheduleDate && (
            <Tag color="blue" className="m-0!">
              Trả phòng
            </Tag>
          )}
        </div>
      ),
    });
  }

  columns.push({
    title: "Thao tác",
    key: "actions",
    width: 110,
    align: "right",
    render: (_, booking) => (
      <AppButton
        type="text"
        htmlType="button"
        aria-label={`Xem chi tiết đơn #${booking.id}`}
        onClick={() => onDetails(booking)}
        className="inline-flex! h-auto! items-center! gap-1! rounded-md! px-1.5! py-1! text-xs! font-medium whitespace-nowrap text-accent-foreground! hover:text-primary! focus-visible:outline-2 focus-visible:outline-ring"
      >
        Chi tiết
        <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
      </AppButton>
    ),
  });

  return (
    <div className="min-w-0 max-w-full">
      <div className="lg:hidden">
        <AdminBookingMobileList
          bookings={bookings}
          total={total}
          {...(scheduleDate !== undefined ? { scheduleDate } : {})}
          page={page}
          pageSize={pageSize}
          onPageChange={onPageChange}
          onDetails={onDetails}
        />
      </div>

      <div className="hidden min-w-0 max-w-full overflow-x-auto lg:block">
        <Table<AdminBookingRow>
          rowKey="id"
          columns={columns}
          dataSource={bookings}
          scroll={{ x: scheduleDate ? 1145 : 995 }}
          locale={{
            emptyText: scheduleDate
              ? "Không có lượt nhận hoặc trả phòng trong ngày này."
              : "Không có đơn đặt phòng.",
          }}
          pagination={{
            current: page,
            pageSize,
            total,
            onChange: onPageChange,
            showSizeChanger: false,
            hideOnSinglePage: true,
          }}
        />
      </div>
    </div>
  );
}
