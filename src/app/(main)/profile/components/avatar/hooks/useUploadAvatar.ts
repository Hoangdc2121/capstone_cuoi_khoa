"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_AVATAR_SIZE = 1_000_000;

export default function useUploadAvatar() {
  const router = useRouter();
  const uploadInProgress = useRef(false);

  const [previewUrl, setPreviewUrl] = useState<string>();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    if (!previewUrl) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  async function uploadAvatar(file: File) {
    if (uploadInProgress.current) return;

    setUploadError("");

    if (file.size === 0) {
      setUploadError("Tệp ảnh đang trống. Vui lòng chọn ảnh khác.");
      return;
    }

    if (file.size >= MAX_AVATAR_SIZE) {
      setUploadError(
        "Vui lòng chọn ảnh đại diện có dung lượng dưới 1 MB.",
      );
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Vui lòng chọn ảnh JPG, PNG hoặc WebP.");
      return;
    }

    const formData = new FormData();
    formData.append("formFile", file);

    uploadInProgress.current = true;
    setUploading(true);

    try {
      const response = await fetch("/api/profile/avatar", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);

        setUploadError(
          typeof body?.message === "string"
            ? body.message
            : "Không thể cập nhật ảnh đại diện.",
        );
        return;
      }

      setPreviewUrl(URL.createObjectURL(file));
      router.refresh();
    } catch {
      setUploadError("Không thể kết nối để tải ảnh. Vui lòng thử lại.");
    } finally {
      uploadInProgress.current = false;
      setUploading(false);
    }
  }

  return {
    accept: ALLOWED_IMAGE_TYPES.join(","),
    previewUrl,
    uploading,
    uploadError,
    uploadAvatar,
  };
}