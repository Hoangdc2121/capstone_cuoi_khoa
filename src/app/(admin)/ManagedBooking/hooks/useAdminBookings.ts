"use client";

import { useEffect, useState } from "react";

import { getAdminBookingGuestAvatars } from "../server/adminBookingActions";
import type {
  AdminBookingRow,
  AdminBookingView,
  AdminBookingsContentProps,
} from "../types/adminBooking.types";
import useAdminBookingMutations from "./useAdminBookingMutations";

const PAGE_SIZE = 12;

function normalizeSearch(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
}

export default function useAdminBookings({
  bookings,
  rooms,
  guests,
  optionsUnavailable,
  initialView,
  initialDate,
  today,
}: AdminBookingsContentProps) {
  const [view, setView] = useState<AdminBookingView>(initialView);
  const [date, setDate] = useState(initialDate);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [guestAvatars, setGuestAvatars] = useState<
    Record<number, string | null>
  >({});

  const bookingsWithAvatars = bookings.map((booking) => {
    const avatar = guestAvatars[booking.maNguoiDung];

    return !booking.guestAvatar && avatar
      ? { ...booking, guestAvatar: avatar }
      : booking;
  });

  const mutations = useAdminBookingMutations(bookingsWithAvatars);
  const { busy, editor, openEditor } = mutations;

  const addDisabled =
    busy || optionsUnavailable || rooms.length === 0 || guests.length === 0;

  const keyword = normalizeSearch(query.replace(/^\s*#\s*/, ""));
  const isBookingId = /^\d+$/.test(keyword);
  const matchingBookings = bookingsWithAvatars.filter(
    ({ id, guestName, roomName }) => {
      if (!keyword) return true;
      if (isBookingId) return String(id) === keyword;

      return (
        normalizeSearch(guestName).includes(keyword) ||
        normalizeSearch(roomName).includes(keyword)
      );
    },
  );

  let visibleBookings = matchingBookings;
  let checkInCount = 0;
  let checkOutCount = 0;

  if (view === "schedule") {
    visibleBookings = matchingBookings.filter(({ ngayDen, ngayDi }) => {
      const isCheckIn = ngayDen.slice(0, 10) === date;
      const isCheckOut = ngayDi.slice(0, 10) === date;

      if (isCheckIn) checkInCount += 1;
      if (isCheckOut) checkOutCount += 1;

      return isCheckIn || isCheckOut;
    });
  } else if (view === "upcoming") {
    visibleBookings = matchingBookings
      .filter(({ ngayDen }) => ngayDen.slice(0, 10) >= today)
      .sort((a, b) => a.ngayDen.localeCompare(b.ngayDen) || b.id - a.id);
  }

  const lastPage = Math.max(1, Math.ceil(visibleBookings.length / PAGE_SIZE));
  const currentPage = Math.min(page, lastPage);
  const pageStart = (currentPage - 1) * PAGE_SIZE;

  const missingGuestIds = [
    ...new Set(
      visibleBookings
        .slice(pageStart, pageStart + PAGE_SIZE)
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
      .catch(() => {
        // Giữ icon mặc định nếu lần tải ảnh thất bại.
      });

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
    view,
    query,
    page: currentPage,
    pageSize: PAGE_SIZE,
    visibleBookings,
    scheduleDate: view === "schedule" ? date : undefined,
    checkInCount,
    checkOutCount,
    addDisabled,
    editingBooking: editor?.mode === "edit" ? editor.booking : undefined,
    changeView,
    changeQuery,
    changeDate,
    changePage: setPage,
    openCreateEditor,
    openEditEditor,
  };
}