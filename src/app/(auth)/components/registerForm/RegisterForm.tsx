"use client";

import Link from "next/link";

import AppButton from "@/components/common/AppButton";

import { useRegisterForm } from "../../hooks/useRegisterForm";
import RegisterInformationStep from "./RegisterInformationStep";
import RegisterSecurityStep from "./RegisterSecurityStep";
import { Steps } from "antd";

export default function RegisterForm() {
  const {
    step,
    values,
    errors,
    pending,
    setFieldValue,
    validateField,
    previousStep,
    handleSubmit,
  } = useRegisterForm();

  const isInformationStep = step === 1;

  return (
    <div className="w-full">
      <div role="group" aria-label="Các bước đăng ký">
        <Steps
          current={step - 1}
          size="small"
          responsive={false}
          items={[{ title: "Thông tin" }, { title: "Mật khẩu" }]}
        />
      </div>

      <form
        className="mt-4 space-y-4 sm:space-y-5"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={pending}
        aria-label="Đăng ký"
      >
        {isInformationStep ? (
          <RegisterInformationStep
            values={values}
            errors={errors}
            setFieldValue={setFieldValue}
            validateField={validateField}
          />
        ) : (
          <RegisterSecurityStep
            values={values}
            errors={errors}
            pending={pending}
            setFieldValue={setFieldValue}
            validateField={validateField}
            previousStep={previousStep}
          />
        )}

        {isInformationStep ? (
          <AppButton
            key="continue"
            htmlType="submit"
            block
            style={{ height: 48, borderRadius: 999 }}
          >
            Tiếp tục
          </AppButton>
        ) : (
          <AppButton
            key="create-account"
            htmlType="submit"
            loading={pending}
            block
            style={{ height: 48, borderRadius: 999 }}
          >
            Tạo tài khoản
          </AppButton>
        )}
      </form>

      <p className="mb-0 mt-4 text-center text-sm leading-6 text-muted-foreground">
        Đã có tài khoản?{" "}
        <Link
          href="/login"
          className="animated-underline font-semibold text-secondary! transition-colors duration-200 hover:text-primary!"
        >
          Đăng nhập
        </Link>
      </p>
    </div>
  );
}
