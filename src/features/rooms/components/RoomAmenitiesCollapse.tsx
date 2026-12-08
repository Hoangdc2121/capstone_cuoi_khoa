"use client";

import { Collapse } from "antd";

import type getRoomAmenities from "@/features/rooms/utils/getRoomAmenities";

type RoomAmenitiesCollapseProps = {
  amenities: ReturnType<typeof getRoomAmenities>["availableApiAmenities"];
};

export default function RoomAmenitiesCollapse({
  amenities,
}: RoomAmenitiesCollapseProps) {
  if (amenities.length === 0) return null;

  return (
    <div className="rounded-lg bg-muted/50">
      <Collapse
        ghost
        size="small"
        className="[&_.ant-collapse-header]:min-h-10 [&_.ant-collapse-header]:items-center! [&_.ant-collapse-expand-icon]:text-muted-foreground!"
        items={[
          {
            key: "amenities",
            label: (
              <span className="text-sm font-medium text-card-foreground">
                Tiện nghi{" "}
                <span className="text-muted-foreground">
                  ({amenities.length})
                </span>
              </span>
            ),
            children: (
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {amenities.map(({ id, label, icon: Icon }) => (
                  <li
                    key={id}
                    className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs leading-4 text-card-foreground"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-muted-foreground"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </div>
  );
}
