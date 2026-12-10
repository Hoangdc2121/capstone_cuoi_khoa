import AppDatePicker, {
  type DateRangeValue,
} from "@/components/common/AppDatePicker";

type BookingDateRangeFieldProps = {
  value?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
  bookedRanges: readonly DateRangeValue[] | undefined;
  saving: boolean;
  editing: boolean;
};

export default function BookingDateRangeField({
  value,
  onChange,
  bookedRanges,
  saving,
  editing,
}: BookingDateRangeFieldProps) {
  return (
    <AppDatePicker
      mode="range"
      label="Ngày nhận – trả phòng"
      placeholder={
        bookedRanges === undefined ? "Chọn phòng trước" : "Chọn ngày lưu trú"
      }
      value={value ?? { checkIn: "", checkOut: "" }}
      onChange={(dates) => onChange?.(dates)}
      disablePastDates={!editing}
      bookedRanges={bookedRanges}
      disabled={saving || bookedRanges === undefined}
      className="w-full! min-w-0!"
    />
  );
}
