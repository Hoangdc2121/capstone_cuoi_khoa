import type { DestinationType } from "@/features/destinations/types/destination.types";

import DestinationCard from "./DestinationCard";
import {
  destinationGridClassName,
  destinationGridLimit,
  getDestinationCardClassName,
} from "./destinationGridLayout";

type DestinationGridProps = {
  destinations: DestinationType[];
};

export default function DestinationGrid({
  destinations,
}: DestinationGridProps) {
  const orderedDestinations = [...destinations];

  // Đặt ảnh Quận 1 vào ô dọc đầu tiên trên desktop.
  const hcmIndex = orderedDestinations.findIndex(
    (destination) => destination.id === 1,
  );

  if (hcmIndex !== -1 && orderedDestinations.length > 1) {
    const [hcmDestination] = orderedDestinations.splice(hcmIndex, 1);
    orderedDestinations.splice(1, 0, hcmDestination);
  }

  // Đặt ảnh Ba Đình vào ô dọc thứ hai trên desktop.
  const baDinhIndex = orderedDestinations.findIndex(
    (destination) => destination.id === 18340,
  );

  if (baDinhIndex !== -1 && orderedDestinations.length > 4) {
    [orderedDestinations[4], orderedDestinations[baDinhIndex]] = [
      orderedDestinations[baDinhIndex],
      orderedDestinations[4],
    ];
  }

  const visibleDestinations = orderedDestinations.slice(
    0,
    destinationGridLimit,
  );

  return (
    <div className={destinationGridClassName}>
      {visibleDestinations.map((destination, index) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          className={getDestinationCardClassName(
            index,
            visibleDestinations.length,
          )}
        />
      ))}
    </div>
  );
}
