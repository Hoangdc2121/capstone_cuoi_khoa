"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { notifySuccess } from "@/utils/notification";

import {
  deleteAdminBooking,
  getAdminBookingGuestAvatar,
  saveAdminBooking,
} from "../server/adminBookingActions";
import type { AdminBookingRow } from "../types/adminBooking.types";

type BookingEditor =
  | { mode: "create" }
  | { mode: "edit"; booking: AdminBookingRow };

export default function useAdminBookingMutations(
  bookings: readonly AdminBookingRow[],
) {
  const router = useRouter();
  const mutationRef = useRef(false);
  const [refreshing, startRefresh] = useTransition();

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [editor, setEditor] = useState<BookingEditor | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [loadedAvatar, setLoadedAvatar] = useState<{
    guestId: number;
    url: string | null;
  } | null>(null);

  const selectedBooking = bookings.find(({ id }) => id === selectedId);
  const guestId = selectedBooking?.maNguoiDung;
  const guestAvatar = selectedBooking?.guestAvatar;
  const busy = saving || deleting || refreshing;

  useEffect(() => {
    if (guestId === undefined || guestAvatar) return;

    let active = true;

    void getAdminBookingGuestAvatar(guestId)
      .catch(() => null)
      .then((url) => {
        if (active) {
          setLoadedAvatar({ guestId, url });
        }
      });

    return () => {
      active = false;
    };
  }, [guestId, guestAvatar]);

  const bookingWithAvatar =
    selectedBooking &&
    !selectedBooking.guestAvatar &&
    loadedAvatar?.guestId === selectedBooking.maNguoiDung
      ? { ...selectedBooking, guestAvatar: loadedAvatar.url }
      : selectedBooking;

  function openDetails(booking: AdminBookingRow) {
    setDeleteError("");
    setSelectedId(booking.id);
  }

  function closeDetails() {
    if (!mutationRef.current) setSelectedId(null);
  }

  function openEditor(nextEditor: BookingEditor) {
    if (busy || mutationRef.current) return;

    setFormError("");
    setEditor(nextEditor);
  }

  function closeEditor() {
    if (!mutationRef.current) setEditor(null);
  }

  async function handleSave(form: FormData) {
    if (!editor || busy || mutationRef.current) return;

    mutationRef.current = true;
    setSaving(true);
    setFormError("");

    try {
      const result = await saveAdminBooking(form);

      if (!result.ok) {
        setFormError(result.message);
        return;
      }

      notifySuccess(
        editor.mode === "edit" ? "Đã cập nhật đơn." : "Đã thêm đơn đặt phòng.",
      );
      setEditor(null);
      startRefresh(() => router.refresh());
    } catch {
      setFormError(
        "Chưa xác nhận được kết quả. Kiểm tra danh sách trước khi lưu lại.",
      );
    } finally {
      mutationRef.current = false;
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (busy || mutationRef.current) return;

    mutationRef.current = true;
    setDeleting(true);
    setDeleteError("");

    try {
      const result = await deleteAdminBooking(id);

      if (!result.ok) {
        setDeleteError(result.message);
        return;
      }

      notifySuccess("Đã xóa đơn đặt phòng.");
      setSelectedId(null);
      startRefresh(() => router.refresh());
    } catch {
      setDeleteError("Chưa xác nhận được kết quả xóa đơn.");
    } finally {
      mutationRef.current = false;
      setDeleting(false);
    }
  }

  return {
    selectedBooking: bookingWithAvatar,
    editor,
    busy,
    saving,
    deleting,
    formError,
    deleteError,
    openDetails,
    closeDetails,
    openEditor,
    closeEditor,
    handleSave,
    handleDelete,
  };
}