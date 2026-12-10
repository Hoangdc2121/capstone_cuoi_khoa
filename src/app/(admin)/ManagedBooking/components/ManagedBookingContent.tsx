"use client";

import { Alert } from "antd";

import useManagedBookingData from "../hooks/useManagedBookingData";
import AdminBookingsSkeleton from "../skeleton/AdminBookingsSkeleton";
import type { AdminBookingView } from "../types/adminBooking.types";
import AdminBookingsContent from "./AdminBookingsContent";

type ManagedBookingContentProps = {
  initialView: AdminBookingView;
  initialDate: string;
  today: string;
  refreshVersion: string;
};

export default function ManagedBookingContent({
  initialView,
  initialDate,
  today,
  refreshVersion,
}: ManagedBookingContentProps) {
  const { contentRef, data } = useManagedBookingData(refreshVersion);

  return (
    <div
      ref={contentRef}
      className="grid w-full min-w-0 max-w-full grid-cols-1"
    >
      {data === undefined ? (
        <div className="min-w-0 overflow-hidden">
          <AdminBookingsSkeleton />
        </div>
      ) : data.ok ? (
        <AdminBookingsContent
          key={`${initialView}:${initialDate}`}
          bookings={data.bookings}
          rooms={data.rooms}
          guests={data.guests}
          optionsUnavailable={data.optionsUnavailable}
          initialView={initialView}
          initialDate={initialDate}
          today={today}
        />
      ) : (
        <Alert
          type="error"
          showIcon
          className="min-w-0 [overflow-wrap:anywhere]"
          title={
            data.reason === "forbidden"
              ? "Bạn không có quyền quản lý đặt phòng."
              : "Chưa tải được danh sách đặt phòng. Vui lòng tải lại trang."
          }
        />
      )}
    </div>
  );
}
