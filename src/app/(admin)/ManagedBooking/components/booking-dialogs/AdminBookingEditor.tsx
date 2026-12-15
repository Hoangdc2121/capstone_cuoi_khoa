"use client";

import { Alert, Form, Modal, Select } from "antd";

import AppButton from "@/components/common/AppButton";
import useMobileModalScrollLock from "@/hooks/useMobileModalScrollLock";

import useAdminBookingEditor, {
  type BookingFormValues,
} from "../../hooks/useAdminBookingEditor";
import type {
  AdminBookingOption,
  AdminBookingRoomOption,
  AdminBookingRow,
} from "../../types/adminBooking.types";
import AdminBookingPriceSummary from "./AdminBookingPriceSummary";
import BookingDateRangeField from "./BookingDateRangeField";

type AdminBookingEditorProps = {
  booking?: AdminBookingRow | undefined;
  bookings: readonly AdminBookingRow[];
  rooms: AdminBookingRoomOption[];
  guests: AdminBookingOption[];
  saving: boolean;
  error: string;
  onClose: () => void;
  onSave: (form: FormData) => Promise<void>;
};

export default function AdminBookingEditor({
  booking,
  bookings,
  rooms,
  guests,
  saving,
  error,
  onClose,
  onSave,
}: AdminBookingEditorProps) {
  useMobileModalScrollLock(true);

  const {
    form,
    roomId,
    roomOptions,
    guestOptions,
    initialValues,
    capacity,
    nightlyPrice,
    bookingPrice,
    guestCountOptions,
    bookedRanges,
    handleRoomChange,
    validateDates,
    submit,
  } = useAdminBookingEditor({ booking, bookings, rooms, guests, onSave });

  return (
    <Modal
      open
      wrapClassName="overscroll-y-contain"
      title={booking ? `Sửa đơn #${booking.id}` : "Thêm đơn đặt phòng"}
      width={900}
      className="top-2! max-w-[calc(100vw-1rem)]! pb-0! sm:top-6! sm:max-w-[calc(100vw-3rem)]!"
      footer={null}
      onCancel={onClose}
      closable={!saving}
      keyboard={!saving}
      mask={{ closable: !saving }}
      zIndex={1100}
    >
      <Form<BookingFormValues>
        form={form}
        layout="vertical"
        disabled={saving}
        initialValues={initialValues}
        onFinish={submit}
        scrollToFirstError
        className="@container flex max-h-[calc(100dvh-6rem)] min-w-0 flex-col sm:max-h-[calc(100dvh-8rem)]"
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-0.5 pb-3">
          <div className="grid min-w-0 items-start gap-3 @min-[42rem]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] @min-[42rem]:gap-5">
            <div className="min-w-0">
              <Form.Item
                name="maPhong"
                label="Phòng"
                rules={[{ required: true, message: "Vui lòng chọn phòng." }]}
                className="mb-4!"
              >
                <Select<number>
                  size="large"
                  showSearch={{ optionFilterProp: "label" }}
                  options={roomOptions}
                  placeholder="Tìm theo tên hoặc mã phòng"
                  onChange={handleRoomChange}
                />
              </Form.Item>

              <Form.Item
                name="dates"
                rules={[{ validator: validateDates }]}
                className="mb-4!"
              >
                <BookingDateRangeField
                  bookedRanges={bookedRanges}
                  saving={saving}
                  editing={Boolean(booking)}
                />
              </Form.Item>

              <Form.Item
                name="maNguoiDung"
                label="Khách đặt"
                rules={[{ required: true, message: "Vui lòng chọn khách." }]}
                className="mb-4!"
              >
                <Select
                  size="large"
                  showSearch={{ optionFilterProp: "label" }}
                  options={guestOptions}
                  placeholder="Tìm theo tên hoặc mã khách"
                />
              </Form.Item>

              <Form.Item
                name="soLuongKhach"
                label="Số khách"
                extra={
                  capacity === null ? undefined : `Tối đa ${capacity} khách`
                }
                rules={[
                  { required: true, message: "Vui lòng chọn số khách." },
                  {
                    type: "integer",
                    min: 1,
                    max: capacity ?? 0,
                    message:
                      capacity === null
                        ? "Chưa có thông tin sức chứa của phòng."
                        : `Phòng này chứa tối đa ${capacity} khách.`,
                  },
                ]}
                className="mb-0!"
              >
                <Select<number>
                  size="large"
                  options={guestCountOptions}
                  disabled={saving || capacity === null}
                  placeholder={
                    roomId === undefined
                      ? "Chọn phòng trước"
                      : capacity === null
                        ? "Chưa có sức chứa"
                        : "Chọn số khách"
                  }
                />
              </Form.Item>
            </div>

            <AdminBookingPriceSummary
              hasRoom={roomId !== undefined}
              nightlyPrice={nightlyPrice}
              bookingPrice={bookingPrice}
            />
          </div>
        </div>

        <div className="grid shrink-0 gap-2.5 border-t border-border pt-3">
          {error && <Alert type="error" showIcon title={error} />}

          <AppButton
            type="primary"
            htmlType="submit"
            loading={saving}
            className="h-11! w-full! rounded-xl! font-semibold! @min-[42rem]:ml-auto @min-[42rem]:w-auto! @min-[42rem]:min-w-40"
          >
            {booking ? "Lưu thay đổi" : "Thêm đơn"}
          </AppButton>
        </div>
      </Form>
    </Modal>
  );
}
