"use client";

import AppButton from "@/components/common/AppButton";
import FloatingInput from "@/components/common/FloatingInput";

import { useLoginForm } from "../../hooks/useLoginForm";
import {
  AppNavigationLink,
  AppNavigationOverlay,
} from "@/components/common/AppNavigation";
import { createPortal } from "react-dom";

export default function LoginForm() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    errors,
    setErrors,
    pending,
    handleSubmit,
    validateField,
  } = useLoginForm();

  return (
    <div>
      <form
        className="space-y-4 sm:space-y-5"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={pending}
        aria-label="Đăng nhập"
      >
        <FloatingInput
          id="login-email"
          name="email"
          label="Địa chỉ email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
          disabled={pending}
          error={errors.email}
          onBlur={(event) => validateField("email", event.target.value)}
        />

        <FloatingInput
          id="login-password"
          name="password"
          label="Mật khẩu"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
          disabled={pending}
          error={errors.password}
          onBlur={(event) => validateField("password", event.target.value)}
        />

        <AppButton
          htmlType="submit"
          loading={pending}
          block
          style={{ height: 48, borderRadius: 999 }}
        >
          Đăng nhập
        </AppButton>

        {pending &&
          typeof document !== "undefined" &&
          createPortal(
            <AppNavigationOverlay message="Đang đăng nhập…" />,
            document.body,
          )}
      </form>

      <p className="mb-0 mt-4 text-center text-sm leading-6 text-muted-foreground">
        Chưa có tài khoản?{" "}
        <AppNavigationLink
          href="/register"
          className="animated-underline font-semibold text-secondary! transition-colors duration-200 hover:text-primary!"
        >
          Đăng ký ngay
        </AppNavigationLink>
      </p>
    </div>
  );
}
