"use client";

import { Tabs } from "antd";
import type { ReactNode } from "react";

const tabs = [
  { id: "overview", label: "Tổng quan" },
  { id: "amenities", label: "Tiện nghi" },
  { id: "policies", label: "Chính sách" },
] as const;

export type RoomDetailTab = (typeof tabs)[number]["id"];

type RoomDetailTabsProps = {
  activeTab: RoomDetailTab;
  onChange: (tab: RoomDetailTab) => void;
  panels: Record<RoomDetailTab, ReactNode>;
};

export default function RoomDetailTabs({
  activeTab,
  onChange,
  panels,
}: RoomDetailTabsProps) {
  return (
    <div role="group" aria-label="Thông tin chỗ ở" className="min-w-0">
      <Tabs
        type="line"
        activeKey={activeTab}
        tabBarGutter={0}
        tabBarStyle={{ marginBottom: 24 }}
        className="[&_.ant-tabs-ink-bar]:hidden! [&_.ant-tabs-tab]:p-0!"
        items={tabs.map(({ id, label }) => {
          const active = activeTab === id;

          return {
            key: id,
            label: (
              <span
                className={[
                  "group inline-flex px-5 py-4 text-sm font-semibold sm:px-6",
                  active
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary",
                ].join(" ")}
              >
                <span
                  className={[
                    "animated-underline pb-1 group-hover:after:scale-x-100",
                    active ? "after:scale-x-100!" : "",
                  ].join(" ")}
                >
                  {label}
                </span>
              </span>
            ),
            children: panels[id],
            forceRender: true,
          };
        })}
        onChange={(key) => {
          const tab = tabs.find(({ id }) => id === key);

          if (tab) {
            onChange(tab.id);
          }
        }}
      />
    </div>
  );
}
