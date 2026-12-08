import Container from "@/components/common/Container";

import ManagedRoomGrid from "./components/ManagedRoomGrid";
import ManagedRoomPagination from "./components/ManagedRoomPagination";
import {
  loadManagedRoomsPage,
  type ManagedRoomsSearchParams,
} from "./server/loadManagedRoomsPage";

type AdminRoomsPageProps = {
  searchParams: Promise<ManagedRoomsSearchParams>;
};

export default async function AdminRoomsPage({
  searchParams,
}: AdminRoomsPageProps) {
  const { page, pageSize, keyword, result, destinations, totalPages } =
    await loadManagedRoomsPage(await searchParams);

  return (
    <Container>
      <section aria-label="Quản lý phòng" className="min-w-0 py-4 sm:py-6">
        {result ? (
          <>
            {destinations === null && (
              <p
                role="alert"
                className="m-0! mb-4! rounded-xl border border-border bg-card px-4 py-3 text-sm text-destructive"
              >
                Chưa tải được danh sách khu vực. Vui lòng tải lại trang để chọn
                khu vực cho phòng.
              </p>
            )}

            <ManagedRoomGrid
              rooms={result.rooms}
              total={result.total}
              keyword={keyword}
              destinations={destinations ?? []}
            />

            {totalPages > 1 && (
              <ManagedRoomPagination
                page={page}
                pageSize={pageSize}
                total={result.total}
                keyword={keyword}
              />
            )}
          </>
        ) : (
          <p
            role="alert"
            className="m-0 mt-5 rounded-2xl border border-border bg-card p-5 text-sm text-destructive"
          >
            Chưa tải được danh sách phòng. Vui lòng tải lại trang.
          </p>
        )}
      </section>
    </Container>
  );
}
