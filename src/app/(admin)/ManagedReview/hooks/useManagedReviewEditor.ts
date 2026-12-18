"use client";

import { useRef, useState } from "react";

import type { ManagedComment } from "../type/managed-comment.types";

export type ManagedReviewDialog =
  | {
      mode: "edit";
      review: ManagedComment;
      content: string;
      rating: number;
    }
  | {
      mode: "delete";
      review: ManagedComment;
    };

type ReviewMutationResponse =
  | { success: true; message?: string }
  | { success: false; error?: { message?: string } };

type UseManagedReviewEditorOptions = {
  onSaved: () => void;
  onDeleted: (reviewId: number) => void;
  onSuccess: (message: string) => void;
};

export default function useManagedReviewEditor({
  onSaved,
  onDeleted,
  onSuccess,
}: UseManagedReviewEditorOptions) {
  const [dialog, setDialog] = useState<ManagedReviewDialog | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  function openEdit(review: ManagedComment) {
    if (inFlight.current) return;

    setError(null);
    setDialog({
      mode: "edit",
      review,
      content: review.noiDung,
      rating: review.saoBinhLuan,
    });
  }

  function openDelete(review: ManagedComment) {
    if (inFlight.current) return;

    setError(null);
    setDialog({ mode: "delete", review });
  }

  function close() {
    if (inFlight.current) return;

    setDialog(null);
    setError(null);
  }

  function changeContent(content: string) {
    setError(null);
    setDialog((current) =>
      current?.mode === "edit" ? { ...current, content } : current,
    );
  }

  function changeRating(rating: number) {
    setError(null);
    setDialog((current) =>
      current?.mode === "edit" ? { ...current, rating } : current,
    );
  }

  async function submit() {
    if (!dialog || inFlight.current) return;

    let options: RequestInit = { method: "DELETE" };

    if (dialog.mode === "edit") {
      const noiDung = dialog.content.trim();
      const saoBinhLuan = dialog.rating;

      if (!noiDung || noiDung.length > 2000) {
        setError("Nội dung đánh giá phải có từ 1 đến 2000 ký tự.");
        return;
      }

      if (
        !Number.isInteger(saoBinhLuan) ||
        saoBinhLuan < 1 ||
        saoBinhLuan > 5
      ) {
        setError("Vui lòng chọn số sao từ 1 đến 5.");
        return;
      }

      options = {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ noiDung, saoBinhLuan }),
      };
    }

    const fallback =
      dialog.mode === "edit"
        ? "Không thể cập nhật đánh giá."
        : "Không thể xóa đánh giá.";

    const successMessage =
      dialog.mode === "edit"
        ? "Cập nhật đánh giá thành công."
        : "Xóa đánh giá thành công.";

    inFlight.current = true;
    setPending(true);
    setError(null);

    let responseMessage: string | undefined;

    try {
      const response = await fetch(`/api/reviews/${dialog.review.id}`, options);

      const body: ReviewMutationResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || body?.success !== true) {
        setError(
          (body?.success === false ? body.error?.message : undefined) ??
            fallback,
        );
        return;
      }

      responseMessage = body.message;
    } catch {
      setError(`${fallback} Vui lòng thử lại.`);
      return;
    } finally {
      inFlight.current = false;
      setPending(false);
    }

    setDialog(null);
    onSuccess(responseMessage || successMessage);

    if (dialog.mode === "delete") {
      onDeleted(dialog.review.id);
    } else {
      onSaved();
    }
  }

  return {
    dialog,
    pending,
    error,
    openEdit,
    openDelete,
    close,
    changeContent,
    changeRating,
    submit,
  };
}