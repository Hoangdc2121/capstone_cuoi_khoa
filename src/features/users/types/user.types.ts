export type UserRole = "ADMIN" | "USER";

export type UserProfileType = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  birthday?: string | null;
  avatar?: string | null;
  gender?: boolean | null;
  role?: UserRole | null;
};

export type UpdateUserProfilePayload = Pick<
  UserProfileType,
  "name" | "email" | "phone" | "birthday" | "gender"
>;

export type ProfileEditValues = Pick<
  UserProfileType,
  "name" | "email" | "phone" | "birthday"
>;