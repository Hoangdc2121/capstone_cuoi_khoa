"use client";

import { Modal } from "antd";
import { useRouter } from "next/navigation";

import type { UserProfileType } from "@/features/users/types/user.types";

import ProfileEditForm from "./ProfileEditForm";

type ProfileEditModalProps = {
  profile: UserProfileType;
};

export default function ProfileEditModal({ profile }: ProfileEditModalProps) {
  const router = useRouter();

  return (
    <Modal
      open
      centered
      title="Chỉnh sửa thông tin"
      footer={null}
      onCancel={() => router.replace("/profile", { scroll: false })}
    >
      <ProfileEditForm profile={profile} />
    </Modal>
  );
}
