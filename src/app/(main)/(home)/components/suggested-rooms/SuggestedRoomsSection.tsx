"use client";

import { Empty } from "antd";
import { useRef } from "react";

import AppButton from "@/components/common/AppButton";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import useDestinations from "@/features/destinations/hooks/useDestinations";
import useRooms from "@/features/rooms/hooks/useRooms";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import SuggestedRoomsCarousel from "./components/SuggestedRoomsCarousel";
import SuggestedRoomsSkeleton from "./components/SuggestedRoomsSkeleton";
import useSuggestedRooms from "./hooks/useSuggestedRooms";

export default function SuggestedRoomsSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  const reached = useIntersectionObserver(contentRef, {
    rootMargin: "0px 0px -120px 0px",
    threshold: 0,
    once: true,
  });

  const {
    rooms,
    loading: roomsLoading,
    error: roomsError,
    retry: retryRooms,
  } = useRooms(reached);

  const {
    destinations,
    loading: destinationsLoading,
    error: destinationsError,
    retry: retryDestinations,
  } = useDestinations(reached);

  const suggestedRooms = useSuggestedRooms(rooms);
  const loading = roomsLoading || destinationsLoading;
  const error = roomsError || destinationsError;
  const showContent = reached && !loading;

  function handleRetry() {
    if (roomsError) {
      retryRooms();
    }

    if (destinationsError) {
      retryDestinations();
    }
  }

  return (
    <section
      aria-labelledby="suggested-rooms-title"
      className="overflow-hidden bg-background text-foreground"
    >
      <Container spacing="section">
        <div ref={contentRef} className="min-h-96">
          {!showContent && (
            <h2 id="suggested-rooms-title" className="sr-only">
              Gợi ý chỗ ở cho chuyến đi
            </h2>
          )}

          {reached && loading && <SuggestedRoomsSkeleton />}

          {showContent && (
            <>
              <div className="max-w-xl text-left">
                <h2
                  id="suggested-rooms-title"
                  className="m-0! text-3xl! font-semibold! tracking-tight lg:text-4xl!"
                >
                  <span className="block overflow-hidden py-1">
                    <Reveal as="span" animation="up" visible={showContent}>
                      Chọn một chỗ ở.
                    </Reveal>
                  </span>

                  <span className="block overflow-hidden py-1">
                    <Reveal
                      as="span"
                      animation="up"
                      visible={showContent}
                      delay={0.2}
                      className="text-secondary"
                    >
                      Mở một chuyến đi.
                    </Reveal>
                  </span>
                </h2>

                <Reveal
                  animation="up"
                  visible={showContent}
                  delay={0.5}
                  className="mt-3"
                >
                  <p className="m-0! text-sm! leading-6! text-muted-foreground sm:text-base!">
                    Những gợi ý từ nhiều khu vực, cho một hành trình theo cách
                    của bạn.
                  </p>
                </Reveal>
              </div>

              <Reveal
                animation="up"
                visible={showContent}
                delay={0.35}
                duration={0.7}
              >
                {error ? (
                  <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                    <p role="alert" className="m-0! text-sm! text-destructive">
                      {error}
                    </p>

                    <AppButton
                      type="default"
                      htmlType="button"
                      onClick={handleRetry}
                      className="mt-4 border-border! bg-card! text-card-foreground!"
                    >
                      Thử lại
                    </AppButton>
                  </div>
                ) : suggestedRooms.length === 0 ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={
                      <span className="text-sm text-muted-foreground">
                        Chưa có chỗ ở để gợi ý.
                      </span>
                    }
                    styles={{ image: { height: 32 } }}
                    className="mx-0! mt-8! mb-0!"
                  />
                ) : (
                  <SuggestedRoomsCarousel
                    rooms={suggestedRooms}
                    destinations={destinations}
                  />
                )}
              </Reveal>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
