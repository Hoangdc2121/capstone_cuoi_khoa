"use client";

import { useState } from "react";

import AdminErrorState from "@/components/layout/admin/AdminErrorState";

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

type ManagedBookingScreenProps = ManagedBookingContentProps & {
  onRetryInitialLoad: () => void;
};

export default function ManagedBookingContent(
  props: ManagedBookingContentProps,
) {
  const [initialLoadAttempt, setInitialLoadAttempt] = useState(0);

  return (
    <ManagedBookingScreen
      key={`${props.initialView}:${props.initialDate}:${initialLoadAttempt}`}
      {...props}
      onRetryInitialLoad={() => setInitialLoadAttempt((attempt) => attempt + 1)}
    />
  );
}

function ManagedBookingScreen({
  onRetryInitialLoad,
  ...props
}: ManagedBookingScreenProps) {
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

  const initialError = data && !data.ok ? data : null;

  return (
    <div
      ref={contentRef}
      className="grid w-full min-w-0 max-w-full grid-cols-1"
    >
      {initialLoading ? (
        <div className="min-w-0 overflow-hidden">
          <AdminBookingsSkeleton />
        </div>
      ) : initialError ? (
        <AdminErrorState
          message={initialError.message}
          status={initialError.status}
          onRetry={onRetryInitialLoad}
        />
      ) : (
        <AdminBookingsContent {...contentProps} bookingState={bookingState} />
      )}
    </div>
  );
}
