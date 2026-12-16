import "server-only";

import { API_CONFIG } from "@/config/api.config";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

import type {
  CreateUserPayload,
  GetPaginatedUsersParams,
  UpdateManagedUserPayload,
  UpdateUserProfilePayload,
  UserProfileType,
} from "../types/user.types";

function sendUserUpdate(
  userId: number,
  data: UpdateUserProfilePayload | UpdateManagedUserPayload,
) {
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
}

export const UserService = {
  getAll() {
    return apiFetch<ApiResponse<UserProfileType[]>>(
      API_CONFIG.ENPOINTS.Users.GET_ALL,
      { method: "GET" },
    );
  },

  getPaginatedUsers({
    pageIndex,
    pageSize,
    keyword,
  }: GetPaginatedUsersParams = {}) {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) {
      params.set("pageIndex", String(pageIndex));
    }

    if (pageSize !== undefined) {
      params.set("pageSize", String(pageSize));
    }

    const searchKeyword = keyword?.trim();

    if (searchKeyword) {
      params.set("keyword", searchKeyword);
    }

    const endpoint = API_CONFIG.ENPOINTS.Users.GET_PAGINATED;
    const query = params.toString();

    return apiFetch<ApiResponse<unknown>>(
      query ? `${endpoint}?${query}` : endpoint,
      { method: "GET" },
    );
  },

  searchByName(name: string) {
    return apiFetch<ApiResponse<UserProfileType[]>>(
      API_CONFIG.ENPOINTS.Users.SEARCH_BY_NAME(name),
      { method: "GET" },
    );
  },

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

  createUser(data: CreateUserPayload) {
    return apiFetch<ApiResponse<unknown>>(API_CONFIG.ENPOINTS.Users.CREATE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...data, id: 0 }),
    });
  },

  updateUser(userId: number, data: UpdateManagedUserPayload) {
    return sendUserUpdate(userId, data);
  },

  updateProfile(userId: number, data: UpdateUserProfilePayload) {
    return sendUserUpdate(userId, data);
  },

  deleteById(userId: number) {
    return apiFetch<ApiResponse<unknown>>(
      API_CONFIG.ENPOINTS.Users.DELETE(userId),
      { method: "DELETE" },
    );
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
};