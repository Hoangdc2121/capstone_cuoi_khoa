import { BedDouble } from "lucide-react";

import type { Booking } from "./types/recentBookings.types";

type RoomThumbnailProps = {
  image: Booking["roomImage"];
};

export default function RoomThumbnail({ image }: RoomThumbnailProps) {
  return (
    <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <BedDouble
          aria-hidden="true"
          className="size-4 text-muted-foreground"
        />
      )}
    </span>
  );
}
