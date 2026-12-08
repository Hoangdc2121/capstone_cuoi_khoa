"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

import type {
  ProfileEditValues,
  UserProfileType,
} from "@/features/users/types/user.types";
import { updateProfileSchema } from "@/validations/profile.schema";

const editableFields = ["name", "phone", "birthday"] as const;

type EditableField = (typeof editableFields)[number];
type FieldErrors = Partial<Record<EditableField, string>>;

function toDateInput(value?: string | null) {
  const date = value?.trim().slice(0, 10) ?? "";

  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
}

export default function useUpdateProfile(profile: UserProfileType) {
  const router = useRouter();
  const submitting = useRef(false);

  const [values, setValues] = useState<ProfileEditValues>(() => ({
    name: profile.name,
    email: profile.email,
    phone: profile.phone ?? "",
    birthday: toDateInput(profile.birthday),
  }));

  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function setFieldValue(field: EditableField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validateField(field: EditableField) {
    const result = updateProfileSchema.shape[field].safeParse(
      values[field] ?? "",
    );

    setErrors((current) => ({
      ...current,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting.current) return;

    setError("");

    const result = updateProfileSchema.safeParse({
      name: values.name,
      phone: values.phone ?? "",
      birthday: values.birthday ?? "",
    });

    if (!result.success) {
      const nextErrors: FieldErrors = {};

      for (const field of editableFields) {
        const issue = result.error.issues.find(({ path }) => path[0] === field);

        if (issue) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      return;
    }

    setErrors({});
    submitting.current = true;
    setSaving(true);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);

        setError(
          typeof body?.message === "string"
            ? body.message
            : "Không thể cập nhật hồ sơ. Vui lòng thử lại.",
        );
        return;
      }

      router.replace("/profile", { scroll: false });
      router.refresh();
    } catch {
      setError("Không kết nối được để lưu hồ sơ. Vui lòng thử lại.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return {
    values,
    errors,
    saving,
    error,
    setFieldValue,
    validateField,
    handleSubmit,
  };
}