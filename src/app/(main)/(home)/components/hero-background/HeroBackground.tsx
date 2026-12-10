"use client";

import { useCallback, useEffect, useRef } from "react";

type HeroBackgroundProps = {
  onReveal: () => void;
};

export default function HeroBackground({ onReveal }: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const revealed = useRef(false);

  const revealContent = useCallback(() => {
    if (revealed.current) return;

    revealed.current = true;
    onReveal();
  }, [onReveal]);

  useEffect(() => {
    const video = videoRef.current;

    if (video && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      revealContent();
      return;
    }

    const timeoutId = window.setTimeout(revealContent, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [revealContent]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-neutral-950"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/video/hero-poster.jpg"
        tabIndex={-1}
        onLoadedData={revealContent}
        onError={revealContent}
        className="absolute inset-0 block size-full object-cover object-center"
      >
        <source
          src="/video/hero_bg.mp4"
          type="video/mp4"
          onError={revealContent}
        />
      </video>

      <div className="hero-background-overlay" />
    </div>
  );
}
