"use client";

import { Empty } from "antd";
import { useRef } from "react";

import AppButton from "@/components/common/AppButton";
import Container from "@/components/common/Container";
import Reveal from "@/components/common/Reveal";
import useDestinations from "@/features/destinations/hooks/useDestinations";
import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import DestinationGrid from "./components/DestinationGrid";
import DestinationGridSkeleton from "./components/DestinationGridSkeleton";

export default function DestinationSection() {
  const gridRef = useRef<HTMLDivElement>(null);

  const reached = useIntersectionObserver(gridRef, {
    rootMargin: "0px 0px 160px 0px",
    threshold: 0,
    once: true,
  });

  const { destinations, loading, error, retry } = useDestinations(reached);
  const showSkeleton = !reached || loading;

  return (
    <section
      aria-labelledby="destination-section-title"
      className="overflow-hidden bg-background text-foreground"
    >
      <Container spacing="section">
        <div className={showSkeleton ? "sr-only" : "mb-6 lg:mb-10"}>
          <h2
            id="destination-section-title"
            className="m-0! max-w-xl py-1 text-3xl! font-semibold! tracking-tight lg:text-4xl!"
          >
            Chuyến đi tiếp theo, ở đâu?
          </h2>

          {!showSkeleton && (
            <p className="mb-0! mt-3! text-sm! leading-6! text-muted-foreground sm:text-base!">
              Tìm một nơi mới, chọn một chỗ ở hợp gu.
            </p>
          )}
        </div>

        <div ref={gridRef} className="min-h-96">
          {showSkeleton ? (
            <DestinationGridSkeleton />
          ) : error ? (
            <div className="rounded-2xl border border-border bg-card p-6">
              <p role="alert" className="m-0! text-sm text-destructive">
                {error}
              </p>

              <AppButton
                type="default"
                htmlType="button"
                onClick={retry}
                className="mt-3 text-primary!"
              >
                Thử lại
              </AppButton>
            </div>
          ) : destinations.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <span className="text-sm text-muted-foreground">
                  Chưa có địa điểm để hiển thị.
                </span>
              }
              styles={{ image: { height: 32 } }}
              className="m-0! py-4"
            />
          ) : (
            <Reveal animation="up" duration={0.6}>
              <DestinationGrid destinations={destinations} />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
