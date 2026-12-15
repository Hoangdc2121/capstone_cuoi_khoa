"use client";

import { Modal } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { UserProfileType } from "@/features/users/types/user.types";
import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import ProfileEditForm from "./ProfileEditForm";

type ProfileEditModalProps = {
  profile: UserProfileType;
};

export default function ProfileEditModal({ profile }: ProfileEditModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  useMobileModalScrollLock(open);

  function handleClose() {
    setOpen(false);
    router.replace("/profile", { scroll: false });
  }

  return (
    <Modal
      open={open}
      wrapClassName="overscroll-y-contain"
      centered
      title="Chỉnh sửa thông tin"
      footer={null}
      onCancel={handleClose}
    >
      <ProfileEditForm profile={profile} />
    </Modal>
  );
}
