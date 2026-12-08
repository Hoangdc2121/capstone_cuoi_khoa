import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";
import { Fail } from "@/lib/api-response";

export async function getRoomAdminToken() {
  const cookieStore = await cookies();
  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );
  const token = cookieStore.get("accessToken")?.value;

  if (!session || !token) {
    return {
      ok: false,
      response: Fail("UNAUTHORIZED", "Vui lòng đăng nhập.", 401),
    } as const;
  }

  const account = await apiFetch<ApiResponse<{ id: number; role?: string }>>(
    `/api/users/${session.userId}`,
    { method: "GET", headers: { token }, cache: "no-store" },
  );

  if (
    account?.statusCode !== 200 ||
    account.content?.id !== session.userId ||
    account.content.role !== "ADMIN"
  ) {
    return {
      ok: false,
      response: Fail("FORBIDDEN", "Bạn không có quyền quản lý phòng.", 403),
    } as const;
  }

  return { ok: true, token } as const;
}