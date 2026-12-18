"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { fetchManagedComments } from "../store/managedCommentsSlice";

const SEARCH_DELAY_MS = 350;

function readPositiveInteger(value: string | null): number | null {
  if (value === null || !/^[1-9]\d*$/.test(value)) return null;

  const number = Number(value);

  return Number.isSafeInteger(number) ? number : null;
}

export default function useManagedReviews() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  const {
    items,
    total,
    page,
    pageSize,
    roomOptions,
    status,
    error,
    errorStatus,
    hasFinishedFirstLoad,
  } = useAppSelector((state) => state.managedComments);

  const requestedPage = readPositiveInteger(searchParams.get("pageIndex")) ?? 1;
  const keyword = searchParams.get("keyword")?.trim() ?? "";
  const roomId = readPositiveInteger(searchParams.get("roomId"));
  const loading = status === "idle" || status === "loading";

  useEffect(() => {
    const request = dispatch(
      fetchManagedComments({
        pageIndex: requestedPage,
        keyword,
        ...(roomId !== null ? { roomId } : {}),
      }),
    );

    return () => request.abort();
  }, [dispatch, requestedPage, keyword, roomId, reloadCount]);

  useEffect(() => {
    return () => {
      if (searchTimer.current !== null) {
        clearTimeout(searchTimer.current);
      }
    };
  }, []);

  function updateQuery(update: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(window.location.search);
    const currentQuery = params.toString();

    update(params);

    const nextQuery = params.toString();

    if (nextQuery !== currentQuery) {
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      });
    }
  }

  function changePage(nextPage: number) {
    updateQuery((params) => {
      if (nextPage === 1) {
        params.delete("pageIndex");
      } else {
        params.set("pageIndex", String(nextPage));
      }
    });
  }

  function search(value: string) {
    if (searchTimer.current !== null) {
      clearTimeout(searchTimer.current);
      searchTimer.current = null;
    }

    const nextKeyword = value.trim();

    function applySearch() {
      updateQuery((params) => {
        if ((params.get("keyword")?.trim() ?? "") === nextKeyword) return;

        params.delete("pageIndex");

        if (nextKeyword) {
          params.set("keyword", nextKeyword);
        } else {
          params.delete("keyword");
        }
      });
    }

    if (!nextKeyword) {
      applySearch();
      return;
    }

    searchTimer.current = setTimeout(() => {
      searchTimer.current = null;
      applySearch();
    }, SEARCH_DELAY_MS);
  }

  function changeRoom(nextRoomId: number | null) {
    updateQuery((params) => {
      params.delete("pageIndex");

      if (nextRoomId === null) {
        params.delete("roomId");
      } else {
        params.set("roomId", String(nextRoomId));
      }
    });
  }

  function retry() {
    setReloadCount((count) => count + 1);
  }

  return {
    items,
    total,
    pageIndex: page,
    pageSize,
    roomOptions,
    keyword,
    roomId,
    loading,
    initialLoading: loading && !hasFinishedFirstLoad,
    error,
    errorStatus,
    accessDenied: errorStatus === 401 || errorStatus === 403,
    changePage,
    search,
    changeRoom,
    retry,
  };
}