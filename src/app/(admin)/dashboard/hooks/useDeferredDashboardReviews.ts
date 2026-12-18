"use client";

import { useEffect, useRef, useState } from "react";

import useIntersectionObserver from "@/hooks/useIntersectionObserver";

import getDashboardReviewsAction from "../server/getDashboardReviewsAction";

type ReviewResult = Awaited<ReturnType<typeof getDashboardReviewsAction>>;

const reviewLoadFailure = {
  ok: false,
  status: 502,
  message: "Không thể tải đánh giá gần đây. Vui lòng thử lại.",
} as const;

export default function useDeferredDashboardReviews() {
  const reviewsRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<{
    attempt: number;
    promise: Promise<ReviewResult>;
  } | null>(null);

  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState<{
    attempt: number;
    result: ReviewResult;
  }>();

  const shouldLoadReviews = useIntersectionObserver(reviewsRef, {
    rootMargin: "0px 0px 200px 0px",
    threshold: 0,
    once: true,
  });

  useEffect(() => {
    if (!shouldLoadReviews) return;

    const previousRequest = requestRef.current;
    const request =
      previousRequest?.attempt === attempt
        ? previousRequest
        : {
            attempt,
            promise: getDashboardReviewsAction().catch(() => reviewLoadFailure),
          };

    requestRef.current = request;

    let active = true;

    void request.promise.then((result) => {
      if (active) {
        setLoaded({ attempt: request.attempt, result });
      }
    });

    return () => {
      active = false;
    };
  }, [attempt, shouldLoadReviews]);

  const result = loaded?.attempt === attempt ? loaded.result : undefined;
  const reviewData = result?.ok ? result.data : null;

  function retry() {
    setAttempt((current) => current + 1);
  }

  return {
    reviewsRef,
    loading: result === undefined,
    averageRating: reviewData?.averageRating ?? null,
    recentReviews: reviewData?.recentReviews ?? null,
    error: result && !result.ok ? result : reviewLoadFailure,
    retry,
  };
}