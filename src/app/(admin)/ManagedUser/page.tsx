import { Suspense } from "react";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import Container from "@/components/common/Container";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";

import ManagedUsersContent from "./components/ManagedUsersContent";
import ManagedUsersSkeleton from "./skeleton/ManagedUsersSkeleton";

export default async function ManagedUserPage() {
  const auth = await requireAdminSession();

  return (
    <Container>
      <section aria-label="Quản lý người dùng" className="min-w-0 py-4 sm:py-6">
        {auth.ok ? (
          <Suspense fallback={<ManagedUsersSkeleton />}>
            <ManagedUsersContent />
          </Suspense>
        ) : (
          <AdminErrorState message={auth.message} status={auth.status} />
        )}
      </section>
    </Container>
  );
}
