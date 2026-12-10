"use client";

import { Empty } from "antd";

import AppButton from "@/components/common/AppButton";
import Container from "@/components/common/Container";
import useRoomDetail from "@/features/rooms/hooks/useRoomDetail";

import RoomDetailBody from "./components/RoomDetailBody";
import RoomBookingCardSkeleton from "./components/booking/RoomBookingCardSkeleton";
import RoomDetailImage from "./components/images/RoomDetailImage";
import RoomDetailImageSkeleton from "./components/images/RoomDetailImageSkeleton";
import RoomOverviewSkeleton from "./components/overview/RoomOverviewSkeleton";
import RoomReviewsListSkeleton from "./components/reviews/skeletons/RoomReviewsListSkeleton";
import RoomReviewSummarySkeleton from "./components/reviews/skeletons/RoomReviewSummarySkeleton";
import RoomReviewFormSkeleton from "./components/reviews/skeletons/RoomReviewFormSkeleton";
import RoomHostCardSkeleton from "./components/host/RoomHostCardSkeleton";

type RoomDetailContentProps = {
  roomId: number;
};

export default function RoomDetailContent({ roomId }: RoomDetailContentProps) {
  const { room, loading, error, invalidRoomId, retry } = useRoomDetail(roomId);
  const heroRoom = !loading && !error ? room : null;

  return (
    <div className="w-full min-w-0 overflow-x-clip">
      {loading ? (
        <div className="relative isolate h-105 w-full overflow-hidden rounded-b-2xl bg-background sm:h-115 lg:h-72 lg:rounded-none">
          <RoomDetailImageSkeleton />
        </div>
      ) : heroRoom ? (
        <div className="relative">
          <RoomDetailImage image={heroRoom.hinhAnh} name={heroRoom.tenPhong} />
        </div>
      ) : null}

      <Container>
        <div
          className={
            heroRoom || loading
              ? "pb-12 sm:pb-16"
              : "pb-12 pt-28 sm:pb-16 sm:pt-32"
          }
        >
          {loading ? (
            <div className="pt-6">
              <div className="grid min-w-0 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] xl:items-start xl:gap-10">
                <RoomOverviewSkeleton />
                <RoomBookingCardSkeleton />
              </div>

              <div className="mx-auto w-full max-w-6xl">
                <RoomReviewSummarySkeleton />
                <RoomReviewsListSkeleton />
                <RoomReviewFormSkeleton />
                <RoomHostCardSkeleton />
              </div>
            </div>
          ) : error ? (
            <div className="mt-6 rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h1 className="m-0! font-heading text-xl! font-semibold! text-foreground!">
                Không thể hiển thị chỗ ở
              </h1>

              <p
                role="alert"
                className="mb-0! mt-3! text-sm! leading-6! text-destructive!"
              >
                {error}
              </p>

              {!invalidRoomId && (
                <AppButton htmlType="button" onClick={retry} className="mt-5">
                  Thử lại
                </AppButton>
              )}
            </div>
          ) : heroRoom ? (
            <RoomDetailBody room={heroRoom} />
          ) : (
            <div role="status">
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <span className="text-sm text-muted-foreground">
                    Không có dữ liệu phòng.
                  </span>
                }
                styles={{ image: { height: 40, marginBlockEnd: 8 } }}
                className="mx-0! mt-6! mb-0! rounded-2xl border border-border bg-card px-4 py-8"
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
