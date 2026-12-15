"use client";

import { Form, Modal, type FormInstance } from "antd";

import AppButton from "@/components/common/AppButton";
import type { RoomType } from "@/features/rooms/types/room.types";
import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import ManagedRoomAmenitiesField from "./ManagedRoomAmenitiesField";
import ManagedRoomDetailsFields, {
  type RoomDestination,
} from "./ManagedRoomDetailsFields";
import ManagedRoomImageField from "./ManagedRoomImageField";

export type RoomFormValues = Pick<
  RoomType,
  | "tenPhong"
  | "moTa"
  | "maViTri"
  | "giaTien"
  | "khach"
  | "phongNgu"
  | "giuong"
  | "phongTam"
  | "wifi"
  | "tivi"
  | "dieuHoa"
  | "bep"
  | "mayGiat"
  | "banUi"
  | "doXe"
  | "hoBoi"
>;

type ManagedRoomEditorProps = {
  form: FormInstance<RoomFormValues>;
  open: boolean;
  isEditing: boolean;
  isSaving: boolean;
  isRetryingImage: boolean;
  imageFile: File | null;
  formError: string;
  destinations: readonly RoomDestination[];
  onSave: (values?: RoomFormValues) => Promise<void>;
  onClose: () => void;
  onImageChange: (file: File | null) => void;
  onErrorChange: (message: string) => void;
};

export default function ManagedRoomEditor({
  form,
  open,
  isEditing,
  isSaving,
  isRetryingImage,
  imageFile,
  formError,
  destinations,
  onSave,
  onClose,
  onImageChange,
  onErrorChange,
}: ManagedRoomEditorProps) {
  useMobileModalScrollLock(open);

  return (
    <Modal
      open={open}
      wrapClassName="overscroll-y-contain"
      centered
      width={720}
      title={
        <h2 className="m-0! pr-8 font-heading text-xl! font-semibold! leading-tight! text-foreground! sm:text-2xl!">
          {isEditing ? "Chỉnh sửa phòng" : "Thêm phòng"}
        </h2>
      }
      footer={null}
      closable={!isSaving}
      keyboard={!isSaving}
      forceRender={open}
      onCancel={onClose}
      className="max-w-[calc(100vw-24px)]!"
      styles={{
        container: {
          padding: 0,
          borderRadius: 20,
          overflow: "hidden",
          background: "var(--card)",
        },
        header: {
          marginBottom: 0,
          padding: "18px 20px",
          background: "var(--card)",
          borderBottom: "1px solid var(--border)",
        },
      }}
    >
      <Form
        form={form}
        layout="vertical"
        disabled={isSaving}
        validateTrigger={["onBlur", "onChange"]}
        onFinish={onSave}
        scrollToFirstError
        aria-busy={isSaving}
        className="flex max-h-[min(640px,calc(100dvh-104px))] flex-col"
      >
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6">
          {!isRetryingImage && (
            <>
              <ManagedRoomDetailsFields
                disabled={isSaving}
                destinations={destinations}
              />
              <ManagedRoomAmenitiesField disabled={isSaving} />
            </>
          )}

          <ManagedRoomImageField
            disabled={isSaving}
            imageFile={imageFile}
            onImageChange={onImageChange}
            onErrorChange={onErrorChange}
          />
        </div>

        <div className="shrink-0 space-y-3 border-t border-border bg-card px-4 py-3 sm:px-6">
          {formError && (
            <p
              role="alert"
              className="m-0 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {formError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2">
            <AppButton
              type="default"
              htmlType="button"
              disabled={isSaving}
              onClick={onClose}
              className="min-h-11 rounded-full! px-5!"
            >
              {isRetryingImage ? "Đóng" : "Hủy"}
            </AppButton>

            <AppButton
              htmlType={isRetryingImage ? "button" : "submit"}
              loading={isSaving}
              disabled={isRetryingImage && !imageFile}
              onClick={isRetryingImage ? () => void onSave() : undefined}
              className="min-h-11 rounded-full! px-5!"
            >
              {isRetryingImage ? "Thử tải ảnh lại" : "Lưu phòng"}
            </AppButton>
          </div>
        </div>
      </Form>
    </Modal>
  );
}
