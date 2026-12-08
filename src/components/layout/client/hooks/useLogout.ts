"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { clearUser } from "@/app/(auth)/store/slices/authSlice";
import { useAppDispatch } from "@/redux/hooks";
import { notifyError } from "@/utils/notification";

export default function useLogout() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    if (signingOut) return;

    setSigningOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        notifyError("Không thể đăng xuất. Vui lòng thử lại.");
        return;
      }

      dispatch(clearUser());
      router.refresh();
    } catch {
      notifyError("Không thể đăng xuất. Vui lòng thử lại.");
    } finally {
      setSigningOut(false);
    }
  }

  return { signingOut, handleLogout };
}