import { Suspense } from "react";

import Container from "@/components/common/Container";

import ManagedUsersContent from "./components/ManagedUsersContent";
import ManagedUsersSkeleton from "./skeleton/ManagedUsersSkeleton";

export default function ManagedUserPage() {
  return (
    <Container>
      <section aria-label="Quản lý người dùng" className="min-w-0 py-4 sm:py-6">
        <Suspense fallback={<ManagedUsersSkeleton />}>
          <ManagedUsersContent />
        </Suspense>
      </section>
    </Container>
  );
}
