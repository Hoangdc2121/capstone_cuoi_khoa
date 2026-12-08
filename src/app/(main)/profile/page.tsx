import ProfileContent from "./ProfileContent";
import { getProfilePageData } from "./server/getProfilePageData";

type ProfilePageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const { tab } = await searchParams;
  const activeTab = tab === "edit" || tab === "bookings" ? tab : "overview";
  const data = await getProfilePageData();

  return <ProfileContent activeTab={activeTab} data={data} />;
}
