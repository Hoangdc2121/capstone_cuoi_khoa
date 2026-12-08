"use client";

import { useState } from "react";

import ExploreHero from "./components/hero/ExploreHero";
import ExploreMapModal from "./components/map/ExploreMapModal";
import ExploreRoomGrid from "./components/results/ExploreRoomGrid";
import ExploreSearch from "./components/search/ExploreSearch";
import useExplore from "./hooks/useExplore";

export default function ExploreContent() {
  const [mapOpen, setMapOpen] = useState(false);

  const {
    destinations,
    destinationsLoading,
    destinationsError,
    retryDestinations,
    rooms,
    roomsLoading,
    roomsError,
    retryRooms,
    roomsRef,
    destinationId,
    invalidDestinationId,
    selectedDestination,
    handleSelectDestination,
    heroTitle,
    heroImage,
    destinationOptions,
    resultsTitle,
    heroDescription,
  } = useExplore();

  return (
    <>
      <ExploreHero
        title={heroTitle}
        image={heroImage}
        selectedDestination={selectedDestination}
        options={destinationOptions}
        destinationId={destinationId}
        invalidDestinationId={invalidDestinationId}
        destinationsLoading={destinationsLoading}
        destinationsError={destinationsError}
        onRetryDestinations={retryDestinations}
        onSelectDestination={handleSelectDestination}
        description={heroDescription}
      />

      <ExploreSearch />

      <div className="min-h-40 pt-10 sm:pt-14 lg:pt-20">
        <ExploreRoomGrid
          resultsRef={roomsRef}
          rooms={rooms}
          destinations={destinations}
          title={resultsTitle}
          loading={roomsLoading}
          error={roomsError}
          invalidDestinationId={invalidDestinationId}
          destinationId={destinationId}
          onRetry={retryRooms}
          onShowAll={() => handleSelectDestination()}
          onViewMap={() => setMapOpen(true)}
        />
      </div>

      <ExploreMapModal
        open={mapOpen}
        onOpenChange={setMapOpen}
        destination={selectedDestination}
      />
    </>
  );
}
