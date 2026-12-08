import { getProfilePageData } from "../server/getProfilePageData";

export type ProfileTab = "overview" | "edit" | "bookings";

export type ProfilePageData = Awaited<ReturnType<typeof getProfilePageData>>;

export type SignedInProfileData = Extract<
  ProfilePageData,
  { isSignedIn: true }
>;