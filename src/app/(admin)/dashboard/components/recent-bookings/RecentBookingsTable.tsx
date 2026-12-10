import { ConfigProvider, Table, type TableProps } from "antd";
import { ChevronRight } from "lucide-react";

import AppButton from "@/components/common/AppButton";
import { formatDate } from "@/lib/format-date";

import BookingDetails from "./BookingDetails";
import RoomThumbnail from "./RoomThumbnail";
import type {
  Booking,
  BookingPreviewProps,
} from "./types/recentBookings.types";

const columns: TableProps<Booking>["columns"] = [
  {
    title: "Khách đặt",
    dataIndex: "guestName",
    ellipsis: true,
  },
  {
    title: "Mã đơn",
    dataIndex: "id",
    width: 100,
    render: (id: Booking["id"]) => (
      <span className="whitespace-nowrap tabular-nums text-muted-foreground">
        #{id}
      </span>
    ),
  },
  {
    title: "Phòng",
    key: "room",
    width: "36%",
    render: (_, { roomName, roomImage }) => (
      <div className="flex min-w-0 items-center gap-2.5">
        <RoomThumbnail image={roomImage} />
        <span
          title={roomName}
          className="line-clamp-2 min-w-0 leading-snug [overflow-wrap:anywhere]"
        >
          {roomName}
        </span>
      </div>
    ),
  },
  {
    title: "Ngày nhận",
    dataIndex: "checkIn",
    width: 112,
    render: (date: string) => (
      <time dateTime={date} className="whitespace-nowrap tabular-nums">
        {formatDate(date)}
      </time>
    ),
  },
  {
    title: "Ngày trả",
    dataIndex: "checkOut",
    width: 112,
    render: (date: string) => (
      <time dateTime={date} className="whitespace-nowrap tabular-nums">
        {formatDate(date)}
      </time>
    ),
  },
  Table.EXPAND_COLUMN,
];

export default function RecentBookingsTable({
  bookings,
  openBookingId,
  onToggleBooking,
}: BookingPreviewProps) {
  return (
    <div className="mt-4 hidden lg:block">
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "var(--font-be-vietnam-pro), sans-serif",
            colorBgContainer: "var(--card)",
            colorText: "var(--card-foreground)",
          },
          components: {
            Table: {
              headerBg: "var(--muted)",
              headerColor: "var(--muted-foreground)",
              borderColor: "var(--border)",
              rowHoverBg: "var(--muted)",
              rowExpandedBg: "var(--card)",
            },
          },
        }}
      >
        <Table<Booking>
          rowKey="id"
          rowClassName="table-rounded-row"
          columns={columns}
          dataSource={bookings}
          pagination={false}
          scroll={{ x: 800 }}
          size="small"
          expandable={{
            columnTitle: "Thao tác",
            columnWidth: 108,
            expandedRowKeys: openBookingId === null ? [] : [openBookingId],
            onExpand: (_, booking) => onToggleBooking(booking.id),
            expandedRowRender: (booking) => (
              <BookingDetails booking={booking} />
            ),
            expandIcon: ({ expanded, onExpand, record }) => (
              <AppButton
                type="text"
                htmlType="button"
                aria-expanded={expanded}
                aria-label={`${expanded ? "Thu gọn" : "Xem chi tiết"} đơn #${record.id}`}
                onClick={(event) => onExpand(record, event)}
                className="inline-flex! h-auto! items-center! gap-1! rounded-md! px-1.5! py-1! text-xs! font-medium whitespace-nowrap text-accent-foreground! hover:text-primary! focus-visible:outline-2 focus-visible:outline-ring"
              >
                {expanded ? "Thu gọn" : "Chi tiết"}
                <ChevronRight
                  aria-hidden="true"
                  className={`size-3.5 shrink-0 transition-transform ${
                    expanded ? "rotate-90" : ""
                  }`}
                />
              </AppButton>
            ),
          }}
        />
      </ConfigProvider>
    </div>
  );
}
