"use client";

import AppSegmented from "@/components/common/AppSegmented";

export type Period = "week" | "month" | "year";

type DashboardPeriodFilterProps = {
  value: Period;
  onChange: (period: Period) => void;
  ariaLabel: string;
};

const periodOptions: { label: string; value: Period }[] = [
  { label: "Tuần", value: "week" },
  { label: "Tháng", value: "month" },
  { label: "Năm", value: "year" },
];

export default function DashboardPeriodFilter({
  value,
  onChange,
  ariaLabel,
}: DashboardPeriodFilterProps) {
  return (
    <AppSegmented<Period>
      ariaLabel={ariaLabel}
      options={periodOptions}
      value={value}
      onChange={onChange}
    />
  );
}
