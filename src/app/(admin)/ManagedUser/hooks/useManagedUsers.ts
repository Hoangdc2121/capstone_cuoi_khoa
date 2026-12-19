"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { fetchManagedUsers } from "@/app/(admin)/ManagedUser/store/managedUsersSlice";
import type { UserRole } from "@/features/users/types/user.types";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

const DEFAULT_PAGE_SIZE = 10;
const SEARCH_DELAY_MS = 350;

function readPositiveInteger(value: string | null, fallback: number) {
  if (value === null || !/^[1-9]\d*$/.test(value)) return fallback;

  const number = Number(value);

  return Number.isSafeInteger(number) ? number : fallback;
}

export default function useManagedUsers() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { items, total, status, error, errorStatus } = useAppSelector(
    (state) => state.managedUsers,
  );

  const [reloadCount, setReloadCount] = useState(0);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  const pageIndex = readPositiveInteger(searchParams.get("pageIndex"), 1);
  const pageSize = readPositiveInteger(
    searchParams.get("pageSize"),
    DEFAULT_PAGE_SIZE,
  );
  const keyword = searchParams.get("keyword")?.trim() ?? "";
  const rawRole = searchParams.get("role");
  const role: UserRole | null =
    rawRole === "ADMIN" || rawRole === "USER" ? rawRole : null;

  useEffect(() => {
    let active = true;

    const request = dispatch(
      fetchManagedUsers({
        pageIndex,
        pageSize,
        keyword,
        ...(role ? { role } : {}),
      }),
    );

    void request.then(() => {
      if (active) setHasLoadedOnce(true);
    });

    return () => {
      active = false;
      request.abort();
    };
  }, [dispatch, pageIndex, pageSize, keyword, role, reloadCount]);

  useEffect(() => {
    return () => {
      if (searchTimer.current !== null) {
        clearTimeout(searchTimer.current);
      }
    };
  }, []);

  function changeQuery(update: (params: URLSearchParams) => void) {
    const params = new URLSearchParams(window.location.search);
    const currentQuery = params.toString();

    update(params);

    const query = params.toString();

    if (query !== currentQuery) {
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    }
  }

  function changePage(page: number) {
    changeQuery((params) => {
      if (page === 1) {
        params.delete("pageIndex");
      } else {
        params.set("pageIndex", String(page));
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
      changeQuery((params) => {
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

  function changeRole(nextRole: UserRole | null) {
    changeQuery((params) => {
      params.delete("pageIndex");

      if (nextRole) {
        params.set("role", nextRole);
      } else {
        params.delete("role");
      }
    });
  }

  return {
    items,
    total,
    error,
    errorStatus,
    accessDenied: errorStatus === 401 || errorStatus === 403,
    loading: status === "idle" || status === "loading",
    hasLoadedOnce,
    pageIndex,
    pageSize,
    keyword,
    role,
    changePage,
    search,
    changeRole,
    retry: () => setReloadCount((count) => count + 1),
  };
}