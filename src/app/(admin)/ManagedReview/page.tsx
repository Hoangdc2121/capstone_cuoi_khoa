import { Suspense } from "react";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import Container from "@/components/common/Container";
import AdminErrorState from "@/components/layout/admin/AdminErrorState";

import ManagedReviewsContent from "./components/ManagedReviewsContent";
import ManagedReviewsSkeleton from "./skeleton/ManagedReviewsSkeleton";

export default async function ManagedReviewPage() {
  const auth = await requireAdminSession();

  return (
    <Container>
      <section aria-label="Quản lý đánh giá" className="min-w-0 py-4 sm:py-6">
        {auth.ok ? (
          <Suspense fallback={<ManagedReviewsSkeleton />}>
            <ManagedReviewsContent />
          </Suspense>
        ) : (
          <AdminErrorState message={auth.message} status={auth.status} />
        )}
      </section>
    </Container>
  );
}
