"use client";

import { useAppSelector } from "@/redux/hooks";

export default function useAdminSidebar() {
  const { user, status } = useAppSelector((state) => state.auth);

  const account =
    status === "authenticated" && user
      ? {
          name: user.name?.trim() || "Tài khoản",
          email: user.email,
          avatar: user.avatar?.trim() || undefined,
        }
      : null;

  return {
    checking: status === "checking",
    account,
  };
}