import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { clearUser } from "@/app/(auth)/store/slices/authSlice";
import type { ApiError, ApiSuccess } from "@/lib/api-response";

import type { UserProfileType, UserRole } from "../../../../features/users/types/user.types";

const LOAD_ERROR = "Không thể tải danh sách người dùng. Vui lòng thử lại.";

type FetchManagedUsersParams = {
  pageIndex: number;
  pageSize: number;
  keyword?: string;
  role?: UserRole;
};

export type ManagedUsersPage = {
  items: UserProfileType[];
  total: number;
};

type ManagedUsersError = {
  message: string;
  status: number | null;
};

type ManagedUsersState = ManagedUsersPage & {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  errorStatus: number | null;
  requestId: string | null;
};

const initialState: ManagedUsersState = {
  items: [],
  total: 0,
  status: "idle",
  error: null,
  errorStatus: null,
  requestId: null,
};

export const fetchManagedUsers = createAsyncThunk<
  ManagedUsersPage,
  FetchManagedUsersParams,
  { rejectValue: ManagedUsersError }
>(
  "managedUsers/fetchPage",
  async ({ pageIndex, pageSize, keyword, role }, { signal, rejectWithValue }) => {
    const params = new URLSearchParams({
      pageIndex: String(pageIndex),
      pageSize: String(pageSize),
    });

    const searchTerm = keyword?.trim();

    if (searchTerm) {
      params.set("keyword", searchTerm);
    }

    if (role) {
      params.set("role", role);
    }

    try {
      const response = await fetch(`/api/users?${params.toString()}`, {
        cache: "no-store",
        signal,
      });

      const body: ApiSuccess<ManagedUsersPage> | ApiError | null =
        await response.json().catch(() => null);

      if (!response.ok || body?.success !== true) {
        const message =
          body?.success === false ? body.error.message : undefined;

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
        !Number.isSafeInteger(data.total) ||
        data.total < 0
      ) {
        return rejectWithValue({
          message: "Dữ liệu danh sách người dùng không hợp lệ.",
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

const managedUsersSlice = createSlice({
  name: "managedUsers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(clearUser, () => initialState)
      .addCase(fetchManagedUsers.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        state.requestId = action.meta.requestId;
      })
      .addCase(fetchManagedUsers.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.items = action.payload.items;
        state.total = action.payload.total;
        state.status = "succeeded";
        state.errorStatus = null;
        state.requestId = null;
      })
      .addCase(fetchManagedUsers.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.requestId = null;

        if (action.meta.aborted) {
          state.status = "idle";
          return;
        }

        state.status = "failed";
        state.error = action.payload?.message ?? LOAD_ERROR;
        state.errorStatus = action.payload?.status ?? null;
      });
  },
});

export default managedUsersSlice.reducer;