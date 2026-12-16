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

export type GetPaginatedUsersParams = {
  pageIndex?: number;
  pageSize?: number;
  keyword?: string;
};

export type CreateUserPayload = Pick<
  UserProfileType,
  "name" | "email" | "phone" | "birthday" | "gender"
> & {
  password: string;
  role: UserRole;
};

export type UpdateManagedUserPayload = Omit<CreateUserPayload, "password">;