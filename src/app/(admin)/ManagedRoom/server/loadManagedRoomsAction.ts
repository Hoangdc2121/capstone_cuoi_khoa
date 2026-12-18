"use server";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";

import {
  loadManagedRoomsPage,
  type ManagedRoomsSearchParams,
} from "./loadManagedRoomsPage";

export default async function loadManagedRoomsAction(
  params: ManagedRoomsSearchParams,
) {
  const auth = await requireAdminSession();

  if (!auth.ok) {
    return {
      ok: false as const,
      status: auth.status,
      message: auth.message,
    };
  }

  return loadManagedRoomsPage({
    page: typeof params?.page === "string" ? params.page : "",
    q: typeof params?.q === "string" ? params.q : "",
  });
}