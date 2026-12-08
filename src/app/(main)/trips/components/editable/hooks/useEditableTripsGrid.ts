"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ComponentProps } from "react";

import type { DateRangeValue } from "@/components/common/AppDatePicker";
import useRoomAvailability from "@/features/booking/hooks/useRoomAvailability";
import type { BookingType } from "@/features/booking/types/booking.types";
import { notifySuccess } from "@/utils/notification";

import type TripsGrid from "../../results/TripsGrid";

type RoomsById = ComponentProps<typeof TripsGrid>["roomsById"];

export function useEditableTripsGrid(roomsById: RoomsById) {
  const router = useRouter();
  const savingRef = useRef(false);

  const [editingBooking, setEditingBooking] = useState<BookingType | null>(null);
  const [dates, setDates] = useState<DateRangeValue>({
    checkIn: "",
    checkOut: "",
  });
  const [guestCount, setGuestCount] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [bookingToDelete, setBookingToDelete] = useState<BookingType | null>(
    null,
  );
  const [deleteError, setDeleteError] = useState("");

  const { bookedRanges, availabilityError } = useRoomAvailability(
    editingBooking?.maPhong,
    editingBooking?.id,
  );

  const roomCapacity = editingBooking
    ? roomsById.get(editingBooking.maPhong)?.khach
    : undefined;

  const maxGuests =
    typeof roomCapacity === "number" &&
    Number.isSafeInteger(roomCapacity) &&
    roomCapacity > 0
      ? roomCapacity
      : null;

  const guestOptions = Array.from({ length: maxGuests ?? 0 }, (_, index) => ({
    value: index + 1,
    label: `${index + 1} khách`,
  }));

  if (guestCount !== null && (maxGuests === null || guestCount > maxGuests)) {
    guestOptions.unshift({ value: guestCount, label: `${guestCount} khách` });
  }

  function openEditor(booking: BookingType) {
    setError("");
    setDates({
      checkIn: booking.ngayDen.slice(0, 10),
      checkOut: booking.ngayDi.slice(0, 10),
    });
    setGuestCount(booking.soLuongKhach);
    setEditingBooking(booking);
  }

  function closeEditor() {
    if (!savingRef.current) setEditingBooking(null);
  }

  function changeDates(value: DateRangeValue) {
    setDates(value);
    setError("");
  }

  function changeGuestCount(value: number) {
    setGuestCount(value);
    setError("");
  }

  async function saveBooking() {
    if (!editingBooking || savingRef.current || bookedRanges === undefined) {
      return;
    }

    const { checkIn: ngayDen, checkOut: ngayDi } = dates;
    const soLuongKhach = guestCount;

    if (!ngayDen || !ngayDi) {
      setError("Vui lòng chọn ngày nhận và ngày trả phòng.");
      return;
    }

    if (ngayDi <= ngayDen) {
      setError("Ngày trả phòng phải sau ngày nhận phòng.");
      return;
    }

    if (
      soLuongKhach === null ||
      !Number.isSafeInteger(soLuongKhach) ||
      soLuongKhach < 1
    ) {
      setError("Vui lòng chọn số khách hợp lệ.");
      return;
    }

    if (maxGuests !== null && soLuongKhach > maxGuests) {
      setError(`Phòng này nhận tối đa ${maxGuests} khách.`);
      return;
    }

    savingRef.current = true;
    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/booking/${editingBooking.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ngayDen, ngayDi, soLuongKhach }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        setError(
          typeof result?.error?.message === "string"
            ? result.error.message
            : "Không thể cập nhật đơn đặt phòng. Vui lòng thử lại.",
        );
        return;
      }

      setEditingBooking(null);
      notifySuccess("Cập nhật đặt phòng thành công!");
      router.refresh();
    } catch {
      setError("Không thể kết nối. Vui lòng thử lại.");
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }

  function openDeleteConfirmation(booking: BookingType) {
    setDeleteError("");
    setBookingToDelete(booking);
  }

  function closeDeleteConfirmation() {
    if (!savingRef.current) setBookingToDelete(null);
  }

  async function deleteBooking() {
    if (!bookingToDelete || savingRef.current) return;

    savingRef.current = true;
    setIsSaving(true);
    setDeleteError("");

    try {
      const response = await fetch(`/api/booking/${bookingToDelete.id}`, {
        method: "DELETE",
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        setDeleteError(
          typeof result?.error?.message === "string"
            ? result.error.message
            : "Không thể hủy đặt phòng. Vui lòng thử lại.",
        );
        return;
      }

      setBookingToDelete(null);
      notifySuccess("Hủy đặt phòng thành công!");
      router.refresh();
    } catch {
      setDeleteError("Không thể kết nối. Vui lòng thử lại.");
    } finally {
      savingRef.current = false;
      setIsSaving(false);
    }
  }

  return {
    editingBooking,
    dates,
    guestCount,
    guestOptions,
    bookedRanges,
    availabilityError,
    isSaving,
    isEditDisabled: isSaving || bookedRanges === undefined,
    isGuestSelectDisabled: isSaving || maxGuests === null,
    error,
    bookingToDelete,
    deleteError,
    openEditor,
    closeEditor,
    changeDates,
    changeGuestCount,
    saveBooking,
    openDeleteConfirmation,
    closeDeleteConfirmation,
    deleteBooking,
  };
}