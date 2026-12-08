"use client";

import AppDatePicker from "@/components/common/AppDatePicker";

type ProfileBirthdayFieldProps = {
  value?: string;
  onChange?: (value: string) => void;
};

export default function ProfileBirthdayField({
  value,
  onChange,
}: ProfileBirthdayFieldProps) {
  return (
    <AppDatePicker
      mode="single"
      label="Ngày sinh"
      placeholder="Chọn ngày sinh"
      value={value}
      onChange={(date) => onChange?.(date)}
    />
  );
}
