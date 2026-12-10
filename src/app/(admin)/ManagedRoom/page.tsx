import Container from "@/components/common/Container";

import ManagedRoomsContent from "./components/ManagedRoomsContent";
import type { ManagedRoomsSearchParams } from "./server/loadManagedRoomsPage";

type AdminRoomsPageProps = {
  searchParams: Promise<ManagedRoomsSearchParams>;
};

export default async function AdminRoomsPage({
  searchParams,
}: AdminRoomsPageProps) {
  const { page: rawPage, q: rawKeyword } = await searchParams;

  const page = typeof rawPage === "string" ? rawPage : "";
  const q = typeof rawKeyword === "string" ? rawKeyword : "";

  return (
    <Container>
      <section aria-label="Quản lý phòng" className="min-w-0 py-4 sm:py-6">
        <ManagedRoomsContent
          params={{ page, q }}
          refreshVersion={crypto.randomUUID()}
        />
      </section>
    </Container>
  );
}
