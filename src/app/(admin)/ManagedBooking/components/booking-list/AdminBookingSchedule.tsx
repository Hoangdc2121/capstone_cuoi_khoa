"use client";

import AppDatePicker from "@/components/common/AppDatePicker";

type AdminBookingScheduleProps = {
  date: string;
  checkInCount: number;
  checkOutCount: number;
  onDateChange: (date: string) => void;
};

export default function AdminBookingSchedule({
  date,
  checkInCount,
  checkOutCount,
  onDateChange,
}: AdminBookingScheduleProps) {
  return (
    <div className="grid min-w-0 gap-3 rounded-xl border border-border bg-muted/40 p-3 sm:flex sm:flex-wrap sm:items-end sm:justify-between">
      <div className="min-w-0 sm:w-56">
        <AppDatePicker
          mode="single"
          label="Ngày xem lịch"
          placeholder="Chọn ngày"
          value={date}
          className="w-full! min-w-0!"
          onChange={(value) => {
            if (value) onDateChange(value);
          }}
        />
      </div>

      <dl className="m-0 grid min-w-0 grid-cols-2 divide-x divide-border rounded-lg bg-card sm:min-w-52">
        <div className="min-w-0 px-3 py-2">
          <dt className="text-xs leading-5 text-muted-foreground">
            Nhận phòng
          </dt>
          <dd className="m-0 text-base leading-5 font-semibold tabular-nums text-foreground">
            {checkInCount}
          </dd>
        </div>

        <div className="min-w-0 px-3 py-2">
          <dt className="text-xs leading-5 text-muted-foreground">Trả phòng</dt>
          <dd className="m-0 text-base leading-5 font-semibold tabular-nums text-foreground">
            {checkOutCount}
          </dd>
        </div>
      </dl>
    </div>
  );
}
