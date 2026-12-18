"use client";

import { Alert } from "antd";
import { useRouter } from "next/navigation";

import AppButton from "@/components/common/AppButton";

type AdminErrorStateProps = {
  message: string;
  status?: number | null;
  onRetry?: () => void;
  loginHref?: string;
};

export default function AdminErrorState({
  message,
  status,
  onRetry,
  loginHref = "/login",
}: AdminErrorStateProps) {
  const router = useRouter();

  return (
    <div className="grid min-w-0 justify-items-start gap-3">
      <Alert type="error" showIcon title={message} className="w-full" />

      {status === 401 ? (
        <AppButton
          type="primary"
          htmlType="button"
          onClick={() => router.push(loginHref)}
        >
          Đăng nhập
        </AppButton>
      ) : status !== 403 ? (
        <AppButton
          type="default"
          htmlType="button"
          onClick={onRetry ?? (() => router.refresh())}
        >
          Thử lại
        </AppButton>
      ) : null}
    </div>
  );
}
