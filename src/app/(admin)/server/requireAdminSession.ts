import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

type AdminProfile = {
  id: number;
  role: string;
};

export default async function requireAdminSession() {
  const cookieStore = await cookies();
  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );
  const token = cookieStore.get("accessToken")?.value;

  if (!session || !token) {
    return {
      ok: false,
      status: 401,
      code: "UNAUTHORIZED",
      message: "Vui lòng đăng nhập để tiếp tục.",
    } as const;
  }

  const verificationFailed = {
    ok: false,
    status: 502,
    code: "ADMIN_VERIFICATION_FAILED",
    message: "Không thể xác minh quyền quản trị. Vui lòng thử lại.",
  } as const;

  try {
    const result = await apiFetch<ApiResponse<AdminProfile>>(
      `/api/users/${session.userId}`,
      {
        headers: { token },
        cache: "no-store",
      },
    );

    const profile = result?.content;

    if (
      result?.statusCode !== 200 ||
      profile?.id !== session.userId ||
      typeof profile.role !== "string"
    ) {
      return verificationFailed;
    }

    if (profile.role !== "ADMIN") {
      return {
        ok: false,
        status: 403,
        code: "FORBIDDEN",
        message: "Bạn không có quyền truy cập trang quản trị.",
      } as const;
    }

    return { ok: true, token, userId: session.userId } as const;
  } catch {
    return verificationFailed;
  }
}