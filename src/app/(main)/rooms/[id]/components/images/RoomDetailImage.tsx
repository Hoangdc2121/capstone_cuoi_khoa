"use client";

import { Image } from "antd";
import { Images } from "lucide-react";
import { useCallback, useState } from "react";

import AppImagePlaceholder from "@/components/common/AppImagePlaceholder";

import { mobileCollageTiles } from "./data/roomDetailImageData";
import useRoomDetailImage from "./hooks/useRoomDetailImage";
import RoomDetailImageSkeleton from "./RoomDetailImageSkeleton";
import useRoomCoverImage from "./hooks/useRoomCoverImage";

type RoomDetailImageProps = {
  image: string;
  name: string;
  images?: readonly string[];
};

export default function RoomDetailImage({
  image,
  name,
  images = [],
}: RoomDetailImageProps) {
  const { previewOpen, setPreviewOpen, galleryImages } = useRoomDetailImage(
    image,
    images,
  );
  const coverImage = galleryImages[0];

  const {
    coverLoading,
    coverFailed,
    checkCachedCover,
    handleCoverLoad,
    handleCoverError,
  } = useRoomCoverImage(coverImage);

  return (
    <div
      className={`relative isolate h-105 w-full overflow-hidden rounded-b-2xl bg-background sm:h-115 lg:h-auto lg:rounded-none ${
        coverLoading || coverFailed || !coverImage ? "lg:min-h-72" : ""
      }`}
    >
      {coverLoading && <RoomDetailImageSkeleton />}

      {coverImage && !coverFailed ? (
        <>
          <div
            role="img"
            aria-label={`Ảnh chỗ ở ${name}`}
            aria-hidden={coverLoading || undefined}
            className="absolute inset-0 grid grid-cols-2 grid-rows-4 gap-0.5 bg-background sm:hidden"
          >
            {mobileCollageTiles.map(({ viewBox, className }) => {
              const [x = 0, y = 0, width = 440, height = 154] = viewBox
                .split(" ")
                .map(Number);

              return (
                <div
                  key={viewBox}
                  aria-hidden="true"
                  className={`relative min-h-0 min-w-0 overflow-hidden [container-type:size] ${className}`}
                >
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
                    style={{
                      width: `max(100cqw, ${(width / height) * 100}cqh)`,
                      height: `max(100cqh, ${(height / width) * 100}cqw)`,
                    }}
                  >
                    <img
                      src={coverImage}
                      alt=""
                      draggable={false}
                      className="absolute max-h-none max-w-none select-none object-fill"
                      style={{
                        left: `${(-x / width) * 100}%`,
                        top: `${(-y / height) * 100}%`,
                        width: `${(440 / width) * 100}%`,
                        height: `${(154 / height) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <img
            key={coverImage}
            ref={checkCachedCover}
            src={coverImage}
            alt={name}
            aria-hidden={coverLoading || undefined}
            decoding="async"
            draggable={false}
            onLoad={handleCoverLoad}
            onError={handleCoverError}
            className="hidden h-auto w-full select-none sm:block max-lg:absolute max-lg:inset-0 max-lg:h-full max-lg:object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-background lg:h-24"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-background"
          />

          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="absolute bottom-5 right-4 z-20 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background/95 px-4 text-sm font-semibold text-foreground shadow-lg transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:bottom-8 sm:right-8"
          >
            <Images size={18} aria-hidden="true" />
            {galleryImages.length > 1
              ? `Xem tất cả ${galleryImages.length} ảnh`
              : "Xem ảnh phòng"}
          </button>

          <Image.PreviewGroup
            items={galleryImages.map((src, index) => ({
              src,
              alt: `${name} · ảnh ${index + 1}`,
            }))}
            classNames={{
              popup: {
                root: [
                  "z-[2000]!",
                  "max-lg:[--room-preview-height:min(100dvh,26.25rem)]",
                  "sm:max-lg:[--room-preview-height:min(100dvh,28.75rem)]",
                ].join(" "),
                mask: "bg-black/45! backdrop-blur-none!",
                body: "max-lg:top-0! max-lg:bottom-auto! max-lg:h-[calc(var(--room-preview-height)_-_3.5rem)]!",
                footer:
                  "max-lg:top-[calc(var(--room-preview-height)_-_3.5rem)]! max-lg:bottom-auto! max-lg:-translate-y-20!",
              },
            }}
            preview={{
              open: previewOpen,
              onOpenChange: setPreviewOpen,
              countRender: (current, total) =>
                total > 1 ? `${current} / ${total}` : null,
            }}
          />
        </>
      ) : (
        <AppImagePlaceholder className="absolute inset-0" />
      )}
    </div>
  );
}
