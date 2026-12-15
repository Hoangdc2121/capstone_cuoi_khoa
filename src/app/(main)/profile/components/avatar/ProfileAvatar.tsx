"use client";

import { Dropdown, Modal } from "antd";
import { Camera, LoaderCircle, UserRound } from "lucide-react";

import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import useProfileAvatar from "./hooks/useProfileAvatar";
import { createProfileAvatarMenu } from "./profileAvatarMenu";

type ProfileAvatarProps = {
  avatar?: string | null;
  name: string;
};

export default function ProfileAvatar({ avatar, name }: ProfileAvatarProps) {
  const {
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
  } = useProfileAvatar(avatar);

  useMobileModalScrollLock(viewingAvatar);

  const avatarMenu = createProfileAvatarMenu(
    Boolean(imageSrc),
    handleAvatarMenuClick,
  );

  return (
    <div className="min-w-0">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={handleFileChange}
      />

      <Dropdown
        menu={avatarMenu}
        trigger={["click"]}
        placement="bottomLeft"
        open={menuOpen}
        onOpenChange={setMenuOpen}
        disabled={uploading}
      >
        <button
          type="button"
          aria-label={
            uploading
              ? "Đang tải ảnh đại diện"
              : `Tùy chọn ảnh đại diện của ${name}`
          }
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-busy={uploading}
          disabled={uploading}
          className="relative isolate grid size-14 place-items-center rounded-full bg-accent text-accent-foreground enabled:cursor-pointer disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:size-28"
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt=""
              className="size-full rounded-full object-cover"
            />
          ) : (
            <UserRound aria-hidden="true" className="size-7 lg:size-12" />
          )}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full border border-border bg-card text-card-foreground lg:size-8"
          >
            {uploading ? (
              <LoaderCircle className="size-3.5 motion-safe:animate-spin lg:size-4" />
            ) : (
              <Camera className="size-3.5 lg:size-4" />
            )}
          </span>
        </button>
      </Dropdown>

      <Modal
        open={viewingAvatar}
        wrapClassName="overscroll-y-contain"
        onCancel={closeAvatarViewer}
        title="Ảnh đại diện"
        footer={null}
        centered
      >
        {imageSrc && (
          <img
            src={imageSrc}
            alt={`Ảnh đại diện của ${name}`}
            className="mx-auto max-h-[70dvh] max-w-full rounded-xl object-contain"
          />
        )}
      </Modal>

      {uploadError && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {uploadError}
        </p>
      )}
    </div>
  );
}
