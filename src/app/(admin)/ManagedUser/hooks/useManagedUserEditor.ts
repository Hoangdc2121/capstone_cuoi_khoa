"use client";

import { useRef, useState } from "react";

import type {
  CreateUserPayload,
  UpdateManagedUserPayload,
  UserProfileType,
} from "@/features/users/types/user.types";
import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";
import type { ApiError, ApiSuccess } from "@/lib/api-response";
import { notifyError, notifySuccess } from "@/utils/notification";

export type ManagedUserEditDialog =
  | { mode: "create" }
  | { mode: "edit"; user: UserProfileType };

type ManagedUserDialog =
  | ManagedUserEditDialog
  | { mode: "details"; user: UserProfileType }
  | { mode: "delete"; user: UserProfileType };

type ManagedUserMutationMode = ManagedUserEditDialog["mode"] | "delete";

export default function useManagedUserEditor(
  onChanged: (mode: ManagedUserMutationMode) => void,
) {
  const [dialog, setDialog] = useState<ManagedUserDialog | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  useMobileModalScrollLock(dialog !== null);

  function openDialog(next: ManagedUserDialog) {
    if (inFlight.current) return;

    setError(null);
    setDialog(next);
  }

  function close() {
    if (!inFlight.current) setDialog(null);
  }

  async function send(
    mode: ManagedUserMutationMode,
    url: string,
    options: RequestInit,
  ) {
    if (inFlight.current) return;

    inFlight.current = true;
    setPending(true);
    setError(null);

    try {
      const response = await fetch(url, options);
      const body: ApiSuccess<unknown> | ApiError = await response.json();

      if (!body.success) {
        setError(body.error.message);
        notifyError(body.error.message);
        return;
      }

      if (!response.ok) {
        const message = "Không thể thực hiện thao tác. Vui lòng thử lại.";
        setError(message);
        notifyError(message);
        return;
      }

      notifySuccess(body.message?.trim() || "Thao tác thành công.");
      setDialog(null);
      onChanged(mode);
    } catch {
      const message = "Không thể hoàn tất thao tác. Vui lòng thử lại.";
      setError(message);
      notifyError(message);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  function submit(data: CreateUserPayload | UpdateManagedUserPayload) {
    if (!dialog || (dialog.mode !== "create" && dialog.mode !== "edit")) {
      return;
    }

    const creating = dialog.mode === "create";

    return send(
      dialog.mode,
      creating ? "/api/users" : `/api/users/${dialog.user.id}`,
      {
        method: creating ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );
  }

  function confirmDelete() {
    if (dialog?.mode !== "delete") return;

    return send("delete", `/api/users/${dialog.user.id}`, {
      method: "DELETE",
    });
  }

  return {
    dialog,
    pending,
    error,
    openDialog,
    close,
    submit,
    confirmDelete,
  };
}