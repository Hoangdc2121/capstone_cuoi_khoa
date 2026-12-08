"use client";

import Link from "next/link";
import { Empty } from "antd";

import AppButton from "@/components/common/AppButton";
import Reveal from "@/components/common/Reveal";
import type { BookingType } from "@/features/booking/types/booking.types";
import RoomAmenitiesCollapse from "@/features/rooms/components/RoomAmenitiesCollapse";
import type { RoomType } from "@/features/rooms/types/room.types";
import getRoomAmenities from "@/features/rooms/utils/getRoomAmenities";

import { formatTripDate } from "../../utils/formatTripDate";

type TripCardProps = {
  booking: BookingType;
  room?: RoomType | null;
  onEdit?: (booking: BookingType) => void;
  onDelete?: (booking: BookingType) => void;
};

export default function TripCard({
  booking,
  room,
  onEdit,
  onDelete,
}: TripCardProps) {
  const roomName = room?.tenPhong?.trim() || `Phòng #${booking.maPhong}`;
  const image = room?.hinhAnh?.trim();
  const hasActions = Boolean(onEdit || onDelete);
  const amenities = room ? getRoomAmenities(room).availableApiAmenities : [];

  return (
    <li className="min-w-0">
      <Reveal
        animation="zoomIn"
        duration={0.6}
        from={{ opacity: 1, scale: 0.96 }}
        to={{ opacity: 1, scale: 1 }}
      >
        <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
          <Link
            href={`/rooms/${booking.maPhong}`}
            aria-label={`Xem chỗ ở ${roomName}, đơn ${booking.id}`}
            className="group block text-card-foreground! no-underline! focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          >
            <div className="aspect-video overflow-hidden bg-muted">
              {image ? (
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full select-none object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                />
              ) : (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={
                    <span className="text-sm text-muted-foreground">
                      Chưa có hình ảnh
                    </span>
                  }
                  styles={{ image: { height: 28, marginBlockEnd: 8 } }}
                  className="m-0! flex h-full flex-col items-center justify-center p-4"
                />
              )}
            </div>

            <div
              className={
                hasActions ? "px-4 pt-4 pb-2 sm:px-5 sm:pt-5" : "p-4 sm:p-5"
              }
            >
              <p className="m-0! text-xs! leading-5! text-muted-foreground!">
                Đơn #{booking.id} · {booking.soLuongKhach} khách
              </p>

              <h3
                title={roomName}
                className="mb-0! mt-1! line-clamp-2 font-heading text-base! font-semibold! leading-6! [overflow-wrap:anywhere] sm:text-lg!"
              >
                {roomName}
              </h3>

              <dl className="m-0 mt-2 grid grid-cols-2 divide-x divide-border rounded-xl bg-muted py-2.5">
                <div className="min-w-0 px-3">
                  <dt className="text-xs text-muted-foreground">Nhận phòng</dt>
                  <dd className="m-0 mt-1 text-sm font-semibold tabular-nums">
                    {formatTripDate(booking.ngayDen)}
                  </dd>
                </div>

                <div className="min-w-0 px-3">
                  <dt className="text-xs text-muted-foreground">Trả phòng</dt>
                  <dd className="m-0 mt-1 text-sm font-semibold tabular-nums">
                    {formatTripDate(booking.ngayDi)}
                  </dd>
                </div>
              </dl>
            </div>
          </Link>

          {amenities.length > 0 && (
            <div className="px-4 pb-3 sm:px-5">
              <RoomAmenitiesCollapse amenities={amenities} />
            </div>
          )}

          {hasActions && (
            <div className="flex flex-wrap items-center justify-end gap-1.5 px-4 pb-3 sm:px-5 sm:pb-4">
              {onEdit && (
                <AppButton
                  type="default"
                  size="middle"
                  aria-label={`Chỉnh sửa đặt phòng #${booking.id}`}
                  onClick={() => onEdit(booking)}
                  className="min-h-11 px-3! sm:min-h-9"
                >
                  Chỉnh sửa
                </AppButton>
              )}

              {onDelete && (
                <AppButton
                  type="text"
                  size="middle"
                  danger
                  aria-label={`Hủy đặt phòng #${booking.id}`}
                  onClick={() => onDelete(booking)}
                  className="min-h-11 px-3! sm:min-h-9"
                >
                  Hủy đặt phòng
                </AppButton>
              )}
            </div>
          )}
        </article>
      </Reveal>
    </li>
  );
}
