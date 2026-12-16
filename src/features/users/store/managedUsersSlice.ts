import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { clearUser } from "@/app/(auth)/store/slices/authSlice";
import type { ApiError, ApiSuccess } from "@/lib/api-response";

import type { UserProfileType, UserRole } from "../types/user.types";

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

type ManagedUsersState = ManagedUsersPage & {
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  requestId: string | null;
};

const initialState: ManagedUsersState = {
  items: [],
  total: 0,
  status: "idle",
  error: null,
  requestId: null,
};

export const fetchManagedUsers = createAsyncThunk<
  ManagedUsersPage,
  FetchManagedUsersParams,
  { rejectValue: string }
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

      const body: ApiSuccess<ManagedUsersPage> | ApiError =
        await response.json();

      if (!body.success) {
        return rejectWithValue(body.error.message);
      }

      if (!response.ok) {
        return rejectWithValue("Không thể tải danh sách người dùng.");
      }

      const data = body.data;

      if (
        !data ||
        !Array.isArray(data.items) ||
        !Number.isSafeInteger(data.total) ||
        data.total < 0
      ) {
        return rejectWithValue("Dữ liệu danh sách người dùng không hợp lệ.");
      }

      return data;
    } catch {
      return rejectWithValue("Không thể tải người dùng. Vui lòng thử lại.");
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
        state.requestId = null;
      })
      .addCase(fetchManagedUsers.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return;

        state.status = action.meta.aborted ? "idle" : "failed";
        state.error = action.meta.aborted
          ? null
          : (action.payload ?? "Không thể tải danh sách người dùng.");
        state.requestId = null;
      });
  },
});

export default managedUsersSlice.reducer;