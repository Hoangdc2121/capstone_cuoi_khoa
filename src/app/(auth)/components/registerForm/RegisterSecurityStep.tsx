import AppButton from "@/components/common/AppButton";
import FloatingInput from "@/components/common/FloatingInput";

import type { useRegisterForm } from "../../hooks/useRegisterForm";
import { Card, Descriptions } from "antd";

type RegisterSecurityStepProps = Pick<
  ReturnType<typeof useRegisterForm>,
  | "values"
  | "errors"
  | "pending"
  | "setFieldValue"
  | "validateField"
  | "previousStep"
>;

export default function RegisterSecurityStep({
  values,
  errors,
  pending,
  setFieldValue,
  validateField,
  previousStep,
}: RegisterSecurityStepProps) {
  return (
    <div className="space-y-4">
      <Card
        title="Thông tin tài khoản"
        size="small"
        className="rounded-xl! border-border! bg-card! mb-4!"
      >
        <Descriptions
          column={1}
          size="small"
          items={[
            {
              key: "name",
              label: "Họ và tên",
              children: <span className="wrap-anywhere">{values.name}</span>,
            },
            {
              key: "email",
              label: "Email",
              children: <span className="wrap-anywhere">{values.email}</span>,
            },
          ]}
        />

        <AppButton
          type="link"
          htmlType="button"
          onClick={previousStep}
          disabled={pending}
          className="font-semibold text-secondary! no-underline! transition-colors duration-200 hover:text-primary! hover:no-underline!"
          style={{ paddingInline: 0, height: 44, fontSize: 14 }}
        >
          <span className="animated-underline">Chỉnh sửa thông tin</span>
        </AppButton>
      </Card>

      <FloatingInput
        id="register-password"
        name="password"
        label="Mật khẩu"
        type="password"
        autoComplete="new-password"
        value={values.password}
        onChange={(event) => setFieldValue("password", event.target.value)}
        onBlur={() => validateField("password")}
        disabled={pending}
        error={errors.password}
      />

      <p className="text-xs leading-5 text-muted-foreground">
        Ít nhất 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt.
      </p>

      <FloatingInput
        id="register-confirm-password"
        name="confirmPassword"
        label="Xác nhận mật khẩu"
        type="password"
        autoComplete="new-password"
        value={values.confirmPassword}
        onChange={(event) =>
          setFieldValue("confirmPassword", event.target.value)
        }
        onBlur={() => validateField("confirmPassword")}
        disabled={pending}
        error={errors.confirmPassword}
      />
    </div>
  );
}
