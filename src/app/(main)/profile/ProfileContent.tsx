import { Result } from "antd";

import AppButton from "@/components/common/AppButton";
import Container from "@/components/common/Container";

import SignedInProfileContent from "./components/SignedInProfileContent";
import ProfileHero from "./components/hero/ProfileHero";
import ProfileInfoCard from "./components/info/ProfileInfoCard";
import type { ProfilePageData, ProfileTab } from "./types/profile.types";
import { LogIn } from "lucide-react";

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
          <Result
            icon={
              <span
                aria-hidden="true"
                className="inline-grid size-16 place-items-center rounded-full bg-accent text-accent-foreground"
              >
                <LogIn size={28} strokeWidth={1.75} />
              </span>
            }
            title="Bạn chưa đăng nhập"
            subTitle="Đăng nhập để xem hồ sơ và các phòng đã đặt."
            className="rounded-2xl border border-border bg-card"
            extra={
              <AppButton
                type="primary"
                href="/login"
                className="min-h-11! rounded-xl! px-6! font-semibold!"
              >
                Đăng nhập
              </AppButton>
            }
          />
        )}
      </Container>
    </main>
  );
}
