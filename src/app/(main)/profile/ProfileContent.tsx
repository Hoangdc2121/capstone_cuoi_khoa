import Link from "next/link";

import Container from "@/components/common/Container";

import ProfileHero from "./components/hero/ProfileHero";
import ProfileInfoCard from "./components/info/ProfileInfoCard";
import type { ProfilePageData, ProfileTab } from "./types/profile.types";
import SignedInProfileContent from "./components/SignedInProfileContent";

export type { ProfileTab } from "./types/profile.types";

type ProfileContentProps = {
  activeTab: ProfileTab;
  data: ProfilePageData;
};

export default function ProfileContent({
  activeTab,
  data,
}: ProfileContentProps) {
  const profile = data.isSignedIn ? data.profile : null;

  return (
    <main className="pb-24 lg:pb-16">
      <ProfileHero
        imageSrc="/img/profile_hero.png"
        mobileCard={
          profile && activeTab !== "bookings" ? (
            <ProfileInfoCard profile={profile} />
          ) : undefined
        }
      />

      <Container className="pt-6 sm:pt-8">
        {data.isSignedIn ? (
          <SignedInProfileContent activeTab={activeTab} data={data} />
        ) : (
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center font-semibold text-accent-foreground!"
          >
            Đăng nhập để xem hồ sơ
          </Link>
        )}
      </Container>
    </main>
  );
}
