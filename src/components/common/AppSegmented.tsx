"use client";

import { ConfigProvider, Segmented } from "antd";

type AppSegmentedProps<Value extends string> = {
  ariaLabel: string;
  value: Value;
  options: { label: string; value: Value }[];
  onChange: (value: Value) => void;
  className?: string;
};

export default function AppSegmented<Value extends string>({
  ariaLabel,
  value,
  options,
  onChange,
  className = "",
}: AppSegmentedProps<Value>) {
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
      <Segmented<Value>
        aria-label={ariaLabel}
        options={options}
        value={value}
        onChange={onChange}
        className={`rounded-full! text-xs! font-medium [&_.ant-segmented-item]:rounded-full! [&_.ant-segmented-thumb]:rounded-full! ${className}`}
      />
    </ConfigProvider>
  );
}
