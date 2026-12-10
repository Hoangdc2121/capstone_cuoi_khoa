import { Popconfirm } from "antd";
import { Pencil, Trash2 } from "lucide-react";

import AppButton from "@/components/common/AppButton";

type Props = {
  bookingId: number;
  busy: boolean;
  deleting: boolean;
  editDisabled: boolean;
  onEdit: () => void;
  onDelete: () => Promise<void>;
};

export default function AdminBookingDetailsFooter({
  bookingId,
  busy,
  deleting,
  editDisabled,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-2 sm:flex sm:justify-end">
      <Popconfirm
        title={`Xóa đơn #${bookingId}?`}
        description="Đơn sẽ bị xóa khỏi danh sách đặt phòng."
        placement="topRight"
        okText="Xóa đơn"
        cancelText="Giữ lại"
        okButtonProps={{ danger: true }}
        disabled={busy}
        onConfirm={onDelete}
      >
        <AppButton
          type="default"
          htmlType="button"
          danger
          disabled={busy}
          loading={deleting}
          className="inline-flex! h-11! w-full! min-w-0 items-center! justify-center! gap-1.5! rounded-xl! px-2! text-sm! sm:w-auto! sm:px-3!"
        >
          <Trash2 size={16} aria-hidden="true" className="shrink-0" />
          <span>Xóa đơn</span>
        </AppButton>
      </Popconfirm>

      <AppButton
        type="primary"
        htmlType="button"
        disabled={busy || editDisabled}
        onClick={onEdit}
        className="inline-flex! h-11! w-full! min-w-0 items-center! justify-center! gap-1.5! rounded-xl! px-2! text-sm! font-semibold! sm:w-auto! sm:px-4!"
      >
        <Pencil size={16} aria-hidden="true" className="shrink-0" />
        <span>Chỉnh sửa</span>
      </AppButton>
    </div>
  );
}
