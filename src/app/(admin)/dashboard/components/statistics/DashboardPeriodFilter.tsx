"use client";

import { ConfigProvider, Segmented } from "antd";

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
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "var(--font-be-vietnam-pro), sans-serif",
        },
        components: {
          Segmented: {
            trackBg: "var(--muted)",
            trackPadding: 4,
            itemColor: "var(--muted-foreground)",
            itemHoverBg: "var(--card)",
            itemHoverColor: "var(--foreground)",
            itemActiveBg: "var(--accent)",
            itemSelectedBg: "var(--accent)",
            itemSelectedColor: "var(--accent-foreground)",
          },
        },
      }}
    >
      <Segmented<Period>
        aria-label={ariaLabel}
        options={periodOptions}
        value={value}
        onChange={onChange}
        className="rounded-full! text-xs! font-medium [&_.ant-segmented-item]:rounded-full! [&_.ant-segmented-thumb]:rounded-full!"
      />
    </ConfigProvider>
  );
}
