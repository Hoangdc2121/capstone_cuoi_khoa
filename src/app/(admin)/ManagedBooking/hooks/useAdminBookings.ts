"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import type { ApiError, ApiSuccess } from "@/lib/api-response";

import { getAdminBookingGuestAvatars } from "../server/adminBookingActions";
import type {
  AdminBookingRow,
  AdminBookingView,
  AdminBookingsContentProps,
} from "../types/adminBooking.types";
import useAdminBookingMutations from "./useAdminBookingMutations";

type BookingPage = {
  items: AdminBookingRow[];
  total: number;
  page: number;
  pageSize: number;
  checkInCount: number;
  checkOutCount: number;
};

type BookingPageResult =
  | {
      key: string;
      data: BookingPage;
      error: null;
      errorStatus: null;
    }
  | {
      key: string;
      data: null;
      error: string;
      errorStatus: number | null;
    };

const DEFAULT_PAGE_SIZE = 10;
const BOOKING_LOAD_ERROR =
  "Không thể tải danh sách đặt phòng. Vui lòng thử lại.";

export default function useAdminBookings({
  rooms,
  guests,
  optionsUnavailable,
  initialView,
  initialDate,
  refreshVersion,
}: AdminBookingsContentProps) {
  const searchParams = useSearchParams();
  const [view, setView] = useState<AdminBookingView>(initialView);
  const [date, setDate] = useState(initialDate);
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState<BookingPageResult | null>(null);
  const [guestAvatars, setGuestAvatars] = useState<
    Record<number, string | null>
  >({});

  const query = searchParams.get("keyword") ?? "";
  const rawPageIndex = searchParams.get("pageIndex") ?? "";
  const parsedPageIndex = Number(rawPageIndex);
  const page =
    /^[1-9]\d*$/.test(rawPageIndex) && Number.isSafeInteger(parsedPageIndex)
      ? parsedPageIndex
      : 1;

  const params = new URLSearchParams({
    pageIndex: String(page),
    keyword: query.trim(),
    view,
  });

  if (view === "schedule") {
    params.set("date", date);
  }

  const url = `/api/bookings?${params.toString()}`;
  const requestKey = JSON.stringify([url, refreshVersion, reloadCount]);
  const currentResult = result?.key === requestKey ? result : null;
  const data = currentResult?.data;
  const loading = currentResult === null;
  const loadError = currentResult?.error ?? null;
  const loadErrorStatus = currentResult?.errorStatus ?? null;
  const accessDenied = result?.errorStatus === 401 || result?.errorStatus === 403;

  useEffect(() => {
    const controller = new AbortController();

    async function loadPage() {
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: controller.signal,
        });

        const body: ApiSuccess<BookingPage> | ApiError | null =
          await response.json().catch(() => null);

        if (controller.signal.aborted) return;

        if (!response.ok || body?.success !== true) {
          const message =
            body?.success === false ? body.error.message : undefined;

          setResult({
            key: requestKey,
            data: null,
            error:
              message ??
              (response.status === 401
                ? "Vui lòng đăng nhập để tiếp tục."
                : BOOKING_LOAD_ERROR),
            errorStatus: response.ok ? null : response.status,
          });
          return;
        }

        if (!Array.isArray(body.data?.items)) {
          setResult({
            key: requestKey,
            data: null,
            error: "Dữ liệu danh sách đặt phòng không hợp lệ.",
            errorStatus: null,
          });
          return;
        }

        setResult({
          key: requestKey,
          data: body.data,
          error: null,
          errorStatus: null,
        });
      } catch {
        if (controller.signal.aborted) return;

        setResult({
          key: requestKey,
          data: null,
          error: BOOKING_LOAD_ERROR,
          errorStatus: null,
        });
      }
    }

    void loadPage();

    return () => controller.abort();
  }, [requestKey, url]);

  const visibleBookings = (data?.items ?? []).map((booking) => {
    const avatar = guestAvatars[booking.maNguoiDung];

    return !booking.guestAvatar && avatar
      ? { ...booking, guestAvatar: avatar }
      : booking;
  });

  const mutations = useAdminBookingMutations(visibleBookings);
  const { busy, editor, openEditor } = mutations;

  const addDisabled =
    accessDenied ||
    busy ||
    optionsUnavailable ||
    rooms.length === 0 ||
    guests.length === 0;

  const missingGuestIds = [
    ...new Set(
      visibleBookings
        .filter(
          ({ guestAvatar, maNguoiDung }) =>
            !guestAvatar && guestAvatars[maNguoiDung] === undefined,
        )
        .map(({ maNguoiDung }) => maNguoiDung),
    ),
  ].join(",");

  useEffect(() => {
    if (!missingGuestIds) return;

    let active = true;
    const ids = missingGuestIds.split(",").map(Number);

    void getAdminBookingGuestAvatars(ids)
      .then((entries) => {
        if (active && entries.length > 0) {
          setGuestAvatars((previous) => ({
            ...previous,
            ...Object.fromEntries(entries),
          }));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [missingGuestIds]);

  function updateBookingUrl(
    update: (params: URLSearchParams) => void,
    mode: "replace" | "push" = "replace",
  ) {
    const currentUrl = new URL(window.location.href);
    const nextUrl = new URL(currentUrl.href);

    update(nextUrl.searchParams);

    if (nextUrl.href === currentUrl.href) return;

    if (mode === "push") {
      window.history.pushState(null, "", nextUrl);
    } else {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function changeView(nextView: AdminBookingView) {
    setView(nextView);
    updateBookingUrl((params) => params.delete("pageIndex"));
  }

  function changeQuery(nextQuery: string) {
    updateBookingUrl((params) => {
      params.delete("pageIndex");

      if (nextQuery) {
        params.set("keyword", nextQuery);
      } else {
        params.delete("keyword");
      }
    });
  }

  function changeDate(nextDate: string) {
    setDate(nextDate);
    updateBookingUrl((params) => params.delete("pageIndex"));
  }

  function changePage(nextPage: number) {
    updateBookingUrl((params) => {
      params.set("pageIndex", String(nextPage));
    }, "push");
  }

  function openCreateEditor() {
    openEditor({ mode: "create" });
  }

  function openEditEditor(booking: AdminBookingRow) {
    openEditor({ mode: "edit", booking });
  }

  return {
    ...mutations,
    hasLoadedOnce: result !== null,
    view,
    query,
    page: data?.page ?? page,
    pageSize: data?.pageSize ?? DEFAULT_PAGE_SIZE,
    total: data?.total ?? 0,
    visibleBookings,
    loading,
    loadError,
    loadErrorStatus,
    accessDenied,
    scheduleDate: view === "schedule" ? date : undefined,
    checkInCount: data?.checkInCount ?? 0,
    checkOutCount: data?.checkOutCount ?? 0,
    addDisabled,
    editingBooking: editor?.mode === "edit" ? editor.booking : undefined,
    changeView,
    changeQuery,
    changeDate,
    changePage,
    retry: () => setReloadCount((count) => count + 1),
    openCreateEditor,
    openEditEditor,
  };
}