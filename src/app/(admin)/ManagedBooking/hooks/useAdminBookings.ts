"use client";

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
  | { key: string; data: BookingPage; error: null }
  | { key: string; data: null; error: string };

const DEFAULT_PAGE_SIZE = 10;

export default function useAdminBookings({
  rooms,
  guests,
  optionsUnavailable,
  initialView,
  initialDate,
  refreshVersion,
}: AdminBookingsContentProps) {
  const [view, setView] = useState<AdminBookingView>(initialView);
  const [date, setDate] = useState(initialDate);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState<BookingPageResult | null>(null);
  const [guestAvatars, setGuestAvatars] = useState<
    Record<number, string | null>
  >({});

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

  useEffect(() => {
    const controller = new AbortController();

    async function loadPage() {
      try {
        const response = await fetch(url, {
          cache: "no-store",
          signal: controller.signal,
        });

        const body: ApiSuccess<BookingPage> | ApiError = await response.json();

        if (!body.success) throw new Error(body.error.message);

        if (!response.ok || !Array.isArray(body.data?.items)) {
          throw new Error("Không thể tải danh sách đặt phòng.");
        }

        if (!controller.signal.aborted) {
          setResult({ key: requestKey, data: body.data, error: null });
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setResult({
          key: requestKey,
          data: null,
          error:
            error instanceof Error && error.name !== "SyntaxError"
              ? error.message
              : "Không thể tải danh sách đặt phòng.",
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
    busy || optionsUnavailable || rooms.length === 0 || guests.length === 0;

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

  function changeView(nextView: AdminBookingView) {
    setView(nextView);
    setPage(1);
  }

  function changeQuery(nextQuery: string) {
    setQuery(nextQuery);
    setPage(1);
  }

  function changeDate(nextDate: string) {
    setDate(nextDate);
    setPage(1);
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
    scheduleDate: view === "schedule" ? date : undefined,
    checkInCount: data?.checkInCount ?? 0,
    checkOutCount: data?.checkOutCount ?? 0,
    addDisabled,
    editingBooking: editor?.mode === "edit" ? editor.booking : undefined,
    changeView,
    changeQuery,
    changeDate,
    changePage: setPage,
    retry: () => setReloadCount((count) => count + 1),
    openCreateEditor,
    openEditEditor,
  };
}