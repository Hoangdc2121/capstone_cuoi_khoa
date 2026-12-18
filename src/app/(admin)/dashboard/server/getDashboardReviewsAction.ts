"use server";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";

import { getDeferredDashboardReviews } from "./getDashboardReviews";

export default async function getDashboardReviewsAction() {
  const auth = await requireAdminSession();

  if (!auth.ok) {
    return {
      ok: false as const,
      status: auth.status,
      message: auth.message,
    };
  }

  try {
    const data = await getDeferredDashboardReviews();

    return {
      ok: true as const,
      data,
    };
  } catch {
    return {
      ok: false as const,
      status: 502 as const,
      message: "Không thể tải đánh giá gần đây. Vui lòng thử lại.",
    };
  }
}