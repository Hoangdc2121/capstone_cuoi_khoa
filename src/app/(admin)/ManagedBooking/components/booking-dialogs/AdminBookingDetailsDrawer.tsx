"use client";

import { Alert, Drawer } from "antd";

import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import type { AdminBookingRow } from "../../types/adminBooking.types";
import AdminBookingDetailsFooter from "./AdminBookingDetailsFooter";
import AdminBookingDetailsSummary from "./AdminBookingDetailsSummary";

type AdminBookingDetailsDrawerProps = {
  booking: AdminBookingRow | undefined;
  busy: boolean;
  deleting: boolean;
  editDisabled: boolean;
  error: string;
  onClose: () => void;
  onEdit: (booking: AdminBookingRow) => void;
  onDelete: (id: number) => Promise<void>;
};

export default function AdminBookingDetailsDrawer({
  booking,
  busy,
  deleting,
  editDisabled,
  error,
  onClose,
  onEdit,
  onDelete,
}: AdminBookingDetailsDrawerProps) {
  const open = Boolean(booking);

  useMobileModalScrollLock(open);

  return (
    <Drawer
      title={booking ? `Đơn đặt phòng #${booking.id}` : "Chi tiết đặt phòng"}
      placement="right"
      size="min(100vw, 440px)"
      open={open}
      onClose={onClose}
      classNames={{
        section: "bg-card! font-sans! text-card-foreground!",
        header: "border-border! bg-card! px-3! py-2! sm:px-5! sm:py-3!",
        title:
          "min-w-0 font-heading! text-base! font-semibold! leading-5! text-card-foreground! sm:text-lg!",
        close:
          "size-11! shrink-0 rounded-lg! text-muted-foreground! hover:bg-accent! hover:text-accent-foreground! focus-visible:outline-2 focus-visible:outline-ring",
        body: "min-w-0 overscroll-contain bg-background! p-3! text-foreground! sm:p-5!",
        footer:
          "border-border! bg-card! px-3! pt-3! pb-[max(0.75rem,env(safe-area-inset-bottom))]! sm:px-5!",
      }}
      footer={
        booking && (
          <AdminBookingDetailsFooter
            bookingId={booking.id}
            busy={busy}
            deleting={deleting}
            editDisabled={editDisabled}
            onEdit={() => onEdit(booking)}
            onDelete={() => onDelete(booking.id)}
          />
        )
      }
    >
      {booking && (
        <div className="grid min-w-0 gap-3 sm:gap-5">
          {error && <Alert type="error" showIcon title={error} />}
          <AdminBookingDetailsSummary booking={booking} />
        </div>
      )}
    </Drawer>
  );
}
