import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import type { UserProfileType } from "@/features/users/types/user.types";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

type AdminAccountResponse = Pick<UserProfileType, "id"> & {
  role?: string;
};

export async function readList<T>(
  endpoint: string,
  headers?: HeadersInit,
): Promise<T[] | null> {
  try {
    const response = await apiFetch<ApiResponse<T[]>>(endpoint, {
      method: "GET",
      headers,
    });

    return response?.statusCode === 200 && Array.isArray(response.content)
      ? response.content
      : null;
  } catch {
    return null;
  }
}

export async function getAdminToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const session = await verifySessionToken(
      cookieStore.get(SESSION_COOKIE_NAME)?.value,
    );
    const token = cookieStore.get("accessToken")?.value;

    if (!session || !token) return null;

    const response = await apiFetch<ApiResponse<AdminAccountResponse>>(
      `/api/users/${session.userId}`,
      {
        method: "GET",
        headers: { token },
      },
    );

    return response?.statusCode === 200 &&
      response.content?.id === session.userId &&
      response.content.role === "ADMIN"
      ? token
      : null;
  } catch {
    return null;
  }
}