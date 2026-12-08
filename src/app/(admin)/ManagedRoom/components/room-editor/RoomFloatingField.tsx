import { Form } from "antd";
import type { ChangeEvent, FocusEvent } from "react";

import FloatingInput from "@/components/common/FloatingInput";

import type { RoomFormValues } from "./ManagedRoomEditor";

type RoomFloatingFieldProps = {
  id?: string;
  name: keyof RoomFormValues;
  label: string;
  value?: string | number;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  disabled: boolean;
  type?: "text" | "number";
};

export default function RoomFloatingField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  disabled,
  type = "text",
}: RoomFloatingFieldProps) {
  const { errors } = Form.Item.useStatus();
  const error = errors[0];

  return (
    <FloatingInput
      id={id ?? `room-${name}`}
      name={name}
      label={label}
      type={type}
      autoComplete="off"
      value={value == null ? "" : String(value)}
      onChange={(event) => onChange?.(event)}
      onBlur={onBlur}
      disabled={disabled}
      error={typeof error === "string" ? error : undefined}
    />
  );
}
