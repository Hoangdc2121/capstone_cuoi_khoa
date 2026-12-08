"use client";

import { Empty, Popconfirm } from "antd";

import AppButton from "@/components/common/AppButton";
import type { RoomType } from "@/features/rooms/types/room.types";

import useManagedRooms from "../hooks/useManagedRooms";
import ManagedRoomCard from "./ManagedRoomCard";
import type { RoomDestination } from "./room-editor/ManagedRoomDetailsFields";
import ManagedRoomEditor from "./room-editor/ManagedRoomEditor";
import ManagedRoomToolbar from "./ManagedRoomToolbar";

type ManagedRoomGridProps = {
  rooms: readonly RoomType[];
  total: number;
  keyword?: string;
  destinations: readonly RoomDestination[];
};

export default function ManagedRoomGrid({
  rooms,
  total,
  keyword = "",
  destinations,
}: ManagedRoomGridProps) {
  const {
    form,
    editor,
    pending,
    imageFile,
    formError,
    listError,
    isSaving,
    isRetryingImage,
    searchRooms,
    openEditor,
    closeEditor,
    saveRoom,
    deleteRoom,
    setImageFile,
    setFormError,
  } = useManagedRooms();

  return (
    <>
      <ManagedRoomToolbar
        total={total}
        keyword={keyword}
        addDisabled={pending !== null}
        onSearch={searchRooms}
        onAddRoom={() => openEditor({ mode: "create" })}
      />

      {listError && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {listError}
        </p>
      )}

      {rooms.length > 0 ? (
        <ul className="m-0 mt-6 grid list-none grid-cols-1 items-start gap-x-6 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <ManagedRoomCard
              key={room.id}
              room={room}
              actions={
                <>
                  <AppButton
                    type="default"
                    size="middle"
                    disabled={pending !== null}
                    onClick={() => openEditor({ mode: "edit", room })}
                  >
                    Chỉnh sửa
                  </AppButton>

                  <Popconfirm
                    title={`Xóa phòng #${room.id}?`}
                    description={room.tenPhong}
                    okText="Xóa phòng"
                    cancelText="Hủy"
                    okButtonProps={{ danger: true }}
                    disabled={pending !== null}
                    onConfirm={() => deleteRoom(room.id)}
                  >
                    <AppButton
                      type="text"
                      size="middle"
                      danger
                      loading={pending === room.id}
                      disabled={pending !== null && pending !== room.id}
                    >
                      Xóa
                    </AppButton>
                  </Popconfirm>
                </>
              }
            />
          ))}
        </ul>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-sm text-muted-foreground">
              {keyword
                ? "Không tìm thấy phòng phù hợp."
                : "Chưa có phòng để hiển thị."}
            </span>
          }
          className="mx-0! mt-5! mb-0! rounded-2xl border border-border bg-card px-4 py-8"
        />
      )}

      <ManagedRoomEditor
        form={form}
        open={editor !== null}
        isEditing={editor?.mode === "edit"}
        isSaving={isSaving}
        isRetryingImage={isRetryingImage}
        imageFile={imageFile}
        formError={formError}
        destinations={destinations}
        onSave={saveRoom}
        onClose={closeEditor}
        onImageChange={setImageFile}
        onErrorChange={setFormError}
      />
    </>
  );
}
