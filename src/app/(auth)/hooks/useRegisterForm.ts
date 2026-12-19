"use client";

import { useRef, useState, type SubmitEvent } from "react";
import type { ZodError } from "zod";

import { useAppNavigation } from "@/components/common/AppNavigation";
import type { ApiError, ApiSuccess } from "@/lib/api-response";
import { notifyError, notifySuccess } from "@/utils/notification";
import {
  type SignUpFormValues,
  signUpInfoSchema,
  signUpSchema,
} from "@/validations/auth.schema";

// Giữ undefined khi chưa chọn giới tính để Zod báo lỗi lúc gửi form.
type RegisterValues = Omit<SignUpFormValues, "gender"> & {
  gender: boolean | undefined;
};

type FieldErrors = Partial<Record<keyof RegisterValues, string>>;

type RegisterResult = ApiSuccess<null> | ApiError;

const initialValues: RegisterValues = {
  name: "",
  email: "",
  phone: "",
  birthday: "",
  gender: undefined,
  password: "",
  confirmPassword: "",
};

function getFieldErrors(issues: ZodError["issues"]): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const issue of issues) {
    const field = issue.path[0];

    if (
      typeof field === "string" &&
      Object.prototype.hasOwnProperty.call(initialValues, field)
    ) {
      const key = field as keyof RegisterValues;
      fieldErrors[key] ??= issue.message;
    }
  }

  return fieldErrors;
}

export function useRegisterForm() {
  const navigate = useAppNavigation();
  const submitting = useRef(false);

  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<RegisterValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);

  function setFieldValue<K extends keyof RegisterValues>(
    field: K,
    value: RegisterValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validateField(field: keyof RegisterValues) {
    const result = signUpSchema.safeParse(values);

    const message = result.success
      ? undefined
      : result.error.issues.find((issue) => issue.path[0] === field)?.message;

    setErrors((current) => ({
      ...current,
      [field]: message,
    }));
  }

  function nextStep() {
    if (submitting.current) return;

    const result = signUpInfoSchema.safeParse(values);

    if (!result.success) {
      setErrors(getFieldErrors(result.error.issues));
      return;
    }

    setErrors({});
    setStep(2);
  }

  function previousStep() {
    if (submitting.current) return;

    setErrors({});
    setStep(1);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting.current) return;

    // Nhấn Enter ở bước 1 chỉ chuyển bước.
    if (step === 1) {
      nextStep();
      return;
    }

    const result = signUpSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = getFieldErrors(result.error.issues);
      setErrors(fieldErrors);

      // Quay lại bước 1 nếu thông tin ở bước đó chưa hợp lệ.
      if (
        fieldErrors.name ||
        fieldErrors.email ||
        fieldErrors.phone ||
        fieldErrors.birthday ||
        fieldErrors.gender
      ) {
        setStep(1);
      }

      return;
    }

    setErrors({});
    submitting.current = true;
    setPending(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result.data),
      });

      const body: RegisterResult = await response.json();

      if (!body.success) {
        notifyError(body.error.message);
        return;
      }

      if (!response.ok) {
        notifyError("Không thể đăng ký, vui lòng thử lại.");
        return;
      }

      notifySuccess(body.message ?? "Đăng ký thành công!");
      navigate("/login", { replace: true });
    } catch {
      notifyError("Không thể kết nối, vui lòng thử lại.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return {
    step,
    values,
    errors,
    pending,
    setFieldValue,
    validateField,
    nextStep,
    previousStep,
    handleSubmit,
  };
}