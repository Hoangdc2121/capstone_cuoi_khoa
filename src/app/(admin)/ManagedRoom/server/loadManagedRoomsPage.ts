import "server-only";

import { redirect } from "next/navigation";

import { DestinationService } from "@/features/destinations/service/destination.service";
import { RoomService } from "@/features/rooms/services/Room.service";

export type ManagedRoomsSearchParams = {
  page?: string | string[];
  q?: string | string[];
};

const PAGE_SIZE = 12;
const MANAGED_ROOMS_PATH = "/admin/ManagedRoom";

function parsePage(value: ManagedRoomsSearchParams["page"]) {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
    return 1;
  }

  const page = Number(value);
  return Number.isSafeInteger(page) && page <= 2_147_483_647 ? page : 1;
}

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
}

async function loadRoomsPage(page: number, keyword: string) {
  try {
    
    const response = await RoomService.getAll();
    const rooms = response?.content;

    if (!Array.isArray(rooms)) {
      console.error("[admin/ManagedRoom] Invalid room list response", {
        statusCode: response?.statusCode,
      });
      return null;
    }

    const search = normalizeSearch(keyword);
    const roomCode = search.replace(/^#\s*/, "");
    const isRoomCode = /^\d+$/.test(roomCode);

    const matchedRooms = search
      ? rooms.filter((room) =>
          isRoomCode
            ? String(room.id) === roomCode
            : normalizeSearch(room.tenPhong ?? "").includes(search),
        )
      : rooms;

    const sortedRooms = [...matchedRooms].sort((a, b) => b.id - a.id);
    const start = (page - 1) * PAGE_SIZE;

    return {
      rooms: sortedRooms.slice(start, start + PAGE_SIZE),
      total: sortedRooms.length,
    };
  } catch (error) {
    console.error("[admin/ManagedRoom] Room list request failed", {
      message: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

async function loadDestinations() {
  try {
    const response = await DestinationService.getAll();

    if (!Array.isArray(response?.content)) {
      console.error("[admin/ManagedRoom] Invalid destination list response");
      return null;
    }

    return response.content;
  } catch (error) {
    console.error("[admin/ManagedRoom] Destination list request failed", {
      message: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

export async function loadManagedRoomsPage({
  page: rawPage,
  q: rawKeyword,
}: ManagedRoomsSearchParams) {
  const page = parsePage(rawPage);
  const keyword = typeof rawKeyword === "string" ? rawKeyword.trim() : "";

  const [result, destinations] = await Promise.all([
    loadRoomsPage(page, keyword),
    loadDestinations(),
  ]);

  const totalPages = result ? Math.ceil(result.total / PAGE_SIZE) : 0;
  const lastPage = Math.max(1, totalPages);

  if (result && page > lastPage) {
    const params = new URLSearchParams({ page: String(lastPage) });

    if (keyword) {
      params.set("q", keyword);
    }

    redirect(`${MANAGED_ROOMS_PATH}?${params.toString()}`);
  }

  return {
    page,
    pageSize: PAGE_SIZE,
    keyword,
    result,
    destinations,
    totalPages,
  };
}