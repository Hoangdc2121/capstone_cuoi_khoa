"use client";

import { useState, type ReactNode } from "react";

import AppImagePlaceholder from "@/components/common/AppImagePlaceholder";
import Reveal from "@/components/common/Reveal";
import RoomAmenitiesCollapse from "@/features/rooms/components/RoomAmenitiesCollapse";
import type { RoomType } from "@/features/rooms/types/room.types";
import getRoomAmenities from "@/features/rooms/utils/getRoomAmenities";
import useScrollReveal from "@/hooks/useScrollReveal";
import { formatMoney } from "@/lib/format-money";

type ManagedRoomCardProps = {
  room: RoomType;
  actions?: ReactNode;
};

function RoomCardImage({ src }: { src?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="aspect-video overflow-hidden bg-muted">
      {src && !failed ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
          className="size-full select-none object-cover"
        />
      ) : (
        <AppImagePlaceholder />
      )}
    </div>
  );
}

export default function ManagedRoomCard({
  room,
  actions,
}: ManagedRoomCardProps) {
  const { ref: cardRef, visible } = useScrollReveal<HTMLLIElement>();

  const name = room.tenPhong?.trim() || `Phòng #${room.id}`;
  const image = room.hinhAnh?.trim();
  const details = `${room.khach} khách · ${room.phongNgu} phòng ngủ · ${room.giuong} giường`;
  const { availableApiAmenities: amenities } = getRoomAmenities(room);

  return (
    <li ref={cardRef} className="min-w-0">
      <Reveal
        animation="zoomIn"
        visible={visible}
        duration={0.6}
        from={{ opacity: 0, scale: 0.96 }}
        to={{ opacity: 1, scale: 1 }}
      >
        <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
          <RoomCardImage key={image} src={image} />

          <div className="space-y-3 p-4">
            <div className="grid gap-1">
              <p className="m-0! text-xs! leading-5! text-muted-foreground!">
                Phòng #{room.id}
              </p>

              <h2
                title={name}
                className="m-0! line-clamp-2 font-heading text-base! font-semibold! leading-6! [overflow-wrap:anywhere]"
              >
                {name}
              </h2>

              <p className="m-0! text-sm! leading-6!">
                <span className="font-semibold tabular-nums">
                  {formatMoney(room.giaTien, "USD")}
                </span>
                <span className="text-muted-foreground"> / đêm</span>
              </p>
            </div>

            <p
              title={details}
              className="m-0! truncate text-sm! leading-5! text-muted-foreground!"
            >
              {details}
            </p>

            <RoomAmenitiesCollapse amenities={amenities} />
          </div>

          {actions && (
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-2">
              {actions}
            </div>
          )}
        </article>
      </Reveal>
    </li>
  );
}
