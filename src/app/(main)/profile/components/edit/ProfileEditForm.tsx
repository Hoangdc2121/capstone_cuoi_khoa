"use client";

import AppButton from "@/components/common/AppButton";
import AppDatePicker from "@/components/common/AppDatePicker";
import FloatingInput from "@/components/common/FloatingInput";
import type { UserProfileType } from "@/features/users/types/user.types";

import useUpdateProfile from "./hooks/useUpdateProfile";

type ProfileEditFormProps = {
  profile: UserProfileType;
};

export default function ProfileEditForm({ profile }: ProfileEditFormProps) {
  const {
    values,
    errors,
    saving,
    error,
    setFieldValue,
    validateField,
    handleSubmit,
  } = useUpdateProfile(profile);

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={saving}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatingInput
          id="profile-edit-name"
          name="name"
          label="Họ và tên"
          autoComplete="name"
          value={values.name}
          onChange={(event) => setFieldValue("name", event.target.value)}
          onBlur={() => validateField("name")}
          error={errors.name}
        />

        <FloatingInput
          id="profile-edit-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          readOnly
        />

        <FloatingInput
          id="profile-edit-phone"
          name="phone"
          label="Số điện thoại"
          type="tel"
          autoComplete="tel"
          value={values.phone ?? ""}
          onChange={(event) => setFieldValue("phone", event.target.value)}
          onBlur={() => validateField("phone")}
          error={errors.phone}
        />

        <div className="min-w-0">
          <AppDatePicker
            mode="single"
            label="Ngày sinh"
            placeholder="Chọn ngày sinh"
            value={values.birthday ?? ""}
            onChange={(value) => setFieldValue("birthday", value)}
            error={errors.birthday}
          />

          {errors.birthday && (
            <p role="alert" className="mt-2 text-xs text-destructive">
              {errors.birthday}
            </p>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}

      <AppButton
        htmlType="submit"
        loading={saving}
        disabled={saving}
        className="mt-4"
      >
        Lưu thay đổi
      </AppButton>
    </form>
  );
}
