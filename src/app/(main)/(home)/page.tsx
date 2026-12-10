import { redirect } from "next/navigation";
import { Suspense } from "react";

import HeroSection from "./components/hero-background/HeroSection";
import HeroSearch from "./components/hero-search/HeroSearch";
import DestinationSection from "./components/hero-search/destination-section/DestinationSection";
import SuggestedRoomsSection from "./components/suggested-rooms/SuggestedRoomsSection";
import SuggestedRoomsSkeleton from "./components/suggested-rooms/components/SuggestedRoomsSkeleton";
import isSignedInAdmin from "../server/isSignedInAdmin";

export default async function Home() {
  if (await isSignedInAdmin()) {
    redirect("/dashboard");
  }

  return (
    <main>
      <HeroSection>
        <HeroSearch />
      </HeroSection>

      <DestinationSection />

      <Suspense fallback={<SuggestedRoomsSkeleton />}>
        <SuggestedRoomsSection />
      </Suspense>
    </main>
  );
}
