"use client";

import { Form } from "antd";
import { useEffect, useMemo, useState } from "react";

import type { DateRangeValue } from "@/components/common/AppDatePicker";
import getRoomBookingPrice from "@/features/rooms/hooks/getRoomBookingPrice";
import type { ApiError, ApiSuccess } from "@/lib/api-response";

import type {
  AdminBookingOption,
  AdminBookingRoomOption,
  AdminBookingRow,
} from "../types/adminBooking.types";

export type BookingFormValues = {
  maNguoiDung: number;
  maPhong: number;
  dates: DateRangeValue;
  soLuongKhach: number;
};

type UseAdminBookingEditorOptions = {
  booking: AdminBookingRow | undefined;
  rooms: AdminBookingRoomOption[];
  guests: AdminBookingOption[];
  onSave: (form: FormData) => Promise<void>;
};

type RoomScheduleResult =
  | { url: string; ranges: DateRangeValue[]; error?: never }
  | { url: string; ranges?: never; error: string };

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
  rooms,
  guests,
  onSave,
}: UseAdminBookingEditorOptions) {
  const [form] = Form.useForm<BookingFormValues>();
  const [schedule, setSchedule] = useState<RoomScheduleResult | null>(null);
  const [scheduleAttempt, setScheduleAttempt] = useState(0);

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

  const scheduleParams = new URLSearchParams();

  if (roomId !== undefined) {
    scheduleParams.set("roomId", String(roomId));
  }

  if (booking) {
    scheduleParams.set("excludeBookingId", String(booking.id));
  }

  const scheduleUrl =
    roomId === undefined
      ? null
      : `/api/bookings/room-schedule?${scheduleParams.toString()}`;

  const activeSchedule = schedule?.url === scheduleUrl ? schedule : null;
  const bookedRanges = activeSchedule?.ranges;
  const scheduleError = activeSchedule?.error;
  const scheduleLoading = scheduleUrl !== null && activeSchedule === null;

  useEffect(() => {
    if (scheduleUrl === null) return;

    const controller = new AbortController();

    async function loadSchedule(url: string) {
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: controller.signal,
        });

        const body: ApiSuccess<DateRangeValue[]> | ApiError =
          await response.json();

        if (!body.success) {
          throw new Error(body.error.message);
        }

        if (!response.ok || !Array.isArray(body.data)) {
          throw new Error("Chưa tải được lịch của phòng.");
        }

        if (!controller.signal.aborted) {
          setSchedule({ url, ranges: body.data });
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setSchedule({
          url,
          error:
            error instanceof Error && error.name !== "SyntaxError"
              ? error.message
              : "Chưa tải được lịch của phòng.",
        });
      }
    }

    void loadSchedule(scheduleUrl);

    return () => controller.abort();
  }, [scheduleUrl, scheduleAttempt]);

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

  function retrySchedule() {
    setSchedule(null);
    setScheduleAttempt((attempt) => attempt + 1);
  }

  function handleRoomChange(nextRoomId: number) {
    setSchedule(null);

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
    if (bookedRanges === undefined || values.maPhong !== roomId) return;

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
    scheduleLoading,
    scheduleError,
    retrySchedule,
    handleRoomChange,
    validateDates,
    submit,
  };
}