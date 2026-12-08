"use client";

import { useRef, useState, type ChangeEvent } from "react";

import useUploadAvatar from "./useUploadAvatar";

export default function useProfileAvatar(avatar?: string | null) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewingAvatar, setViewingAvatar] = useState(false);

  const { accept, previewUrl, uploading, uploadError, uploadAvatar } =
    useUploadAvatar();

  const imageSrc = previewUrl || avatar?.trim();

  function handleAvatarMenuClick({ key }: { key: string }) {
    setMenuOpen(false);

    if (key === "view" && imageSrc) {
      setViewingAvatar(true);
    }

    if (key === "upload" && !uploading) {
      inputRef.current?.click();
    }
  }

  function closeAvatarViewer() {
    setViewingAvatar(false);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";

    if (file) void uploadAvatar(file);
  }

  return {
    inputRef,
    accept,
    imageSrc,
    uploading,
    uploadError,
    menuOpen,
    setMenuOpen,
    viewingAvatar,
    handleAvatarMenuClick,
    closeAvatarViewer,
    handleFileChange,
  };
}