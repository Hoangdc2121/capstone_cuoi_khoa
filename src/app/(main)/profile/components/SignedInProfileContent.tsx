import type { ProfileTab, SignedInProfileData } from "../types/profile.types";
import ProfileBookings from "./bookings/ProfileBookings";
import ProfileEditModal from "./edit/ProfileEditModal";
import ProfileInfoCard from "./info/ProfileInfoCard";

type SignedInProfileContentProps = {
  activeTab: ProfileTab;
  data: SignedInProfileData;
};

export default function SignedInProfileContent({
  activeTab,
  data: { profile, bookings },
}: SignedInProfileContentProps) {
  const bookingsContent =
    bookings === null ? (
      <p role="alert" className="m-0! text-sm! text-destructive!">
        Chưa tải được danh sách phòng đã đặt.
      </p>
    ) : (
      <ProfileBookings
        bookings={bookings}
        variant={activeTab === "bookings" ? "grid" : "overview"}
      />
    );

  if (activeTab === "bookings") {
    return bookingsContent;
  }

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] xl:gap-10">
        {profile ? (
          <div className="hidden min-w-0 lg:sticky lg:top-28 lg:block">
            <ProfileInfoCard profile={profile} />
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <p role="alert" className="m-0! text-sm! text-destructive!">
              Chưa tải được hồ sơ cá nhân.
            </p>
          </div>
        )}

        <div className="min-w-0">{bookingsContent}</div>
      </div>

      {activeTab === "edit" && profile && (
        <ProfileEditModal profile={profile} />
      )}
    </>
  );
}
