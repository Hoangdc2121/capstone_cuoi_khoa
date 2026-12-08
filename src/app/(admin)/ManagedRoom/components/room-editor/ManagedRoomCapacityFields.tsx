import { Form } from "antd";
import type { ChangeEvent } from "react";

import RoomFloatingField from "./RoomFloatingField";

const numberFields = [
  { name: "giaTien", label: "Giá mỗi đêm" },
  { name: "khach", label: "Số khách" },
  { name: "phongNgu", label: "Phòng ngủ" },
  { name: "giuong", label: "Giường" },
  { name: "phongTam", label: "Phòng tắm" },
] as const;

export default function ManagedRoomCapacityFields({
  disabled,
}: {
  disabled: boolean;
}) {
  return (
    <section aria-labelledby="room-capacity-title" className="min-w-0">
      <h3
        id="room-capacity-title"
        className="mb-3! mt-0! text-sm! font-semibold! text-foreground!"
      >
        Sức chứa và giá
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {numberFields.map(({ name, label }) => (
          <Form.Item
            key={name}
            name={name}
            help=""
            className="mb-0! min-w-0"
            getValueFromEvent={(event: ChangeEvent<HTMLInputElement>) => {
              const value = event.currentTarget.valueAsNumber;

              if (!Number.isFinite(value)) {
                return undefined;
              }

              return Math.max(1, value);
            }}
            rules={[
              {
                required: true,
                type: "integer",
                min: 1,
                message: `${label} phải là số nguyên từ 1 trở lên.`,
              },
            ]}
          >
            <RoomFloatingField
              name={name}
              label={label}
              type="number"
              disabled={disabled}
            />
          </Form.Item>
        ))}
      </div>
    </section>
  );
}
