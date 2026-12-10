import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { UserRole } from "@/features/users/types/user.types";

type AuthUser = {
  email: string;
  name?: string;
  avatar?: string | null;
  role?: UserRole | null;
};

type AuthState = {
  user: AuthUser | null;
  status: "checking" | "authenticated" | "unauthenticated" | "error";
};

const initialState: AuthState = {
  user: null,
  status: "checking",
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Lưu thông tin người dùng khi đăng nhập hoặc khôi phục phiên.
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.status = "authenticated";
    },

    // Xóa thông tin người dùng trong Redux.
    clearUser(state) {
      state.user = null;
      state.status = "unauthenticated";
    },

    // Không kiểm tra được phiên do lỗi kết nối hoặc server.
    sessionCheckFailed(state) {
      state.status = "error";
    },
  },
});

export const { setUser, clearUser, sessionCheckFailed } = authSlice.actions;

export default authSlice.reducer;