import { Empty, Form, Select } from "antd";

import type { DestinationType } from "@/features/destinations/types/destination.types";

export type RoomDestination = Pick<
  DestinationType,
  "id" | "tenViTri" | "tinhThanh"
>;

function normalizeSearch(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d");
}

type ManagedRoomDestinationFieldProps = {
  disabled: boolean;
  destinations: readonly RoomDestination[];
};

export default function ManagedRoomDestinationField({
  disabled,
  destinations,
}: ManagedRoomDestinationFieldProps) {
  const selectedDestinationId = Form.useWatch("maViTri");

  const destinationOptions = destinations.flatMap(
    ({ id, tenViTri, tinhThanh }) => {
      const label = [tenViTri, tinhThanh]
        .map((part) => part?.trim() ?? "")
        .filter((part) => part !== "" && part.toLowerCase() !== "string")
        .join(", ");

      if (!label && id !== selectedDestinationId) {
        return [];
      }

      return [
        {
          value: id,
          label: label || `Khu vực chưa có tên (#${id})`,
        },
      ];
    },
  );

  return (
    <Form.Item
      name="maViTri"
      label="Khu vực"
      className="mb-0!"
      rules={[{ required: true, message: "Vui lòng chọn khu vực." }]}
    >
      <Select<number, (typeof destinationOptions)[number]>
        showSearch={{
          filterOption: (input, option) =>
            normalizeSearch(option?.label ?? "").includes(
              normalizeSearch(input),
            ),
        }}
        size="large"
        placeholder="Tìm theo tên khu vực hoặc tỉnh thành"
        disabled={disabled}
        options={destinationOptions}
        notFoundContent={
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span className="text-xs text-muted-foreground">
                Không tìm thấy khu vực
              </span>
            }
            styles={{ image: { height: 24, marginBlockEnd: 4 } }}
            className="m-0! px-3 py-3"
          />
        }
        className="w-full"
      />
    </Form.Item>
  );
}
