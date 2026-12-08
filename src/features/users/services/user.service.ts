import "server-only";

import { API_CONFIG } from "@/config/api.config";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

import type {
  UpdateUserProfilePayload,
  UserProfileType,
} from "../types/user.types";

export const UserService = {
  async getById(userId: number): Promise<UserProfileType | null> {
  const result = await apiFetch<ApiResponse<UserProfileType>>(
    API_CONFIG.ENPOINTS.Users.GET_BY_ID(userId),
    { method: "GET" },
  );

  const user = result?.content;

  if (
    result?.statusCode !== 200 ||
    !user ||
    user.id !== userId ||
    typeof user.name !== "string" ||
    typeof user.email !== "string"
  ) {
    return null;
  }

  const { id, name, email, phone, birthday, avatar, gender, role } = user;

  return {
    id,
    name,
    email,
    phone,
    birthday,
    avatar,
    gender,
    role: role === "ADMIN" || role === "USER" ? role : null,
  };
},

  uploadAvatar(file: File, token: string) {
    const formData = new FormData();
    formData.append("formFile", file);

    return apiFetch<{ statusCode?: number; message?: string } | undefined>(
      API_CONFIG.ENPOINTS.Users.UPLOAD_AVATAR,
      {
        method: "POST",
        headers: { token },
        body: formData,
      },
    );
  },

  updateProfile(userId: number, data: UpdateUserProfilePayload) {
    return apiFetch<ApiResponse<unknown>>(
      API_CONFIG.ENPOINTS.Users.UPDATE(userId),
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json-patch+json",
        },
        body: JSON.stringify({ ...data, id: userId }),
      },
    );
  },

  deleteById(userId: number) {
    return apiFetch<ApiResponse<unknown>>(
      API_CONFIG.ENPOINTS.Users.DELETE(userId),
      { method: "DELETE" },
    );
  },
};