import type { BookingType } from "@/features/booking/types/booking.types";

export type AdminBookingView = "all" | "upcoming" | "schedule";

export type AdminBookingRow = BookingType & {
  guestName: string;
  guestAvatar: string | null;
  roomName: string;
  roomImage: string | null;
};

export type AdminBookingOption = {
  id: number;
  label: string;
};

export type AdminBookingRoomOption = AdminBookingOption & {
  capacity: number | null;
  nightlyPrice: number | null;
};

export type AdminBookingsResult =
  | {
      ok: true;
      bookings: AdminBookingRow[];
      rooms: AdminBookingRoomOption[];
      guests: AdminBookingOption[];
      optionsUnavailable: boolean;
    }
  | {
      ok: false;
      reason: "forbidden" | "load";
    };

export type AdminBookingsContentProps = {
  bookings: AdminBookingRow[];
  rooms: AdminBookingRoomOption[];
  guests: AdminBookingOption[];
  optionsUnavailable: boolean;
  initialView: AdminBookingView;
  initialDate: string;
  today: string;
};