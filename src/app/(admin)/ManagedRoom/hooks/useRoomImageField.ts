"use client";

import { Upload, type UploadProps } from "antd";
import { useEffect, useRef } from "react";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

export const ROOM_IMAGE_ACCEPT = [...ALLOWED_IMAGE_TYPES].join(",");

const MAX_ROOM_IMAGE_SIZE = 1_000_000;

type UseRoomImageFieldOptions = {
  imageFile: File | null;
  onImageChange: (file: File | null) => void;
  onErrorChange: (message: string) => void;
};

export default function useRoomImageField({
  imageFile,
  onImageChange,
  onErrorChange,
}: UseRoomImageFieldOptions) {
  const imagePreviewRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const preview = imagePreviewRef.current;
    if (!imageFile || !preview) return;

    const url = URL.createObjectURL(imageFile);
    preview.src = url;

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [imageFile]);

  const beforeUpload: NonNullable<UploadProps["beforeUpload"]> = (file) => {
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      onErrorChange("Vui lòng chọn ảnh JPG, PNG hoặc WebP.");
      return Upload.LIST_IGNORE;
    }

    if (file.size >= MAX_ROOM_IMAGE_SIZE) {
      onErrorChange("Vui lòng chọn ảnh phòng có dung lượng dưới 1 MB.");
      return Upload.LIST_IGNORE;
    }

    onImageChange(file);
    onErrorChange("");
    return false;
  };

  function removeImage() {
    onImageChange(null);
    onErrorChange("");
  }

  return { imagePreviewRef, beforeUpload, removeImage };
}