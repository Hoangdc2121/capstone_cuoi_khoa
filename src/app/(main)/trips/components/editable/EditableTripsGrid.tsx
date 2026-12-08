"use client";

import { Modal, Select } from "antd";
import { useId, type ComponentProps } from "react";

import AppDatePicker from "@/components/common/AppDatePicker";

import TripsGrid from "../results/TripsGrid";
import { useEditableTripsGrid } from "./hooks/useEditableTripsGrid";
import AppButton from "@/components/common/AppButton";

type EditableTripsGridProps = Omit<
  ComponentProps<typeof TripsGrid>,
  "onEdit" | "onDelete"
>;

export default function EditableTripsGrid(props: EditableTripsGridProps) {
  const guestSelectId = useId();

  const {
    editingBooking,
    dates,
    guestCount,
    guestOptions,
    bookedRanges,
    availabilityError,
    isSaving,
    isEditDisabled,
    isGuestSelectDisabled,
    error,
    bookingToDelete,
    deleteError,
    openEditor,
    closeEditor,
    changeDates,
    changeGuestCount,
    saveBooking,
    openDeleteConfirmation,
    closeDeleteConfirmation,
    deleteBooking,
  } = useEditableTripsGrid(props.roomsById);

  return (
    <>
      <TripsGrid
        {...props}
        onEdit={openEditor}
        onDelete={openDeleteConfirmation}
      />

      <Modal
        open={editingBooking !== null}
        title={
          editingBooking
            ? `Chỉnh sửa đặt phòng #${editingBooking.id}`
            : "Chỉnh sửa đặt phòng"
        }
        footer={null}
        closable={!isSaving}
        keyboard={!isSaving}
        onCancel={closeEditor}
      >
        {editingBooking && (
          <form
            key={editingBooking.id}
            onSubmit={(event) => {
              event.preventDefault();
              void saveBooking();
            }}
            className="mt-4 grid gap-4"
          >
            <fieldset
              disabled={isSaving}
              className="m-0 grid min-w-0 gap-3 border-0 p-0"
            >
              <div className="min-w-0">
                <AppDatePicker
                  mode="range"
                  label="Ngày nhận – trả phòng"
                  placeholder="Chọn ngày lưu trú"
                  value={dates}
                  onChange={changeDates}
                  disablePastDates
                  bookedRanges={bookedRanges}
                  error={availabilityError}
                  disabled={isEditDisabled}
                  className="w-full! min-w-0!"
                />

                {bookedRanges === undefined && !availabilityError && (
                  <p
                    role="status"
                    className="mb-0 mt-1 text-xs text-muted-foreground"
                  >
                    Đang tải lịch phòng…
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label htmlFor={guestSelectId} className="text-sm font-medium">
                  Số khách
                </label>

                <Select<number>
                  id={guestSelectId}
                  value={guestCount ?? undefined}
                  onChange={changeGuestCount}
                  options={guestOptions}
                  disabled={isGuestSelectDisabled}
                  className="mt-1 w-full"
                />
              </div>
            </fieldset>

            {error && (
              <p role="alert" className="m-0 text-sm text-destructive">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-2">
              <div className="flex justify-end gap-2">
                <AppButton
                  type="default"
                  size="middle"
                  disabled={isSaving}
                  onClick={closeEditor}
                >
                  Đóng
                </AppButton>

                <AppButton
                  type="primary"
                  size="middle"
                  htmlType="submit"
                  loading={isSaving}
                  disabled={isEditDisabled}
                >
                  Lưu thay đổi
                </AppButton>
              </div>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        open={bookingToDelete !== null}
        title="Hủy đặt phòng?"
        closable={!isSaving}
        keyboard={!isSaving}
        onCancel={closeDeleteConfirmation}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <AppButton
              type="default"
              size="middle"
              disabled={isSaving}
              onClick={closeDeleteConfirmation}
            >
              Giữ đặt phòng
            </AppButton>

            <AppButton
              type="primary"
              size="middle"
              danger
              loading={isSaving}
              disabled={isSaving}
              onClick={() => void deleteBooking()}
            >
              Xác nhận hủy
            </AppButton>
          </div>
        }
      >
        {bookingToDelete && (
          <p className="mb-0 mt-3 text-sm text-muted-foreground">
            Đơn{" "}
            <strong className="text-foreground">#{bookingToDelete.id}</strong>{" "}
            sẽ bị xóa khỏi danh sách chuyến đi sau khi bạn xác nhận hủy.
          </p>
        )}

        {deleteError && (
          <p role="alert" className="mb-0 mt-2 text-sm text-destructive">
            {deleteError}
          </p>
        )}
      </Modal>
    </>
  );
}
