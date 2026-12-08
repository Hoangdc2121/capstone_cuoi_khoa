import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { UserService } from "@/features/users/services/user.service";
import { updateProfileSchema } from "@/validations/profile.schema";

function isValidBirthday(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

export async function PATCH(request: Request) {
  const cookieStore = await cookies();
  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );

  if (!session) {
    return Response.json(
      { message: "Vui lòng đăng nhập để cập nhật hồ sơ." },
      { status: 401 },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        message:
          parsed.error.issues[0]?.message ?? "Dữ liệu hồ sơ không hợp lệ.",
      },
      { status: 400 },
    );
  }

  const { name, phone, birthday } = parsed.data;

  try {
    const currentProfile = await UserService.getById(session.userId);

    if (!currentProfile?.email) {
      return Response.json(
        { message: "Không tải được hồ sơ hiện tại." },
        { status: 502 },
      );
    }

    const result = await UserService.updateProfile(session.userId, {
      name,
      email: currentProfile.email,
      phone,
      birthday,
      gender: currentProfile.gender,
    });

    if (!result || result.statusCode < 200 || result.statusCode >= 300) {
      return Response.json(
        { message: "Không thể cập nhật hồ sơ." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Đã cập nhật hồ sơ." });
  } catch {
    return Response.json(
      { message: "Không thể cập nhật hồ sơ. Vui lòng thử lại." },
      { status: 502 },
    );
  }
}
