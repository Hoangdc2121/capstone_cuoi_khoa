"use client";

import { useEffect, useRef, useState } from "react";
import type { RoomDetailTab } from "../../RoomDetailTabs";



export default function useRoomBookingBar(
  roomId: number,
  activeTab: RoomDetailTab,
) {
  const bookingTargetRef = useRef<HTMLDivElement>(null);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const [showBookingBar, setShowBookingBar] = useState(false);

  useEffect(() => {
  const target = bookingTargetRef.current;
  if (!target) return;

  const updateBookingBar = () => {
    setShowBookingBar(target.getBoundingClientRect().bottom <= 0);
  };

  updateBookingBar();

  window.addEventListener("scroll", updateBookingBar, { passive: true });
  window.addEventListener("resize", updateBookingBar);

  return () => {
    window.removeEventListener("scroll", updateBookingBar);
    window.removeEventListener("resize", updateBookingBar);
  };
}, [activeTab, roomId]);

  function handleChooseDates() {
    const target = datePickerRef.current;
    if (!target) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    target.focus({ preventScroll: true });
    target.scrollIntoView({
      block: "start",
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return {
    bookingTargetRef,
    datePickerRef,
    showBookingBar,
    handleChooseDates,
  };
}