import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { RoomType } from "../types/room.types";

type RoomListState = {
  items: RoomType[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

type RoomDetailState = {
  room: RoomType | null;
  status: RoomListState["status"];
  error: string | null;
};

type FetchRoomsPageParams = {
  pageIndex: number;
  pageSize: number;
  keyword?: string;
};

type RoomPageState = {
  data: unknown;
  status: RoomListState["status"];
  error: string | null;
  requestId: string | null;
};

type RoomState = RoomListState & {
  byLocation: Record<number, RoomListState>;
  byId: Partial<Record<number, RoomDetailState>>;
  paginated: RoomPageState;
};

const initialState: RoomState = {
  items: [],
  status: "idle",
  error: null,
  byLocation: {},
  byId: {},
  paginated: {
    data: null,
    status: "idle",
    error: null,
    requestId: null,
  },
};

type ThunkConfig = {
  state: { rooms: RoomState };
  rejectValue: string;
};

// Danh sách phòng dùng cho Home và bộ lọc “Tất cả”.
export const fetchRooms = createAsyncThunk<RoomType[], void, ThunkConfig>(
  "rooms/fetchAll",
  async (_, { rejectWithValue, signal }) => {
    try {
      const res = await fetch("/api/rooms", {
        method: "GET",
        signal,
      });
      const result = await res.json();

      if (!res.ok || result?.success !== true) {
        return rejectWithValue("Không thể tải danh sách phòng.");
      }

      if (!Array.isArray(result.data)) {
        return rejectWithValue("Dữ liệu danh sách phòng không hợp lệ.");
      }

      return result.data as RoomType[];
    } catch {
      return rejectWithValue("Không thể tải phòng. Vui lòng thử lại.");
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().rooms;
      return status === "idle" || status === "failed";
    },
  },
);

export const fetchRoomsByLocation = createAsyncThunk<
  RoomType[],
  number,
  ThunkConfig
>(
  "rooms/fetchByLocation",
  async (destinationId, { rejectWithValue, signal }) => {
    if (!Number.isSafeInteger(destinationId) || destinationId <= 0) {
      return rejectWithValue("Mã khu vực không hợp lệ.");
    }

    try {
      const query = new URLSearchParams({
        destinationId: String(destinationId),
      });

      const res = await fetch(`/api/rooms?${query.toString()}`, {
        method: "GET",
        signal,
      });
      const result = await res.json();

      if (!res.ok || result?.success !== true) {
        return rejectWithValue("Không thể tải phòng tại khu vực này.");
      }

      if (!Array.isArray(result.data)) {
        return rejectWithValue("Dữ liệu danh sách phòng không hợp lệ.");
      }

      return result.data as RoomType[];
    } catch {
      return rejectWithValue("Không thể tải phòng. Vui lòng thử lại.");
    }
  },
  {
    condition: (destinationId, { getState }) => {
      const cached = getState().rooms.byLocation[destinationId];

      return !cached || cached.status === "idle" || cached.status === "failed";
    },
  },
);

// Chi tiết phòng được lưu theo mã phòng.
export const fetchRoomById = createAsyncThunk<RoomType, number, ThunkConfig>(
  "rooms/fetchById",
  async (roomId, { rejectWithValue, signal }) => {
    if (!Number.isSafeInteger(roomId) || roomId <= 0) {
      return rejectWithValue("Mã phòng không hợp lệ.");
    }

    try {
      const res = await fetch(`/api/rooms/${roomId}`, {
        method: "GET",
        signal,
      });
      const result = await res.json();

      if (!res.ok || result?.success !== true) {
        return rejectWithValue(
          res.status === 404
            ? "Phòng không tồn tại hoặc đã bị xóa."
            : "Không thể tải chi tiết phòng.",
        );
      }

      const room = result.data;

      if (
        typeof room !== "object" ||
        room === null ||
        Array.isArray(room) ||
        room.id !== roomId ||
        typeof room.tenPhong !== "string"
      ) {
        return rejectWithValue("Dữ liệu chi tiết phòng không hợp lệ.");
      }

      return room as RoomType;
    } catch {
      return rejectWithValue("Không thể tải chi tiết phòng. Vui lòng thử lại.");
    }
  },
  {
    condition: (roomId, { getState }) => {
      const cached = getState().rooms.byId[roomId];

      return !cached || cached.status === "idle" || cached.status === "failed";
    },
  },
);

// Tìm kiếm và phân trang cho trang quản lý phòng.
export const fetchRoomsPage = createAsyncThunk<
  unknown,
  FetchRoomsPageParams,
  ThunkConfig
>(
  "rooms/fetchPage",
  async ({ pageIndex, pageSize, keyword }, { rejectWithValue, signal }) => {
    if (
      !Number.isSafeInteger(pageIndex) ||
      pageIndex < 0 ||
      !Number.isSafeInteger(pageSize) ||
      pageSize < 1
    ) {
      return rejectWithValue("Thông tin phân trang không hợp lệ.");
    }

    const query = new URLSearchParams({
      pageIndex: String(pageIndex),
      pageSize: String(pageSize),
    });

    const searchTerm = keyword?.trim();
    if (searchTerm) {
      query.set("keyword", searchTerm);
    }

    try {
      const res = await fetch(`/api/rooms?${query.toString()}`, {
        method: "GET",
        signal,
      });
      const result = await res.json();

      if (!res.ok || result?.success !== true) {
        return rejectWithValue(
          typeof result?.error?.message === "string"
            ? result.error.message
            : "Không thể tải danh sách phòng.",
        );
      }

      if (result.data == null) {
        return rejectWithValue("Dữ liệu phân trang phòng không hợp lệ.");
      }

      return result.data;
    } catch {
      return rejectWithValue("Không thể tải danh sách phòng. Vui lòng thử lại.");
    }
  },
);

const roomSlice = createSlice({
  name: "rooms",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.status = action.meta.aborted ? "idle" : "failed";
        state.error = action.meta.aborted
          ? null
          : (action.payload ?? "Không thể tải danh sách phòng.");
      })

      .addCase(fetchRoomsByLocation.pending, (state, action) => {
        const destinationId = action.meta.arg;

        state.byLocation[destinationId] = {
          items: state.byLocation[destinationId]?.items ?? [],
          status: "loading",
          error: null,
        };
      })
      .addCase(fetchRoomsByLocation.fulfilled, (state, action) => {
        state.byLocation[action.meta.arg] = {
          items: action.payload,
          status: "succeeded",
          error: null,
        };
      })
      .addCase(fetchRoomsByLocation.rejected, (state, action) => {
        const destinationId = action.meta.arg;

        state.byLocation[destinationId] = {
          items: state.byLocation[destinationId]?.items ?? [],
          status: action.meta.aborted ? "idle" : "failed",
          error: action.meta.aborted
            ? null
            : (action.payload ?? "Không thể tải phòng tại khu vực này."),
        };
      })

      .addCase(fetchRoomById.pending, (state, action) => {
        const roomId = action.meta.arg;

        state.byId[roomId] = {
          room: state.byId[roomId]?.room ?? null,
          status: "loading",
          error: null,
        };
      })
      .addCase(fetchRoomById.fulfilled, (state, action) => {
        state.byId[action.meta.arg] = {
          room: action.payload,
          status: "succeeded",
          error: null,
        };
      })
      .addCase(fetchRoomById.rejected, (state, action) => {
        const roomId = action.meta.arg;

        state.byId[roomId] = {
          room: state.byId[roomId]?.room ?? null,
          status: action.meta.aborted ? "idle" : "failed",
          error: action.meta.aborted
            ? null
            : (action.payload ?? "Không thể tải chi tiết phòng."),
        };
      })

      .addCase(fetchRoomsPage.pending, (state, action) => {
        state.paginated.status = "loading";
        state.paginated.error = null;
        state.paginated.requestId = action.meta.requestId;
      })
      .addCase(fetchRoomsPage.fulfilled, (state, action) => {
        if (state.paginated.requestId !== action.meta.requestId) return;

        state.paginated.data = action.payload;
        state.paginated.status = "succeeded";
        state.paginated.error = null;
        state.paginated.requestId = null;
      })
      .addCase(fetchRoomsPage.rejected, (state, action) => {
        if (state.paginated.requestId !== action.meta.requestId) return;

        state.paginated.status = action.meta.aborted ? "idle" : "failed";
        state.paginated.error = action.meta.aborted
          ? null
          : (action.payload ?? "Không thể tải danh sách phòng.");
        state.paginated.requestId = null;
      });
  },
});

export default roomSlice.reducer;