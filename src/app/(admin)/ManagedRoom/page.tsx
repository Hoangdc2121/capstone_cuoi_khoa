import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import Container from "@/components/common/Container";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";

import ManagedRoomsContent from "./components/ManagedRoomsContent";

export default async function AdminRoomsPage() {
  const auth = await requireAdminSession();

  return (
    <Container>
      <section aria-label="Quản lý phòng" className="min-w-0 py-4 sm:py-6">
        {auth.ok ? (
          <ManagedRoomsContent refreshVersion={crypto.randomUUID()} />
        ) : (
          <AdminErrorState message={auth.message} status={auth.status} />
        )}
      </section>
    </Container>
  );
}
