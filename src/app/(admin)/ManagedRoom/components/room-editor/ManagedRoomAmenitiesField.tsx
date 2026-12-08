import { Checkbox, Form, Select } from "antd";

const amenityFields = [
  { name: "wifi", label: "Wi-Fi" },
  { name: "tivi", label: "Tivi" },
  { name: "dieuHoa", label: "Điều hòa" },
  { name: "bep", label: "Bếp" },
  { name: "mayGiat", label: "Máy giặt" },
  { name: "banUi", label: "Bàn ủi" },
  { name: "doXe", label: "Chỗ đỗ xe" },
  { name: "hoBoi", label: "Hồ bơi" },
] as const;

type AmenityName = (typeof amenityFields)[number]["name"];

const amenityOptions = amenityFields.map(({ name, label }) => ({
  value: name,
  label,
}));

export default function ManagedRoomAmenitiesField({
  disabled,
}: {
  disabled: boolean;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <label
        htmlFor="managed-room-amenities"
        className="block text-sm font-semibold text-foreground"
      >
        Tiện nghi
      </label>

      {amenityFields.map(({ name }) => (
        <Form.Item key={name} name={name} valuePropName="checked" hidden>
          <Checkbox />
        </Form.Item>
      ))}

      <Form.Item
        noStyle
        shouldUpdate={(previous, current) =>
          amenityFields.some(({ name }) => previous[name] !== current[name])
        }
      >
        {({ getFieldValue, setFieldsValue }) => (
          <Select<AmenityName[]>
            id="managed-room-amenities"
            mode="multiple"
            size="large"
            placeholder="Chọn tiện nghi"
            allowClear
            disabled={disabled}
            className="w-full"
            options={amenityOptions}
            value={amenityFields
              .filter(({ name }) => getFieldValue(name) === true)
              .map(({ name }) => name)}
            onChange={(selected) => {
              setFieldsValue(
                Object.fromEntries(
                  amenityFields.map(({ name }) => [
                    name,
                    selected.includes(name),
                  ]),
                ),
              );
            }}
          />
        )}
      </Form.Item>
    </div>
  );
}
