import { Avatar } from "antd";
import { BedDouble, UserRound, Users } from "lucide-react";

import { formatDate } from "@/lib/format-date";

import type { AdminBookingRow } from "../../types/adminBooking.types";
import AppAvatar from "@/components/common/AppAvatar";

type Props = {
  booking: AdminBookingRow;
};

export default function AdminBookingDetailsSummary({ booking }: Props) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
      <div className="flex min-w-0 items-center gap-3 px-3 py-3 sm:px-4">
        <Avatar
          size={44}
          src={booking.guestAvatar ?? undefined}
          alt=""
          icon={<UserRound size={20} aria-hidden="true" />}
          className="shrink-0 bg-muted! text-muted-foreground!"
        />

        <div className="min-w-0">
          <p className="m-0! text-xs! text-muted-foreground!">Khách đặt</p>
          <p className="m-0! font-heading text-base! font-semibold! leading-5! [overflow-wrap:anywhere]">
            {booking.guestName}
          </p>
          <p className="mb-0! mt-0.5! text-xs! tabular-nums text-muted-foreground!">
            Mã khách #{booking.maNguoiDung}
          </p>
        </div>
      </div>

      <dl className="m-0 grid grid-cols-2">
        <div className="col-span-2 min-w-0 border-t border-border px-3 py-3 sm:px-4">
          <dt className="sr-only">Phòng</dt>
          <dd className="m-0 flex min-w-0 items-center gap-3">
            <AppAvatar
              shape="square"
              size={52}
              src={booking.roomImage}
              icon={<BedDouble size={20} aria-hidden="true" />}
              tone="muted"
              className="rounded-lg! [&_img]:object-cover"
            />

            <div className="min-w-0">
              <span
                aria-hidden="true"
                className="block text-xs text-muted-foreground"
              >
                Phòng
              </span>
              <span className="mt-0.5 block text-sm font-semibold leading-5 [overflow-wrap:anywhere]">
                {booking.roomName}
              </span>
            </div>
          </dd>
        </div>

        <div className="min-w-0 border-t border-border bg-muted/40 px-3 py-2.5 sm:px-4">
          <dt className="text-xs text-muted-foreground">Ngày nhận</dt>
          <dd className="m-0 mt-0.5 text-sm font-semibold tabular-nums">
            {formatDate(booking.ngayDen)}
          </dd>
        </div>

        <div className="min-w-0 border-l border-t border-border bg-muted/40 px-3 py-2.5 sm:px-4">
          <dt className="text-xs text-muted-foreground">Ngày trả</dt>
          <dd className="m-0 mt-0.5 text-sm font-semibold tabular-nums">
            {formatDate(booking.ngayDi)}
          </dd>
        </div>

        <div className="col-span-2 flex min-w-0 items-center justify-between gap-2 border-t border-border px-3 py-2.5 sm:px-4">
          <dt className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users size={16} aria-hidden="true" className="shrink-0" />
            Số khách
          </dt>
          <dd className="m-0 shrink-0 text-sm font-semibold tabular-nums">
            {booking.soLuongKhach} khách
          </dd>
        </div>
      </dl>
    </div>
  );
}
