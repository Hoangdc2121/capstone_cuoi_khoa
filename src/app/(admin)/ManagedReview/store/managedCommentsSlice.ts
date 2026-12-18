import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { ManagedCommentsPage } from "../type/managed-comment.types";

const LOAD_ERROR = "Không thể tải danh sách đánh giá.";

type FetchManagedCommentsParams = {
  pageIndex: number;
  keyword?: string;
  roomId?: number;
};

type ManagedCommentsResponse =
  | { success: true; data: ManagedCommentsPage }
  | { success: false; error?: { message?: string } };

type ManagedCommentsError = {
  message: string;
  status: number | null;
};

type ManagedCommentsState = ManagedCommentsPage & {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  errorStatus: number | null;
  requestId: string | null;
  hasFinishedFirstLoad: boolean;
};

const initialState: ManagedCommentsState = {
  items: [],
  total: 0,
  page: 1,
  pageSize: 10,
  roomOptions: [],
  status: "idle",
  error: null,
  errorStatus: null,
  requestId: null,
  hasFinishedFirstLoad: false,
};

export const fetchManagedComments = createAsyncThunk<
  ManagedCommentsPage,
  FetchManagedCommentsParams,
  { rejectValue: ManagedCommentsError }
>(
  "managedComments/fetchPage",
  async ({ pageIndex, keyword, roomId }, { signal, rejectWithValue }) => {
    const params = new URLSearchParams({
      pageIndex: String(pageIndex),
    });
    const searchTerm = keyword?.trim();

    if (searchTerm) {
      params.set("keyword", searchTerm);
    }

    if (roomId !== undefined) {
      params.set("roomId", String(roomId));
    }

    try {
      const response = await fetch(`/api/reviews?${params.toString()}`, {
        cache: "no-store",
        signal,
      });

      const body: ManagedCommentsResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || body?.success !== true) {
        const message =
          body?.success === false ? body.error?.message : undefined;

        return rejectWithValue({
          message:
            message ??
            (response.status === 401
              ? "Vui lòng đăng nhập để tiếp tục."
              : LOAD_ERROR),
          status: response.ok ? null : response.status,
        });
      }

      const data = body.data;

      if (
        !data ||
        !Array.isArray(data.items) ||
        !Array.isArray(data.roomOptions) ||
        !Number.isSafeInteger(data.total) ||
        data.total < 0 ||
        !Number.isSafeInteger(data.page) ||
        data.page < 1 ||
        !Number.isSafeInteger(data.pageSize) ||
        data.pageSize < 1
      ) {
        return rejectWithValue({
          message: "Dữ liệu danh sách đánh giá không hợp lệ.",
          status: null,
        });
      }

      return data;
    } catch {
      return rejectWithValue({
        message: LOAD_ERROR,
        status: null,
      });
    }
  },
);

const managedCommentsSlice = createSlice({
  name: "managedComments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchManagedComments.pending, (state, { meta }) => {
        state.status = "loading";
        state.error = null;
        state.requestId = meta.requestId;
      })
      .addCase(fetchManagedComments.fulfilled, (state, { meta, payload }) => {
        if (state.requestId !== meta.requestId) return;

        state.items = payload.items;
        state.total = payload.total;
        state.page = payload.page;
        state.pageSize = payload.pageSize;
        state.roomOptions = payload.roomOptions;
        state.status = "succeeded";
        state.errorStatus = null;
        state.requestId = null;
        state.hasFinishedFirstLoad = true;
      })
      .addCase(fetchManagedComments.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.requestId = null;

        if (action.meta.aborted) {
          state.status = "idle";
          return;
        }

        state.status = "failed";
        state.error = action.payload?.message ?? LOAD_ERROR;
        state.errorStatus = action.payload?.status ?? null;
        state.hasFinishedFirstLoad = true;
      });
  },
});

export default managedCommentsSlice.reducer;