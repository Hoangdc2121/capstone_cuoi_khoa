"use client";

import { Map } from "lucide-react";
import type { Ref } from "react";

import AppButton from "@/components/common/AppButton";
import AppSkeleton from "@/components/common/AppSkeleton";
import Container from "@/components/common/Container";
import type { DestinationType } from "@/features/destinations/types/destination.types";
import type { RoomType } from "@/features/rooms/types/room.types";

import ExploreRoomCard from "./ExploreRoomCard";
import ExploreRoomGridSkeleton from "./ExploreRoomGridSkeleton";

type ExploreRoomGridProps = {
  resultsRef?: Ref<HTMLDivElement>;
  rooms: RoomType[];
  destinations: DestinationType[];
  title: string;
  loading: boolean;
  error: string | null;
  invalidDestinationId: boolean;
  destinationId?: number;
  onRetry: () => void;
  onShowAll: () => void;
  onViewMap: () => void;
};

export default function ExploreRoomGrid({
  resultsRef,
  rooms,
  destinations,
  title,
  loading,
  error,
  invalidDestinationId,
  destinationId,
  onRetry,
  onShowAll,
  onViewMap,
}: ExploreRoomGridProps) {
  const showSkeleton = !invalidDestinationId && loading;

  return (
    <Container>
      <section
        id="explore-results"
        aria-labelledby="explore-results-title"
        aria-busy={showSkeleton}
        className="scroll-mt-24 py-10 lg:py-14"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className={showSkeleton ? "sr-only" : "min-w-0"}>
            <h2
              id="explore-results-title"
              className="m-0! font-heading text-2xl! font-semibold! leading-tight! text-foreground! sm:text-3xl!"
            >
              {title}
            </h2>

            {!invalidDestinationId && !showSkeleton && !error && (
              <p className="mb-0! mt-2! text-sm! text-muted-foreground!">
                {rooms.length} chỗ ở
              </p>
            )}
          </div>

          {showSkeleton ? (
            <div
              aria-hidden="true"
              className="shrink-0 self-start sm:ml-auto sm:self-auto"
            >
              <AppSkeleton className="h-11 w-40 rounded-xl bg-muted!" />
            </div>
          ) : !invalidDestinationId ? (
            <AppButton
              type="default"
              htmlType="button"
              onClick={onViewMap}
              className="inline-flex! h-11! shrink-0! items-center! justify-center! gap-2! self-start! rounded-xl! border-primary! bg-transparent! px-4! text-primary! transition-colors! duration-300! ease-out! hover:border-primary! hover:bg-primary/10! hover:text-primary! sm:ml-auto! sm:self-auto!"
            >
              <Map size={20} aria-hidden="true" />
              <span>Xem bản đồ</span>
            </AppButton>
          ) : null}
        </div>

        <div ref={resultsRef}>
          {invalidDestinationId ? (
            <p className="mb-0! mt-5! text-sm! text-muted-foreground!">
              Chọn một khu vực hợp lệ để xem danh sách phòng.
            </p>
          ) : showSkeleton ? (
            <ExploreRoomGridSkeleton />
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-border bg-card p-6">
              <p role="alert" className="m-0! text-sm! text-destructive!">
                {error}
              </p>

              <AppButton htmlType="button" onClick={onRetry} className="mt-4">
                Thử lại
              </AppButton>
            </div>
          ) : rooms.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-border bg-card p-6">
              <p className="m-0! text-sm! leading-6! text-muted-foreground!">
                Không tìm thấy chỗ ở phù hợp với điều kiện hiện tại. Bạn thử đổi
                khu vực hoặc số khách nhé.
              </p>

              {destinationId !== undefined && (
                <AppButton
                  htmlType="button"
                  onClick={onShowAll}
                  className="mt-4"
                >
                  Xem tất cả chỗ ở
                </AppButton>
              )}
            </div>
          ) : (
            <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => {
                const location = destinations.find(
                  (destination) => destination.id === room.maViTri,
                );

                return (
                  <ExploreRoomCard
                    key={room.id}
                    room={room}
                    locationLabel={
                      location
                        ? `${location.tenViTri}, ${location.tinhThanh}`
                        : undefined
                    }
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Container>
  );
}
