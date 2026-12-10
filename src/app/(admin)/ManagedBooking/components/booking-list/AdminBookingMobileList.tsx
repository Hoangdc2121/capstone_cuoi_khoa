"use client";

import { Avatar, Empty, Pagination, Tag } from "antd";
import { ChevronRight, UserRound } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import type { AdminBookingRow } from "../../types/adminBooking.types";

type AdminBookingMobileListProps = {
  bookings: readonly AdminBookingRow[];
  scheduleDate?: string;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onDetails: (booking: AdminBookingRow) => void;
};

export default function AdminBookingMobileList({
  bookings,
  scheduleDate,
  page,
  pageSize,
  onPageChange,
  onDetails,
}: AdminBookingMobileListProps) {
  if (bookings.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          scheduleDate
            ? "Không có lượt nhận hoặc trả phòng trong ngày này."
            : "Không có đơn đặt phòng."
        }
        className="m-0! py-6"
      />
    );
  }

  const start = (page - 1) * pageSize;
  const pageBookings = bookings.slice(start, start + pageSize);

  return (
    <div className="grid min-w-0 gap-3">
      <ul className="m-0 grid min-w-0 list-none gap-2.5 p-0">
        {pageBookings.map((booking) => {
          const isCheckIn =
            scheduleDate && booking.ngayDen.slice(0, 10) === scheduleDate;
          const isCheckOut =
            scheduleDate && booking.ngayDi.slice(0, 10) === scheduleDate;

          return (
            <li
              key={booking.id}
              className="min-w-0 rounded-xl border border-border bg-card px-3 pt-3 text-card-foreground"
            >
              <div className="flex min-w-0 items-start justify-between gap-2">
                <h3 className="m-0! line-clamp-2 min-w-0 text-sm! font-semibold! leading-5! [overflow-wrap:anywhere]">
                  {booking.roomName}
                </h3>

                <span className="shrink-0 text-xs leading-5 font-medium tabular-nums text-muted-foreground">
                  #{booking.id}
                </span>
              </div>

              <div className="mt-2.5 flex min-w-0 items-center gap-2">
                <Avatar
                  size={28}
                  src={booking.guestAvatar ?? undefined}
                  alt=""
                  icon={<UserRound size={14} aria-hidden="true" />}
                  className="shrink-0 bg-muted! text-muted-foreground!"
                />

                <div className="min-w-0 flex-1">
                  <p className="m-0! truncate text-xs! font-medium! leading-4!">
                    {booking.guestName}
                  </p>
                  <p className="m-0! truncate text-xs! leading-4! text-muted-foreground!">
                    Mã khách #{booking.maNguoiDung}
                  </p>
                </div>

                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {booking.soLuongKhach} khách
                </span>
              </div>

              {(isCheckIn || isCheckOut) && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {isCheckIn && (
                    <Tag color="green" className="m-0!">
                      Nhận phòng
                    </Tag>
                  )}
                  {isCheckOut && (
                    <Tag color="blue" className="m-0!">
                      Trả phòng
                    </Tag>
                  )}
                </div>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-x-1 gap-y-0 border-t border-border pt-1">
                <dl className="m-0 grid min-w-0 flex-1 basis-36 grid-cols-2 gap-2 py-1">
                  <div>
                    <dt className="text-xs leading-4 text-muted-foreground">
                      Ngày nhận
                    </dt>
                    <dd className="m-0 mt-0.5 whitespace-nowrap text-xs font-semibold tabular-nums">
                      {formatDate(booking.ngayDen)}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs leading-4 text-muted-foreground">
                      Ngày trả
                    </dt>
                    <dd className="m-0 mt-0.5 whitespace-nowrap text-xs font-semibold tabular-nums">
                      {formatDate(booking.ngayDi)}
                    </dd>
                  </div>
                </dl>

                <AppButton
                  type="text"
                  htmlType="button"
                  aria-label={`Xem chi tiết đơn #${booking.id}`}
                  onClick={() => onDetails(booking)}
                  className="ml-auto inline-flex! h-11! shrink-0! items-center! gap-1! rounded-lg! px-1.5! text-xs! font-semibold! text-accent-foreground! hover:bg-accent!"
                >
                  Chi tiết
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                </AppButton>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="text-xs tabular-nums text-muted-foreground">
          {bookings.length} đơn
        </span>

        <Pagination
          simple
          current={page}
          pageSize={pageSize}
          total={bookings.length}
          hideOnSinglePage
          showSizeChanger={false}
          onChange={onPageChange}
        />
      </div>
    </div>
  );
}
