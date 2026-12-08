"use client";

import { Form } from "antd";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import type { RoomType } from "@/features/rooms/types/room.types";
import { notifySuccess } from "@/utils/notification";

import type { RoomFormValues } from "../components/room-editor/ManagedRoomEditor";

const MANAGED_ROOMS_PATH = "/ManagedRoom";

type RoomEditor = { mode: "create" } | { mode: "edit"; room: RoomType };

async function mutateRoom(url: string, options: RequestInit) {
  const response = await fetch(url, options);

  if (response.status === 204) return null;

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success !== true) {
    throw new Error(
      typeof result?.error?.message === "string"
        ? result.error.message
        : "Thao tác thất bại. Vui lòng thử lại.",
    );
  }

  return result;
}

export default function useManagedRooms() {
  const router = useRouter();
  const [form] = Form.useForm<RoomFormValues>();
  const pendingRef = useRef(false);

  const [editor, setEditor] = useState<RoomEditor | null>(null);
  const [pending, setPending] = useState<"save" | number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [savedRoomId, setSavedRoomId] = useState<number | null>(null);
  const [formError, setFormError] = useState("");
  const [listError, setListError] = useState("");

  const isSaving = pending === "save";
  const isRetryingImage = savedRoomId !== null;

  function searchRooms(value: string) {
    const query = value.trim();

    if (!query) {
      router.push(MANAGED_ROOMS_PATH);
      return;
    }

    const params = new URLSearchParams({ q: query });
    router.push(`${MANAGED_ROOMS_PATH}?${params.toString()}`);
  }

  function openEditor(nextEditor: RoomEditor) {
    if (pendingRef.current) return;

    form.resetFields();
    setImageFile(null);
    setSavedRoomId(null);
    setFormError("");
    setListError("");

    if (nextEditor.mode === "edit") {
      const { room } = nextEditor;

      form.setFieldsValue({
        ...room,
        banUi: room.banUi === true || room.banLa === true,
      });
    }

    setEditor(nextEditor);
  }

  function closeEditor() {
    if (pendingRef.current) return;

    setEditor(null);
    setImageFile(null);
  }

  async function saveRoom(values?: RoomFormValues) {
    if (!editor || pendingRef.current) return;
    if (savedRoomId === null && !values) return;

    if (savedRoomId !== null && !imageFile) {
      setFormError("Vui lòng chọn ảnh để tải lại.");
      return;
    }

    pendingRef.current = true;
    setPending("save");
    setFormError("");

    const isEditing = editor.mode === "edit";
    let roomId = savedRoomId;

    try {
      if (roomId === null && values) {
        const payload = {
          ...values,
          tenPhong: values.tenPhong.trim(),
          moTa: values.moTa?.trim() ?? "",
          hinhAnh: isEditing ? (editor.room.hinhAnh ?? "") : "",
          wifi: values.wifi === true,
          tivi: values.tivi === true,
          dieuHoa: values.dieuHoa === true,
          bep: values.bep === true,
          mayGiat: values.mayGiat === true,
          banUi: values.banUi === true,
          banLa: values.banUi === true,
          doXe: values.doXe === true,
          hoBoi: values.hoBoi === true,
        };

        const result = await mutateRoom(
          isEditing ? `/api/rooms/${editor.room.id}` : "/api/rooms",
          {
            method: isEditing ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          },
        );

        if (imageFile) {
          const id = isEditing ? editor.room.id : result?.data?.id;

          if (typeof id !== "number" || !Number.isSafeInteger(id) || id < 1) {
            setEditor(null);
            setListError(
              "Đã thêm phòng, nhưng API chưa trả mã phòng để tải ảnh. Mở Chỉnh sửa phòng vừa tạo để thêm ảnh.",
            );
            router.refresh();
            return;
          }

          roomId = id;
          setSavedRoomId(id);
        }
      }

      if (roomId !== null && imageFile) {
        const formData = new FormData();
        formData.append("formFile", imageFile);

        await mutateRoom(`/api/rooms/${roomId}/image`, {
          method: "POST",
          body: formData,
        });
      }

      setEditor(null);
      setSavedRoomId(null);
      setImageFile(null);
      notifySuccess(isEditing ? "Đã cập nhật phòng." : "Đã thêm phòng.");

      if (!isEditing) {
        router.replace(`${MANAGED_ROOMS_PATH}?page=1`);
      }

      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Vui lòng thử lại.";

      if (roomId !== null) {
        setFormError(`Thông tin phòng đã lưu. Tải ảnh thất bại. ${message}`);
        router.refresh();
      } else {
        setFormError(message);
      }
    } finally {
      pendingRef.current = false;
      setPending(null);
    }
  }

  async function deleteRoom(roomId: number) {
    if (pendingRef.current) return;

    pendingRef.current = true;
    setPending(roomId);
    setListError("");

    try {
      await mutateRoom(`/api/rooms/${roomId}`, { method: "DELETE" });
      notifySuccess("Đã xóa phòng.");
      router.refresh();
    } catch (error) {
      setListError(
        error instanceof Error ? error.message : "Không thể xóa phòng.",
      );
    } finally {
      pendingRef.current = false;
      setPending(null);
    }
  }

  return {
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
  };
}