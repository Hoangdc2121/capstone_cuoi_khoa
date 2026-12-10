"use server";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import type { UserProfileType } from "@/features/users/types/user.types";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

import {
  loadManagedRoomsPage,
  type ManagedRoomsSearchParams,
} from "./loadManagedRoomsPage";

type AdminAccount = Pick<UserProfileType, "id"> & {
  role?: string;
};

export default async function loadManagedRoomsAction(
  params: ManagedRoomsSearchParams,
) {
  try {
    const cookieStore = await cookies();
    const session = await verifySessionToken(
      cookieStore.get(SESSION_COOKIE_NAME)?.value,
    );
    const token = cookieStore.get("accessToken")?.value;

    if (!session || !token) return null;

    const response = await apiFetch<ApiResponse<AdminAccount>>(
      `/api/users/${session.userId}`,
      {
        method: "GET",
        headers: { token },
      },
    );

    if (
      response?.statusCode !== 200 ||
      response.content?.id !== session.userId ||
      response.content.role !== "ADMIN"
    ) {
      return null;
    }
  } catch {
    return null;
  }

  return loadManagedRoomsPage({
    page: typeof params?.page === "string" ? params.page : "",
    q: typeof params?.q === "string" ? params.q : "",
  });
}