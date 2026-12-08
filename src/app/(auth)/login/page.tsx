import type { Metadata } from "next";
import LoginForm from "../components/loginForm/LoginForm";
import AuthPageShell from "../components/shared/AuthPageShell";

export const metadata: Metadata = {
  title: "Đăng nhập | Ở Đâu",
  description: "Đăng nhập tài khoản Ở Đâu.",
};

export default function LoginPage() {
  return (
    <AuthPageShell
      title="Đi đâu tiếp?"
      description="Đăng nhập để tiếp tục hành trình của bạn."
    >
      <LoginForm />
    </AuthPageShell>
  );
}
