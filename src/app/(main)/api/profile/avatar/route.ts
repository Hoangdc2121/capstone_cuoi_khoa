import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { UserService } from "@/features/users/services/user.service";
import { ApiFetchError } from "@/lib/api-fetch";

const MAX_AVATAR_SIZE = 1_000_000;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  const cookieStore = await cookies();

  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );
  const token = cookieStore.get("accessToken")?.value;

  if (!session || !token) {
    return Response.json(
      { message: "Vui lòng đăng nhập lại để cập nhật ảnh đại diện." },
      { status: 401 },
    );
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("formFile");

  if (!(file instanceof File) || file.size === 0) {
    return Response.json(
      { message: "Vui lòng chọn ảnh đại diện." },
      { status: 400 },
    );
  }

  if (file.size >= MAX_AVATAR_SIZE) {
    return Response.json(
      { message: "Vui lòng chọn ảnh đại diện có dung lượng dưới 1 MB." },
      { status: 413 },
    );
  }

  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return Response.json(
      { message: "Vui lòng chọn ảnh JPG, PNG hoặc WebP." },
      { status: 415 },
    );
  }

  try {
    await UserService.uploadAvatar(file, token);

    return Response.json({ message: "Đã cập nhật ảnh đại diện." });
  } catch (error) {
    console.error(
      "[profile/avatar]",
      error instanceof ApiFetchError
        ? {
            backendStatus: error.status,
            backendMessage: error.message,
          }
        : { errorName: error instanceof Error ? error.name : typeof error },
    );
    return Response.json(
      { message: "Không thể cập nhật ảnh đại diện. Vui lòng thử lại." },
      { status: 502 },
    );
  }
}
