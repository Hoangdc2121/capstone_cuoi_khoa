"use client";

import { useEffect } from "react";

import {
  clearUser,
  sessionCheckFailed,
  setUser,
} from "@/app/(auth)/store/slices/authSlice";
import type { UserRole } from "@/features/users/types/user.types";
import type { ApiError, ApiSuccess } from "@/lib/api-response";
import { useAppStore } from "@/redux/hooks";

type SessionResult =
  | ApiSuccess<{
      email: string;
      name?: string;
      avatar?: string | null;
      role?: UserRole | null;
    }>
  | ApiError;

export default function AuthInitializer() {
  const store = useAppStore();

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    // Không để trạng thái checking kéo dài nếu mất kết nối.
    const timeout = window.setTimeout(() => {
      controller.abort();
    }, 10_000);

    async function restoreSession() {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        });

        // Không ghi đè nếu người dùng vừa đăng nhập trong lúc chờ.
        if (!active || store.getState().auth.status !== "checking") {
          return;
        }

        if (response.status === 401) {
          store.dispatch(clearUser());
          return;
        }

        if (!response.ok) {
          throw new Error("Không thể kiểm tra phiên.");
        }

        const body: SessionResult = await response.json();

        if (!active || store.getState().auth.status !== "checking") {
          return;
        }

        if (
          !body.success ||
          typeof body.data?.email !== "string" ||
          !body.data.email
        ) {
          throw new Error("Phản hồi phiên không hợp lệ.");
        }

        const { email, name, avatar, role } = body.data;
        const displayName = typeof name === "string" ? name.trim() : "";
        const avatarUrl = typeof avatar === "string" ? avatar.trim() : "";

        store.dispatch(
          setUser({
            email,
            ...(displayName ? { name: displayName } : {}),
            avatar: avatarUrl || null,
            role: role ?? null,
          }),
        );
      } catch {
        if (active && store.getState().auth.status === "checking") {
          store.dispatch(sessionCheckFailed());
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void restoreSession();

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [store]);

  return null;
}
