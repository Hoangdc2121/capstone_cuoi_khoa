"use client";

import { Form } from "antd";
import { useMemo } from "react";

import type { DateRangeValue } from "@/components/common/AppDatePicker";


import type {
  AdminBookingOption,
  AdminBookingRoomOption,
  AdminBookingRow,
} from "../types/adminBooking.types";
import getRoomBookingPrice from "@/features/rooms/hooks/getRoomBookingPrice";

export type BookingFormValues = {
  maNguoiDung: number;
  maPhong: number;
  dates: DateRangeValue;
  soLuongKhach: number;
};

type UseAdminBookingEditorOptions = {
  booking: AdminBookingRow | undefined;
  bookings: readonly AdminBookingRow[];
  rooms: AdminBookingRoomOption[];
  guests: AdminBookingOption[];
  onSave: (form: FormData) => Promise<void>;
};

function buildSelectOptions(
  items: AdminBookingOption[],
  current?: AdminBookingOption,
) {
  const options = items.map(({ id, label }) => ({
    value: id,
    label: `${label} · #${id}`,
  }));

  if (current && !items.some(({ id }) => id === current.id)) {
    options.unshift({
      value: current.id,
      label: `${current.label} · #${current.id}`,
    });
  }

  return options;
}

async function validateDates(_rule: unknown, dates?: DateRangeValue) {
  if (!dates?.checkIn || !dates.checkOut) {
    throw new Error("Vui lòng chọn ngày nhận và ngày trả phòng.");
  }

  if (dates.checkOut <= dates.checkIn) {
    throw new Error("Ngày trả phòng phải sau ngày nhận phòng.");
  }
}

export default function useAdminBookingEditor({
  booking,
  bookings,
  rooms,
  guests,
  onSave,
}: UseAdminBookingEditorOptions) {
  const [form] = Form.useForm<BookingFormValues>();
  const roomId = Form.useWatch("maPhong", form) ?? booking?.maPhong;
  const dates: DateRangeValue | undefined = Form.useWatch("dates", form);

  const { roomOptions, guestOptions } = useMemo(
    () => ({
      roomOptions: buildSelectOptions(
        rooms,
        booking ? { id: booking.maPhong, label: booking.roomName } : undefined,
      ),
      guestOptions: buildSelectOptions(
        guests,
        booking
          ? { id: booking.maNguoiDung, label: booking.guestName }
          : undefined,
      ),
    }),
    [booking, rooms, guests],
  );

  const selectedRoom = rooms.find(({ id }) => id === roomId);
  const capacity = selectedRoom?.capacity ?? null;
  const nightlyPrice = selectedRoom?.nightlyPrice ?? null;

  const bookingPrice =
    nightlyPrice !== null && dates?.checkIn && dates.checkOut
      ? getRoomBookingPrice(nightlyPrice, dates)
      : null;

  const guestCountOptions = Array.from(
    { length: capacity ?? 0 },
    (_, index) => ({
      value: index + 1,
      label: `${index + 1} khách`,
    }),
  );

  const bookedRanges =
    roomId === undefined
      ? undefined
      : bookings
          .filter(({ id, maPhong }) => maPhong === roomId && id !== booking?.id)
          .map(({ ngayDen, ngayDi }) => ({
            checkIn: ngayDen.slice(0, 10),
            checkOut: ngayDi.slice(0, 10),
          }));

  const initialValues: Partial<BookingFormValues> = booking
    ? {
        maNguoiDung: booking.maNguoiDung,
        maPhong: booking.maPhong,
        dates: {
          checkIn: booking.ngayDen.slice(0, 10),
          checkOut: booking.ngayDi.slice(0, 10),
        },
        soLuongKhach: booking.soLuongKhach,
      }
    : {
        dates: { checkIn: "", checkOut: "" },
        soLuongKhach: 1,
      };

  function handleRoomChange(nextRoomId: number) {
    const nextCapacity =
      rooms.find(({ id }) => id === nextRoomId)?.capacity ?? null;
    const currentCount = form.getFieldValue("soLuongKhach");

    if (
      nextCapacity === null ||
      (typeof currentCount === "number" && currentCount > nextCapacity)
    ) {
      form.setFieldValue("soLuongKhach", undefined);
    }
  }

  function submit(values: BookingFormValues) {
    const payload = new FormData();

    if (booking) payload.set("id", String(booking.id));

    payload.set("maNguoiDung", String(values.maNguoiDung));
    payload.set("maPhong", String(values.maPhong));
    payload.set("ngayDen", values.dates.checkIn);
    payload.set("ngayDi", values.dates.checkOut);
    payload.set("soLuongKhach", String(values.soLuongKhach));

    return onSave(payload);
  }

  return {
    form,
    roomId,
    roomOptions,
    guestOptions,
    initialValues,
    capacity,
    nightlyPrice,
    bookingPrice,
    guestCountOptions,
    bookedRanges,
    handleRoomChange,
    validateDates,
    submit,
  };
}