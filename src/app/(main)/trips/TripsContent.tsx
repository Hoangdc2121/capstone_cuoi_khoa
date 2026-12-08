import { Suspense, type ReactNode } from "react";
import { Result } from "antd";
import { Luggage } from "lucide-react";

import Container from "@/components/common/Container";

import EditableTripsGrid from "./components/editable/EditableTripsGrid";
import TripsFilters from "./components/filter/TripsFilters";
import TripsHero from "./components/hero/TripsHero";
import TripsGrid from "./components/results/TripsGrid";
import TripsGridSkeleton from "./components/results/TripsGridSkeleton";
import type { TRIP_TABS } from "./constants/trips";
import { getTripsPageData } from "./server/getTripsPageData";

type TripTab = (typeof TRIP_TABS)[number];

type TripsResultsProps = {
  tabs: readonly TripTab[];
  activeTab: TripTab;
};

type TripsContentProps = TripsResultsProps & {
  imageSrc: string;
};

function TripsResultsPanel({
  tabs,
  activeTab,
  children,
}: TripsResultsProps & { children: ReactNode }) {
  return (
    <>
      <div className="mb-4 sm:mb-6">
        <TripsFilters tabs={tabs} activeStatus={activeTab.id} />
      </div>

      {children}
    </>
  );
}

async function TripsResults({ tabs, activeTab }: TripsResultsProps) {
  const { isSignedIn, hasLoadError, bookings, roomsById } =
    await getTripsPageData(activeTab.id);

  if (!isSignedIn) {
    return (
      <Result
        status="info"
        icon={
          <Luggage
            aria-hidden="true"
            className="mx-auto size-10 text-primary"
          />
        }
        title={
          <span className="font-heading text-2xl font-semibold text-foreground">
            Xem chuyến đi của bạn
          </span>
        }
        subTitle={
          <span className="font-sans text-sm text-muted-foreground">
            Đăng nhập để xem các chỗ ở bạn đã đặt.
          </span>
        }
      />
    );
  }

  if (hasLoadError) {
    return (
      <p role="alert" className="text-destructive">
        Chưa tải được danh sách chuyến đi. Vui lòng tải lại trang.
      </p>
    );
  }

  const Grid = activeTab.id === "upcoming" ? EditableTripsGrid : TripsGrid;

  return (
    <TripsResultsPanel tabs={tabs} activeTab={activeTab}>
      <Grid title={activeTab.label} bookings={bookings} roomsById={roomsById} />
    </TripsResultsPanel>
  );
}

export default function TripsContent({
  imageSrc,
  tabs,
  activeTab,
}: TripsContentProps) {
  const canEditTrips = activeTab.id === "upcoming";

  return (
    <section className="pb-16">
      <TripsHero imageSrc={imageSrc} />

      <Container className="pt-6 pb-8 sm:py-10 lg:py-14">
        <Suspense
          key={activeTab.id}
          fallback={
            <TripsResultsPanel tabs={tabs} activeTab={activeTab}>
              <TripsGridSkeleton
                showEdit={canEditTrips}
                showDelete={canEditTrips}
              />
            </TripsResultsPanel>
          }
        >
          <TripsResults tabs={tabs} activeTab={activeTab} />
        </Suspense>
      </Container>
    </section>
  );
}
