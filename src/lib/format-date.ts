const vietnamTimeZone = "Asia/Ho_Chi_Minh";

const vietnamDateFormatter = new Intl.DateTimeFormat("vi-VN", {
  timeZone: vietnamTimeZone,
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const vietnamTimeFormatter = new Intl.DateTimeFormat("vi-VN", {
  timeZone: vietnamTimeZone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatDate(value?: string | null): string {
  const day = value?.slice(0, 10);

  if (!day || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return "—";

  const date = new Date(`${day}T00:00:00Z`);

  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
    return "—";
  }

  return day.split("-").reverse().join("/");
}

function parseTimestamp(value?: Date | string | null): Date | null {
  if (!value) return null;

  if (typeof value === "string" && !/(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) {
    return null;
  }

  const date = typeof value === "string" ? new Date(value) : value;

  return Number.isFinite(date.getTime()) ? date : null;
}

export function formatTime(value?: Date | string | null): string {
  const date = parseTimestamp(value);
  return date ? vietnamTimeFormatter.format(date) : "—";
}

export function formatDateTime(value?: Date | string | null): string {
  const date = parseTimestamp(value);

  return date
    ? `${vietnamDateFormatter.format(date)} ${vietnamTimeFormatter.format(date)}`
    : "—";
}

export function getVietnamToday(): string {
  const parts = vietnamDateFormatter.formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}