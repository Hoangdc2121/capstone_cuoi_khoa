"use client";

import { ConfigProvider, Input, Rate } from "antd";
import { useId } from "react";

const MAX_CONTENT_LENGTH = 2000;

const ratingLabels = [
  "Chọn số sao",
  "Rất không hài lòng",
  "Không hài lòng",
  "Bình thường",
  "Hài lòng",
  "Rất hài lòng",
];

type ReviewFieldsProps = {
  rating: number;
  content: string;
  contentLabel: string;
  placeholder: string;
  disabled: boolean;
  ratingError?: string | undefined;
  contentError?: string | undefined;
  onRatingChange: (rating: number) => void;
  onContentChange: (content: string) => void;
};

export default function ReviewFields({
  rating,
  content,
  contentLabel,
  placeholder,
  disabled,
  ratingError,
  contentError,
  onRatingChange,
  onContentChange,
}: ReviewFieldsProps) {
  const id = useId();
  const contentId = `${id}-content`;
  const countId = `${id}-count`;
  const ratingErrorId = `${id}-rating-error`;
  const contentErrorId = `${id}-content-error`;

  return (
    <div className="grid min-w-0 gap-5">
      <fieldset
        disabled={disabled}
        aria-describedby={ratingError ? ratingErrorId : undefined}
        className="m-0 min-w-0 border-0 p-0"
      >
        <legend className="mb-2 text-sm font-medium text-foreground">
          Số sao
        </legend>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <ConfigProvider
            theme={{
              components: {
                Rate: {
                  starColor: "var(--primary)",
                  starBg: "var(--muted-foreground)",
                  starSize: 28,
                },
              },
            }}
          >
            <Rate
              value={rating}
              onChange={onRatingChange}
              disabled={disabled}
              allowClear={false}
              tooltips={ratingLabels.slice(1)}
            />
          </ConfigProvider>

          <span aria-live="polite" className="text-sm text-muted-foreground">
            {ratingLabels[rating] ?? ratingLabels[0]}
          </span>
        </div>

        {ratingError && (
          <p
            id={ratingErrorId}
            role="alert"
            className="mb-0! mt-2! text-sm! leading-6! text-destructive!"
          >
            {ratingError}
          </p>
        )}
      </fieldset>

      <div className="min-w-0">
        <label
          htmlFor={contentId}
          className="mb-2 block text-sm font-medium text-foreground [overflow-wrap:anywhere]"
        >
          {contentLabel}
        </label>

        <Input.TextArea
          id={contentId}
          name="noiDung"
          value={content}
          onChange={(event) => onContentChange(event.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          autoSize={{ minRows: 5, maxRows: 10 }}
          maxLength={MAX_CONTENT_LENGTH}
          status={contentError ? "error" : undefined}
          aria-invalid={Boolean(contentError)}
          aria-describedby={
            contentError ? `${countId} ${contentErrorId}` : countId
          }
          className={[
            "block! w-full! rounded-2xl! border! bg-background! px-4! py-3! text-[16px]! leading-7! text-foreground! [@media(pointer:fine)]:text-sm!",
            "placeholder:text-muted-foreground/70! disabled:cursor-not-allowed! disabled:opacity-60!",
            contentError
              ? "border-destructive! hover:border-destructive! focus:border-destructive! focus:shadow-none! focus:ring-2! focus:ring-destructive/20!"
              : "border-input! hover:border-primary! focus:border-primary! focus:shadow-none! focus:ring-2! focus:ring-primary/20!",
          ].join(" ")}
        />

        {contentError && (
          <p
            id={contentErrorId}
            role="alert"
            className="mb-0! mt-2! text-sm! leading-6! text-destructive!"
          >
            {contentError}
          </p>
        )}

        <p
          id={countId}
          className="mb-0! mt-2! text-right text-xs! tabular-nums text-muted-foreground!"
        >
          {content.length}/{MAX_CONTENT_LENGTH} ký tự
        </p>
      </div>
    </div>
  );
}
