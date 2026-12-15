import { Form, Input } from "antd";
import type { ChangeEvent } from "react";

import ManagedRoomCapacityFields from "./ManagedRoomCapacityFields";
import ManagedRoomDestinationField, {
  type RoomDestination,
} from "./ManagedRoomDestinationField";
import RoomFloatingField from "./RoomFloatingField";

export type { RoomDestination } from "./ManagedRoomDestinationField";

function RoomDescriptionField({
  id = "managed-room-description",
  value = "",
  onChange,
  disabled,
}: {
  id?: string;
  value?: string | null;
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  disabled: boolean;
}) {
  return (
    <div className="group relative">
      <Input.TextArea
        id={id}
        value={value ?? ""}
        onChange={onChange}
        disabled={disabled}
        autoSize={{ minRows: 3, maxRows: 6 }}
        className="rounded-xl! px-4! pt-7! pb-3! text-[16px]! [@media(pointer:fine)]:text-sm!"
      />

      <label
        htmlFor={id}
        className={`absolute start-4 transition-all duration-150 motion-reduce:transition-none ${
          value
            ? "top-2 text-xs text-muted-foreground"
            : "top-4 text-sm text-muted-foreground group-focus-within:top-2 group-focus-within:text-xs"
        } group-focus-within:text-primary`}
      >
        Mô tả
      </label>
    </div>
  );
}

export default function ManagedRoomDetailsFields({
  disabled,
  destinations,
}: {
  disabled: boolean;
  destinations: readonly RoomDestination[];
}) {
  return (
    <>
      <div className="grid gap-4">
        <Form.Item
          name="tenPhong"
          help=""
          initialValue=""
          className="mb-0!"
          rules={[
            {
              required: true,
              whitespace: true,
              message: "Vui lòng nhập tên phòng.",
            },
          ]}
        >
          <RoomFloatingField
            name="tenPhong"
            label="Tên phòng"
            disabled={disabled}
          />
        </Form.Item>

        <Form.Item name="moTa" className="mb-0!">
          <RoomDescriptionField disabled={disabled} />
        </Form.Item>

        <ManagedRoomDestinationField
          disabled={disabled}
          destinations={destinations}
        />
      </div>

      <ManagedRoomCapacityFields disabled={disabled} />
    </>
  );
}
