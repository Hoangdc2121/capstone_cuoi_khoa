"use client";

import { Empty } from "antd";
import type { DestinationType } from "../../../../../../../../features/destinations/types/destination.types";
import DestinationItem from "./DestinationItem";

type DestinationListProps = {
  destinations: DestinationType[];
  onSelect: (destination: DestinationType) => void;
};

export default function DestinationList({
  destinations,
  onSelect,
}: DestinationListProps) {
  if (destinations.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={
          <span className="text-sm text-muted-foreground">
            Chưa có địa điểm.
          </span>
        }
        styles={{ image: { height: 32 } }}
        className="mx-0! mt-4! mb-0! py-6"
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 p-1">
      {destinations.map((destination) => (
        <DestinationItem
          key={destination.id}
          destination={destination}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
