import TripsContent from "./TripsContent";
import { TRIPS_HERO_IMAGE, TRIP_TABS } from "./constants/trips";

type TripsPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function TripsPage({ searchParams }: TripsPageProps) {
  const { status } = await searchParams;

  const activeTab = TRIP_TABS.find((tab) => tab.id === status) ?? TRIP_TABS[0];

  return (
    <TripsContent
      imageSrc={TRIPS_HERO_IMAGE}
      tabs={TRIP_TABS}
      activeTab={activeTab}
    />
  );
}
