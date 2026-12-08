import type { Metadata } from "next";
import RegisterForm from "../components/registerForm/RegisterForm";
import AuthPageShell from "../components/shared/AuthPageShell";

export const metadata: Metadata = {
  title: "Đăng ký | Ở Đâu",
  description: "Đăng ký tài khoản Ở Đâu.",
};

export default function RegisterPage() {
  return (
    <AuthPageShell
      title="Bắt đầu hành trình."
      description="Tạo tài khoản, khám phá nơi bạn muốn đến."
    >
      <RegisterForm />
    </AuthPageShell>
  );
}
