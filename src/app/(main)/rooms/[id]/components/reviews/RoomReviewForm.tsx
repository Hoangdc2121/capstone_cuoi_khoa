"use client";

import { Send } from "lucide-react";
import { useId } from "react";

import AppButton from "@/components/common/AppButton";
import ReviewFields from "@/features/rooms/components/ReviewFields";
import useRoomReviewForm, {
  type RoomReviewFormValues,
} from "@/features/rooms/hooks/useRoomReviewForm";

export type { RoomReviewFormValues } from "@/features/rooms/hooks/useRoomReviewForm";

type RoomReviewFormProps = {
  onSubmit: (values: RoomReviewFormValues) => Promise<void>;
};

export default function RoomReviewForm({ onSubmit }: RoomReviewFormProps) {
  const titleId = useId();

  const {
    rating,
    content,
    submitting,
    errors,
    handleRatingChange,
    handleContentChange,
    handleSubmit,
  } = useRoomReviewForm(onSubmit);

  return (
    <section aria-labelledby={titleId}>
      <h2
        id={titleId}
        className="m-0! font-heading text-xl! font-semibold! text-foreground! sm:text-2xl!"
      >
        Chia sẻ trải nghiệm của bạn
      </h2>

      <form
        onSubmit={handleSubmit}
        aria-busy={submitting}
        noValidate
        className="mt-6"
      >
        <ReviewFields
          rating={rating}
          content={content}
          disabled={submitting}
          ratingError={errors.rating}
          contentError={errors.content}
          contentLabel="Bình luận của bạn"
          placeholder="Chia sẻ cảm nhận về không gian, tiện nghi và trải nghiệm lưu trú của bạn…"
          onRatingChange={handleRatingChange}
          onContentChange={handleContentChange}
        />

        <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="m-0! text-xs! leading-5! text-muted-foreground!">
            Chia sẻ đánh giá dựa trên trải nghiệm lưu trú của bạn.
          </p>

          <AppButton
            type="primary"
            htmlType="submit"
            loading={submitting}
            disabled={submitting}
            className="inline-flex! h-11! w-full! shrink-0! items-center! justify-center! gap-2! rounded-xl! px-5! font-semibold! sm:w-auto!"
          >
            {!submitting && <Send size={16} aria-hidden="true" />}
            <span>{submitting ? "Đang gửi…" : "Gửi bình luận"}</span>
          </AppButton>
        </div>
      </form>
    </section>
  );
}
