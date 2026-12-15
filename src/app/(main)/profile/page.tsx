import { Suspense } from "react";

import ProfileContent from "./ProfileContent";

import { getProfilePageData } from "./server/getProfilePageData";
import ProfilePageSkeleton from "./components/ProfilePageSkeleton";

type ProfilePageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

async function ProfilePageBody({ searchParams }: ProfilePageProps) {
  const { tab } = await searchParams;
  const activeTab = tab === "edit" || tab === "bookings" ? tab : "overview";
  const data = await getProfilePageData();

  return <ProfileContent activeTab={activeTab} data={data} />;
}

export default function ProfilePage({ searchParams }: ProfilePageProps) {
  return (
    <Suspense fallback={<ProfilePageSkeleton />}>
      <ProfilePageBody searchParams={searchParams} />
    </Suspense>
  );
}
