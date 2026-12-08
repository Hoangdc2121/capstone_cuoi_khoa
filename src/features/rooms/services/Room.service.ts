import "server-only";

import { API_CONFIG } from "@/config/api.config";
import { apiFetch, type ApiResponse } from "@/lib/api-fetch";

import type { RoomType } from "../types/room.types";

export type RoomWritePayload = Omit<RoomType, "id">;

type RoomPaginationParams = {
  pageIndex: number;
  pageSize: number;
  keyword?: string;
};

const endpoints = API_CONFIG.ENPOINTS.Rooms;

export const RoomService = {
  getAll() {
    return apiFetch<ApiResponse<RoomType[]>>(endpoints.GET_ALL, {
      method: "GET",
    });
  },

  getByLocation(destinationId: number) {
    return apiFetch<ApiResponse<RoomType[]>>(
      endpoints.GET_BY_LOCATION(destinationId),
      { method: "GET" },
    );
  },

  getById(roomId: number) {
    return apiFetch<ApiResponse<RoomType>>(endpoints.GET_BY_ID(roomId), {
      method: "GET",
    });
  },

  getPaginated({ pageIndex, pageSize, keyword }: RoomPaginationParams) {
    const query = new URLSearchParams({
      pageIndex: String(pageIndex),
      pageSize: String(pageSize),
    });

    const searchTerm = keyword?.trim();

    if (searchTerm) {
      query.set("keyword", searchTerm);
    }

    return apiFetch<ApiResponse<unknown>>(
      `${endpoints.GET_ALL}/phan-trang-tim-kiem?${query.toString()}`,
      { method: "GET" },
    );
  },

  create(payload: RoomWritePayload, token: string) {
    return apiFetch<ApiResponse<unknown>>(endpoints.GET_ALL, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify(payload),
    });
  },

  update(roomId: number, payload: RoomWritePayload, token: string) {
    return apiFetch<ApiResponse<unknown>>(endpoints.GET_BY_ID(roomId), {
      method: "PUT",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ ...payload, id: roomId }),
    });
  },

  delete(roomId: number, token: string) {
    return apiFetch<ApiResponse<unknown>>(endpoints.GET_BY_ID(roomId), {
      method: "DELETE",
      headers: { token },
    });
  },

  uploadImage(roomId: number, file: File, token: string) {
    const query = new URLSearchParams({ maPhong: String(roomId) });
    const formData = new FormData();

    formData.append("formFile", file);

    return apiFetch<ApiResponse<unknown>>(
      `${endpoints.GET_ALL}/upload-hinh-phong?${query.toString()}`,
      {
        method: "POST",
        headers: { token },
        body: formData,
      },
    );
  },
};