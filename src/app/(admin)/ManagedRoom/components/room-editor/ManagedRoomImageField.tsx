import { Form, Upload } from "antd";

import AppButton from "@/components/common/AppButton";

import useRoomImageField, {
  ROOM_IMAGE_ACCEPT,
} from "../../hooks/useRoomImageField";

type ManagedRoomImageFieldProps = {
  disabled: boolean;
  imageFile: File | null;
  onImageChange: (file: File | null) => void;
  onErrorChange: (message: string) => void;
};

export default function ManagedRoomImageField({
  disabled,
  imageFile,
  onImageChange,
  onErrorChange,
}: ManagedRoomImageFieldProps) {
  const { imagePreviewRef, beforeUpload, removeImage } = useRoomImageField({
    imageFile,
    onImageChange,
    onErrorChange,
  });

  return (
    <Form.Item label="Ảnh phòng" className="mb-0!">
      <div className="flex flex-wrap items-start gap-4 rounded-xl border border-dashed border-border p-4">
        <div className="min-w-0 flex-1">
          <p className="mb-3! mt-0! text-sm text-muted-foreground">
            JPG, PNG hoặc WebP, dưới 1 MB.
          </p>

          <Upload
            accept={ROOM_IMAGE_ACCEPT}
            maxCount={1}
            disabled={disabled}
            showUploadList={false}
            beforeUpload={beforeUpload}
          >
            <AppButton
              type="default"
              size="middle"
              htmlType="button"
              disabled={disabled}
            >
              {imageFile ? "Đổi ảnh" : "Chọn ảnh"}
            </AppButton>
          </Upload>

          {imageFile && (
            <AppButton
              type="text"
              size="small"
              htmlType="button"
              danger
              disabled={disabled}
              onClick={removeImage}
              className="mt-1 block!"
            >
              Bỏ ảnh đã chọn
            </AppButton>
          )}
        </div>

        {imageFile && (
          <img
            ref={imagePreviewRef}
            alt={`Xem trước ảnh phòng: ${imageFile.name}`}
            className="aspect-4/3 w-28 shrink-0 rounded-xl border border-border bg-muted object-cover sm:w-36"
          />
        )}
      </div>
    </Form.Item>
  );
}
