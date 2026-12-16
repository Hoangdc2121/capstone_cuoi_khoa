"use client";

import { Alert, Form, Modal } from "antd";

import AppButton from "@/components/common/AppButton";
import type {
  CreateUserPayload,
  UpdateManagedUserPayload,
} from "@/features/users/types/user.types";

import type { ManagedUserEditDialog } from "../../hooks/useManagedUserEditor";
import ManagedUserFormFields, {
  type ManagedUserFormValues,
} from "./ManagedUserFormFields";

type ManagedUserEditorProps = {
  dialog: ManagedUserEditDialog;
  pending: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (
    data: CreateUserPayload | UpdateManagedUserPayload,
  ) => void | Promise<void>;
};

export default function ManagedUserEditor({
  dialog,
  pending,
  error,
  onClose,
  onSubmit,
}: ManagedUserEditorProps) {
  const creating = dialog.mode === "create";
  const user = dialog.mode === "edit" ? dialog.user : undefined;

  function handleFinish(values: ManagedUserFormValues) {
    const data: UpdateManagedUserPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone?.trim() || null,
      birthday: values.birthday || null,
      gender: values.gender === undefined ? null : values.gender === "true",
      role: values.role,
    };

    if (creating) {
      if (!values.password) return;

      return onSubmit({ ...data, password: values.password });
    }

    return onSubmit(data);
  }

  return (
    <Modal
      open
      centered
      title={creating ? "Thêm người dùng" : "Chỉnh sửa người dùng"}
      width={560}
      footer={null}
      closable={!pending}
      keyboard={!pending}
      mask={{ closable: !pending }}
      wrapClassName="overscroll-y-contain"
      onCancel={onClose}
    >
      <Form<ManagedUserFormValues>
        name="managed-user"
        layout="vertical"
        disabled={pending}
        initialValues={{
          name: user?.name,
          email: user?.email,
          phone: user?.phone ?? "",
          birthday: user?.birthday?.slice(0, 10) ?? "",
          gender:
            user?.gender == null ? undefined : user.gender ? "true" : "false",
          role: creating ? "USER" : (user?.role ?? undefined),
        }}
        onFinish={handleFinish}
        className="pt-4"
      >
        <ManagedUserFormFields creating={creating} disabled={pending} />

        {error && (
          <Alert type="error" showIcon title={error} className="mb-3" />
        )}

        <div className="border-t border-border pt-3 sm:flex sm:justify-end">
          <AppButton
            type="primary"
            htmlType="submit"
            loading={pending}
            className="w-full! sm:w-auto!"
          >
            {creating ? "Thêm người dùng" : "Lưu thay đổi"}
          </AppButton>
        </div>
      </Form>
    </Modal>
  );
}
