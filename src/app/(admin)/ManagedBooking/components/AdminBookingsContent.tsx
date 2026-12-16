"use client";

import { Alert } from "antd";

import AppButton from "@/components/common/AppButton";
import AppSegmented from "@/components/common/AppSegmented";
import AppSkeleton from "@/components/common/AppSkeleton";
import Reveal from "@/components/common/Reveal";
import useScrollReveal from "@/hooks/useScrollReveal";

import type useAdminBookings from "../hooks/useAdminBookings";
import type {
  AdminBookingsContentProps,
  AdminBookingView,
} from "../types/adminBooking.types";
import AdminBookingDetailsDrawer from "./booking-dialogs/AdminBookingDetailsDrawer";
import AdminBookingEditor from "./booking-dialogs/AdminBookingEditor";
import AdminBookingSchedule from "./booking-list/AdminBookingSchedule";
import AdminBookingTable from "./booking-list/AdminBookingTable";
import AdminBookingToolbar from "./booking-list/AdminBookingToolbar";
import AdminBookingsSkeleton from "../skeleton/AdminBookingsSkeleton";

type ContentProps = AdminBookingsContentProps & {
  bookingState: ReturnType<typeof useAdminBookings>;
};

const viewOptions: { label: string; value: AdminBookingView }[] = [
  { label: "Tất cả", value: "all" },
  { label: "Sắp tới", value: "upcoming" },
  { label: "Lịch", value: "schedule" },
];

export default function AdminBookingsContent({
  rooms,
  guests,
  optionsUnavailable,
  bookingState,
}: ContentProps) {
  const { ref: bookingResultsRef, visible: bookingResultsVisible } =
    useScrollReveal<HTMLDivElement>({
      threshold: 0,
      rootMargin: "0px 0px -16px 0px",
      once: true,
    });

  const {
    view,
    query,
    page,
    pageSize,
    total,
    visibleBookings,
    loading,
    loadError,
    scheduleDate,
    checkInCount,
    checkOutCount,
    addDisabled,
    selectedBooking,
    editor,
    editingBooking,
    busy,
    saving,
    deleting,
    formError,
    deleteError,
    changeView,
    changeQuery,
    changeDate,
    changePage,
    retry,
    openDetails,
    closeDetails,
    openCreateEditor,
    openEditEditor,
    closeEditor,
    handleSave,
    handleDelete,
  } = bookingState;

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-5">
      <AdminBookingToolbar
        query={query}
        total={total}
        addDisabled={addDisabled}
        onAdd={openCreateEditor}
        onQueryChange={changeQuery}
      />

      {optionsUnavailable && (
        <Alert
          type="warning"
          showIcon
          title="Chưa tải đủ danh sách phòng hoặc khách để thêm và sửa đơn."
        />
      )}

      <section
        aria-label="Danh sách và lịch đặt phòng"
        className="grid min-w-0 grid-cols-1 gap-3 text-foreground lg:gap-4 lg:rounded-2xl lg:border lg:border-border lg:bg-card lg:p-5 lg:text-card-foreground"
      >
        <AppSegmented<AdminBookingView>
          ariaLabel="Chế độ xem đặt phòng"
          options={viewOptions}
          value={view}
          onChange={changeView}
          className="w-full max-w-full max-lg:[&_.ant-segmented-group]:w-full max-lg:[&_.ant-segmented-item]:flex-1 lg:w-fit"
        />

        {scheduleDate && (
          <AdminBookingSchedule
            date={scheduleDate}
            checkInCount={checkInCount}
            checkOutCount={checkOutCount}
            onDateChange={changeDate}
          />
        )}

        <div ref={bookingResultsRef} className="min-w-0">
          {loading ? (
            <div role="status">
              <span className="sr-only">Đang tải danh sách đặt phòng…</span>
              <AdminBookingsSkeleton resultsOnly />
            </div>
          ) : loadError ? (
            <div className="grid min-w-0 justify-items-start gap-3">
              <Alert
                type="error"
                showIcon
                title={loadError}
                className="w-full"
              />
              <AppButton type="default" htmlType="button" onClick={retry}>
                Thử lại
              </AppButton>
            </div>
          ) : (
            <Reveal
              animation="up"
              visible={bookingResultsVisible}
              duration={0.35}
              from={{ opacity: 0, y: 12 }}
            >
              <AdminBookingTable
                bookings={visibleBookings}
                total={total}
                {...(scheduleDate !== undefined ? { scheduleDate } : {})}
                page={page}
                pageSize={pageSize}
                onPageChange={changePage}
                onDetails={openDetails}
              />
            </Reveal>
          )}
        </div>
      </section>

      <AdminBookingDetailsDrawer
        booking={selectedBooking}
        busy={busy}
        deleting={deleting}
        editDisabled={optionsUnavailable}
        error={deleteError}
        onClose={closeDetails}
        onEdit={openEditEditor}
        onDelete={handleDelete}
      />

      {editor && (
        <AdminBookingEditor
          key={editingBooking ? `edit-${editingBooking.id}` : "create"}
          booking={editingBooking}
          rooms={rooms}
          guests={guests}
          saving={saving}
          error={formError}
          onClose={closeEditor}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
