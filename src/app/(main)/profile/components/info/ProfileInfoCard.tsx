import { AppNavigationLink as Link } from "@/components/common/AppNavigation";

import type { UserProfileType } from "@/features/users/types/user.types";

import ProfileAvatar from "../avatar/ProfileAvatar";
import ProfileInfoFields from "./ProfileInfoFields";

type ProfileInfoCardProps = {
  profile: UserProfileType;
};

export default function ProfileInfoCard({ profile }: ProfileInfoCardProps) {
  const name = profile.name.trim() || "Tài khoản";

  return (
    <section
      aria-label="Thông tin cá nhân"
      className="min-w-0 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lg sm:p-5 lg:p-6 lg:shadow-none"
    >
      <div className="flex items-center gap-3 lg:flex-col lg:gap-4 lg:text-center">
        <ProfileAvatar name={name} avatar={profile.avatar} />

        <div className="min-w-0">
          <h2 className="m-0! font-heading text-lg! font-semibold! leading-tight! [overflow-wrap:anywhere] lg:text-xl!">
            {name}
          </h2>

          <Link
            href="/profile?tab=edit"
            scroll={false}
            className="inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-accent-foreground! underline underline-offset-4 hover:text-primary-hover! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:mt-1 lg:px-2"
          >
            Chỉnh sửa thông tin
          </Link>
        </div>
      </div>

      <ProfileInfoFields
        email={profile.email}
        phone={profile.phone}
        birthday={profile.birthday}
      />
    </section>
  );
}
