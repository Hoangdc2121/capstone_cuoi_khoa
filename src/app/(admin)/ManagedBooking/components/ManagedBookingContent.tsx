"use client";

import { Alert } from "antd";

import useAdminBookings from "../hooks/useAdminBookings";
import useManagedBookingData from "../hooks/useManagedBookingData";
import AdminBookingsSkeleton from "../skeleton/AdminBookingsSkeleton";
import type {
  AdminBookingsContentProps,
  AdminBookingView,
} from "../types/adminBooking.types";
import AdminBookingsContent from "./AdminBookingsContent";

type ManagedBookingContentProps = {
  initialView: AdminBookingView;
  initialDate: string;
  today: string;
  refreshVersion: string;
};

export default function ManagedBookingContent(
  props: ManagedBookingContentProps,
) {
  return (
    <ManagedBookingScreen
      key={`${props.initialView}:${props.initialDate}`}
      {...props}
    />
  );
}

function ManagedBookingScreen(props: ManagedBookingContentProps) {
  const { contentRef, data } = useManagedBookingData(props.refreshVersion);

  const contentProps: AdminBookingsContentProps = {
    ...props,
    rooms: data?.ok ? data.rooms : [],
    guests: data?.ok ? data.guests : [],
    optionsUnavailable: data?.ok ? data.optionsUnavailable : true,
  };

  const bookingState = useAdminBookings(contentProps);

  const initialLoading =
    data === undefined || (data.ok && !bookingState.hasLoadedOnce);

  return (
    <div
      ref={contentRef}
      className="grid w-full min-w-0 max-w-full grid-cols-1"
    >
      {initialLoading ? (
        <div className="min-w-0 overflow-hidden">
          <AdminBookingsSkeleton />
        </div>
      ) : data?.ok ? (
        <AdminBookingsContent {...contentProps} bookingState={bookingState} />
      ) : (
        <Alert
          type="error"
          showIcon
          className="min-w-0 [overflow-wrap:anywhere]"
          title={
            data?.reason === "forbidden"
              ? "Bạn không có quyền quản lý đặt phòng."
              : "Chưa tải được dữ liệu quản lý đặt phòng. Vui lòng tải lại trang."
          }
        />
      )}
    </div>
  );
}
