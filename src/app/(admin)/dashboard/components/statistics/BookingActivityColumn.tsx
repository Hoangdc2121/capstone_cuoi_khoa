"use client";

import dynamic from "next/dynamic";

import {
  CHECK_IN,
  CHECK_OUT,
  type getBookingChartData,
} from "./getBookingChartData";
import { useBookingChartColors } from "./hooks/useBookingChartColors";
import { Spin } from "antd";

const CHART_HEIGHT = 240;

const Column = dynamic(
  () => import("@ant-design/charts").then((module) => module.Column),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-56 flex-col items-center justify-center gap-3"
      >
        <span aria-hidden="true">
          <Spin />
        </span>

        <span className="text-sm text-muted-foreground">Đang tải biểu đồ…</span>
      </div>
    ),
  },
);

type BookingActivityColumnProps = Pick<
  ReturnType<typeof getBookingChartData>,
  "points" | "isMonthView" | "formatXAxisLabel" | "maxCount"
>;

export default function BookingActivityColumn({
  points,
  isMonthView,
  formatXAxisLabel,
  maxCount,
}: BookingActivityColumnProps) {
  const { colors, chartTheme } = useBookingChartColors();

  return (
    <div aria-hidden="true" className="mt-4 min-w-0">
      {colors ? (
        <Column
          data={points}
          autoFit
          height={CHART_HEIGHT}
          xField="label"
          yField="count"
          colorField="kind"
          group
          legend={false}
          theme={chartTheme}
          scale={{
            color: { domain: [CHECK_IN, CHECK_OUT], range: colors },
            y: { domainMin: 0, domainMax: maxCount, nice: true },
          }}
          axis={{
            x: {
              title: false,
              labelFormatter: formatXAxisLabel,
              labelAutoRotate: !isMonthView,
              labelAutoHide: !isMonthView,
            },
            y: { title: false, grid: true },
          }}
          tooltip={{
            title: "label",
            items: [
              (point: (typeof points)[number]) => ({
                name: point.kind,
                value: `${point.count} lượt`,
              }),
            ],
          }}
          interaction={{ tooltip: { series: true } }}
        />
      ) : (
        <div style={{ height: CHART_HEIGHT }} />
      )}
    </div>
  );
}
