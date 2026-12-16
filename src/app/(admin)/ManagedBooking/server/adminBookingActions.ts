"use server";

import { BookingService } from "@/features/booking/services/booking.service";
import { apiFetch, ApiFetchError, type ApiResponse } from "@/lib/api-fetch";

import loadAdminBookings, { getAdminBookingToken } from "./loadAdminBookings";

type ActionResult =
  | { ok: true; message?: string }
  | { ok: false; message: string };

type GuestAvatarEntry = [guestId: number, avatar: string | null];

function parsePositiveInteger(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;

  const number = Number(value);
  return Number.isSafeInteger(number) ? number : null;
}

function parseBookingDate(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(date.getTime())) return null;

  const iso = date.toISOString();
  return iso.slice(0, 10) === value ? iso : null;
}

function readMutationResult(
  response: ApiResponse<unknown> | undefined,
  fallback: string,
): ActionResult {
  // HTTP 204 thành công nhưng không có body.
  if (response === undefined) return { ok: true };

  const message = response.message?.trim();

  if (response.statusCode >= 200 && response.statusCode < 300) {
    return message ? { ok: true, message } : { ok: true };
  }

  return { ok: false, message: message || fallback };
}

async function readGuestAvatar(
  guestId: number,
  token: string,
): Promise<string | null> {
  try {
    const response = await apiFetch<
      ApiResponse<{ id: number; avatar?: string | null }>
    >(`/api/users/${guestId}`, {
      method: "GET",
      headers: { token },
    });

    if (response?.statusCode !== 200 || response.content?.id !== guestId) {
      return null;
    }

    const avatar = response.content.avatar;
    return typeof avatar === "string" ? avatar.trim() || null : null;
  } catch {
    return null;
  }
}

export async function loadManagedBookingsAction() {
  const result = await loadAdminBookings({ cached: true });

  if (!result.ok) return result;

  return {
    ok: true as const,
    rooms: result.rooms,
    guests: result.guests,
    optionsUnavailable: result.optionsUnavailable,
  };
}

export async function getAdminBookingGuestAvatars(
  guestIds: number[],
): Promise<GuestAvatarEntry[]> {
  if (!Array.isArray(guestIds)) return [];

  const ids = [...new Set(guestIds)].filter(
    (id) => Number.isSafeInteger(id) && id > 0,
  );

  if (ids.length === 0) return [];

  try {
    const token = await getAdminBookingToken();
    if (!token) return [];

    return await Promise.all(
      ids.map(async (id): Promise<GuestAvatarEntry> => [
        id,
        await readGuestAvatar(id, token),
      ]),
    );
  } catch {
    return [];
  }
}

export async function getAdminBookingGuestAvatar(
  guestId: number,
): Promise<string | null> {
  const [entry] = await getAdminBookingGuestAvatars([guestId]);
  return entry?.[1] ?? null;
}

export async function saveAdminBooking(form: FormData): Promise<ActionResult> {
  if (!(form instanceof FormData)) {
    return { ok: false, message: "Dữ liệu đặt phòng không hợp lệ." };
  }

  try {
    const token = await getAdminBookingToken();
    if (!token) return { ok: false, message: "Bạn không có quyền lưu đơn." };

    const rawId = form.get("id");
    const id = parsePositiveInteger(rawId);
    const maPhong = parsePositiveInteger(form.get("maPhong"));
    const maNguoiDung = parsePositiveInteger(form.get("maNguoiDung"));
    const soLuongKhach = parsePositiveInteger(form.get("soLuongKhach"));
    const ngayDen = parseBookingDate(form.get("ngayDen"));
    const ngayDi = parseBookingDate(form.get("ngayDi"));

    if (rawId !== null && id === null) {
      return { ok: false, message: "Mã đặt phòng không hợp lệ." };
    }

    if (!maPhong || !maNguoiDung || !soLuongKhach) {
      return {
        ok: false,
        message: "Vui lòng chọn phòng, chọn khách và nhập số khách hợp lệ.",
      };
    }

    if (!ngayDen || !ngayDi || ngayDi <= ngayDen) {
      return { ok: false, message: "Ngày trả phòng phải sau ngày nhận phòng." };
    }

    const existing = await BookingService.getAll(token);

    if (existing?.statusCode !== 200 || !Array.isArray(existing.content)) {
      return { ok: false, message: "Chưa kiểm tra được lịch của phòng." };
    }

    if (id !== null && !existing.content.some((booking) => booking.id === id)) {
      return { ok: false, message: "Không tìm thấy đơn cần sửa." };
    }

    const checkIn = ngayDen.slice(0, 10);
    const checkOut = ngayDi.slice(0, 10);

    const hasConflict = existing.content.some(
      (booking) =>
        booking.id !== id &&
        booking.maPhong === maPhong &&
        checkIn < booking.ngayDi.slice(0, 10) &&
        checkOut > booking.ngayDen.slice(0, 10),
    );

    if (hasConflict) {
      return { ok: false, message: "Phòng đã có đơn trùng khoảng ngày này." };
    }

    const payload = { maPhong, maNguoiDung, soLuongKhach, ngayDen, ngayDi };
    const response =
      id === null
        ? await BookingService.create(payload, token)
        : await BookingService.update(id, payload, token);

    return readMutationResult(response, "Không thể lưu đơn đặt phòng.");
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof ApiFetchError
          ? error.message
          : "Chưa xác nhận được kết quả. Kiểm tra danh sách trước khi lưu lại.",
    };
  }
}

export async function deleteAdminBooking(id: number): Promise<ActionResult> {
  if (!Number.isSafeInteger(id) || id < 1) {
    return { ok: false, message: "Mã đặt phòng không hợp lệ." };
  }

  try {
    const token = await getAdminBookingToken();
    if (!token) return { ok: false, message: "Bạn không có quyền xóa đơn." };

    const response = await BookingService.delete(id, token);
    return readMutationResult(response, "Không thể xóa đơn đặt phòng.");
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof ApiFetchError
          ? error.message
          : "Chưa xác nhận được kết quả xóa đơn.",
    };
  }
}