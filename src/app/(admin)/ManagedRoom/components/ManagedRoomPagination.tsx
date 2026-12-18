"use client";

import { Pagination } from "antd";
import { usePathname, useRouter } from "next/navigation";

type ManagedRoomPaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  keyword?: string;
};

export default function ManagedRoomPagination({
  page,
  pageSize,
  total,
  keyword = "",
}: ManagedRoomPaginationProps) {
  const pathname = usePathname();
  const router = useRouter();

  function changePage(nextPage: number) {
    const params = new URLSearchParams({
      pageIndex: String(nextPage),
    });

    if (keyword) {
      params.set("keyword", keyword);
    }

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <nav
      aria-label="Phân trang danh sách phòng"
      className="mt-6 flex justify-center sm:justify-end"
    >
      <Pagination
        current={page}
        pageSize={pageSize}
        total={total}
        showSizeChanger={false}
        hideOnSinglePage
        responsive
        onChange={changePage}
      />
    </nav>
  );
}
