"use client";

import { useCallback, useState } from "react";

type CoverResult = {
  src: string;
  loaded: boolean;
};

export default function useRoomCoverImage(coverImage?: string) {
  const [coverResult, setCoverResult] = useState<CoverResult | null>(null);

  const currentCover = coverResult?.src === coverImage ? coverResult : null;

  const checkCachedCover = useCallback(
    (element: HTMLImageElement | null) => {
      if (coverImage && element?.complete) {
        setCoverResult({
          src: coverImage,
          loaded: element.naturalWidth > 0,
        });
      }
    },
    [coverImage],
  );

  function handleCoverLoad() {
    if (coverImage) setCoverResult({ src: coverImage, loaded: true });
  }

  function handleCoverError() {
    if (coverImage) setCoverResult({ src: coverImage, loaded: false });
  }

  return {
    coverLoading: Boolean(coverImage) && currentCover === null,
    coverFailed: currentCover?.loaded === false,
    checkCachedCover,
    handleCoverLoad,
    handleCoverError,
  };
}