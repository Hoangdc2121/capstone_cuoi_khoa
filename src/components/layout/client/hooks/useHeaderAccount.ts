import { useAppSelector } from "@/redux/hooks";

export default function useHeaderAccount() {
  const { user, status } = useAppSelector((state) => state.auth);
  const authenticated = status === "authenticated" && user !== null;

  return {
    authenticated,
    checking: status === "checking",
    accountHref: authenticated ? "/profile" : "/login",
    accountLabel: authenticated
      ? user?.name?.trim() || "Tài khoản"
      : "Đăng nhập",
    accountEmail: authenticated ? user?.email : undefined,
    accountAvatar: authenticated ? user?.avatar?.trim() || undefined : undefined,
  };
}