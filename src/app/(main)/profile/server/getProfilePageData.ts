import "server-only";

import { cookies } from "next/headers";

import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/app/(auth)/server/session";
import { BookingService } from "@/features/booking/services/booking.service";
import { UserService } from "@/features/users/services/user.service";

export async function getProfilePageData() {
  const cookieStore = await cookies();
  const session = await verifySessionToken(
    cookieStore.get(SESSION_COOKIE_NAME)?.value,
  );

  if (!session) {
    return { isSignedIn: false } as const;
  }

  const [profileResult, bookingsResult] = await Promise.allSettled([
    UserService.getById(session.userId),
    BookingService.getByUser(session.userId),
  ]);

  const profile =
    profileResult.status === "fulfilled" ? profileResult.value : null;

  const bookingResponse =
    bookingsResult.status === "fulfilled" ? bookingsResult.value : null;

  const bookings =
    bookingResponse &&
    bookingResponse.statusCode >= 200 &&
    bookingResponse.statusCode < 300 &&
    Array.isArray(bookingResponse.content)
      ? bookingResponse.content
      : null;

  return {
    isSignedIn: true,
    profile,
    bookings,
  } as const;
}