import { CalendarDays, Mail, Phone } from "lucide-react";

import type { UserProfileType } from "@/features/users/types/user.types";

type ProfileInfoFieldsProps = Pick<
  UserProfileType,
  "email" | "phone" | "birthday"
>;

function formatBirthday(value?: string | null) {
  const birthday = value?.trim();
  const match = birthday?.match(/^(\d{4})-(\d{2})-(\d{2})(?:T|$)/);

  return match
    ? `${match[3]}/${match[2]}/${match[1]}`
    : birthday || "Chưa cập nhật";
}

export default function ProfileInfoFields({
  email,
  phone,
  birthday,
}: ProfileInfoFieldsProps) {
  const fields = [
    {
      label: "Email",
      value: email.trim() || "Chưa cập nhật",
      icon: Mail,
    },
    {
      label: "Số điện thoại",
      value: phone?.trim() || "Chưa cập nhật",
      icon: Phone,
    },
    {
      label: "Ngày sinh",
      value: formatBirthday(birthday),
      icon: CalendarDays,
    },
  ];

  return (
    <dl className="m-0 mt-3 divide-y divide-border border-t border-border lg:mt-4">
      {fields.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex min-w-0 items-start gap-3 py-2.5 last:pb-0 lg:py-3"
        >
          <Icon
            size={17}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-primary"
          />

          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="m-0 mt-0.5 text-sm font-medium [overflow-wrap:anywhere] lg:mt-1">
              {value}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
