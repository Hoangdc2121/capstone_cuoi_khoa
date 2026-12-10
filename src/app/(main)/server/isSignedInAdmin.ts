import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import type { UserProfileType } from "@/features/users/types/user.types";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

export default async function isSignedInAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!sessionToken || !accessToken) return false;

  const session = await verifySessionToken(sessionToken);

  if (!session) return false;

  const response = await apiFetch<
    ApiResponse<Pick<UserProfileType, "id" | "role">>
  >(`/api/users/${session.userId}`, {
    method: "GET",
    cache: "no-store",
    headers: { token: accessToken },
  }).catch(() => null);

  return (
    response?.statusCode === 200 &&
    response.content?.id === session.userId &&
    response.content.role === "ADMIN"
  );
}