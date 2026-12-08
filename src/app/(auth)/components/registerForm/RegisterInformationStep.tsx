import AppDatePicker from "@/components/common/AppDatePicker";
import FloatingInput from "@/components/common/FloatingInput";

import type { useRegisterForm } from "../../hooks/useRegisterForm";

type RegisterInformationStepProps = Pick<
  ReturnType<typeof useRegisterForm>,
  "values" | "errors" | "setFieldValue" | "validateField"
>;

const genderOptions = [
  { label: "Nam", value: true },
  { label: "Nữ", value: false },
];

export default function RegisterInformationStep({
  values,
  errors,
  setFieldValue,
  validateField,
}: RegisterInformationStepProps) {
  return (
    <div className="space-y-4">
      <FloatingInput
        id="register-name"
        name="name"
        label="Họ và tên"
        autoComplete="name"
        value={values.name}
        onChange={(event) => setFieldValue("name", event.target.value)}
        onBlur={() => validateField("name")}
        error={errors.name}
      />

      <FloatingInput
        id="register-email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={(event) => setFieldValue("email", event.target.value)}
        onBlur={() => validateField("email")}
        error={errors.email}
      />

      <FloatingInput
        id="register-phone"
        name="phone"
        label="Số điện thoại"
        type="tel"
        autoComplete="tel"
        value={values.phone}
        onChange={(event) => setFieldValue("phone", event.target.value)}
        onBlur={() => validateField("phone")}
        error={errors.phone}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0">
          <AppDatePicker
            label="Ngày sinh"
            placeholder="Chọn ngày sinh"
            value={values.birthday}
            onChange={(value) => setFieldValue("birthday", value)}
            error={errors.birthday}
          />

          {errors.birthday && (
            <p
              id="register-birthday-error"
              role="alert"
              className="mt-2 text-xs text-destructive"
            >
              {errors.birthday}
            </p>
          )}
        </div>

        <fieldset
          className="min-w-0"
          aria-describedby={errors.gender ? "register-gender-error" : undefined}
        >
          <legend className="mb-2 text-sm font-medium">Giới tính</legend>

          <div className="grid grid-cols-2 gap-3">
            {genderOptions.map(({ label, value }) => (
              <label
                key={label}
                className={`flex h-10 min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm transition-colors focus-within:ring-2 focus-within:ring-ring/40 ${
                  values.gender === value
                    ? "border-primary bg-primary/15 text-foreground"
                    : errors.gender
                      ? "border-destructive bg-card"
                      : "border-input bg-card hover:border-ring"
                }`}
              >
                <input
                  type="radio"
                  name="gender"
                  value={String(value)}
                  checked={values.gender === value}
                  onChange={() => setFieldValue("gender", value)}
                  aria-invalid={Boolean(errors.gender)}
                  className="size-4 accent-primary"
                />
                {label}
              </label>
            ))}
          </div>

          {errors.gender && (
            <p
              id="register-gender-error"
              role="alert"
              className="mt-2 text-xs text-destructive"
            >
              {errors.gender}
            </p>
          )}
        </fieldset>
      </div>
    </div>
  );
}
