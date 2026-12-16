"use client";

import { Form, Select } from "antd";

import AppDatePicker from "@/components/common/AppDatePicker";
import FloatingInput from "@/components/common/FloatingInput";
import type { UserRole } from "@/features/users/types/user.types";

export type ManagedUserFormValues = {
  name: string;
  email: string;
  phone?: string;
  birthday?: string;
  gender?: "true" | "false";
  role: UserRole;
  password?: string;
};

type ManagedUserFormFieldsProps = {
  creating: boolean;
  disabled: boolean;
};

function BirthdayField({
  value = "",
  onChange,
  disabled,
}: {
  value?: string;
  onChange?: (value: string) => void;
  disabled: boolean;
}) {
  return (
    <AppDatePicker
      mode="single"
      size="sm"
      label="Ngày sinh"
      placeholder="Chọn ngày sinh"
      value={value}
      onChange={(date) => onChange?.(date)}
      disabled={disabled}
    />
  );
}

export default function ManagedUserFormFields({
  creating,
  disabled,
}: ManagedUserFormFieldsProps) {
  return (
    <div className="grid gap-x-4 sm:grid-cols-2">
      <Form.Item
        name="name"
        rules={[
          {
            required: true,
            whitespace: true,
            message: "Vui lòng nhập họ tên.",
          },
        ]}
      >
        <FloatingInput
          id="managed-user_name"
          name="name"
          label="Họ và tên"
          autoComplete="name"
          disabled={disabled}
        />
      </Form.Item>

      <Form.Item
        name="email"
        rules={[
          { required: true, message: "Vui lòng nhập email." },
          { type: "email", message: "Email không hợp lệ." },
        ]}
      >
        <FloatingInput
          id="managed-user_email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          disabled={disabled}
        />
      </Form.Item>

      <Form.Item name="phone">
        <FloatingInput
          id="managed-user_phone"
          name="phone"
          label="Số điện thoại"
          type="tel"
          autoComplete="tel"
          disabled={disabled}
        />
      </Form.Item>

      <Form.Item name="birthday">
        <BirthdayField disabled={disabled} />
      </Form.Item>

      <Form.Item name="gender" label="Giới tính">
        <Select<"true" | "false">
          allowClear
          placeholder="Chọn giới tính"
          options={[
            { value: "true", label: "Nam" },
            { value: "false", label: "Nữ" },
          ]}
        />
      </Form.Item>

      <Form.Item
        name="role"
        label="Vai trò"
        rules={[{ required: true, message: "Vui lòng chọn vai trò." }]}
      >
        <Select<UserRole>
          placeholder="Chọn vai trò"
          options={[
            { value: "USER", label: "Người dùng" },
            { value: "ADMIN", label: "Quản trị viên" },
          ]}
        />
      </Form.Item>

      {creating && (
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu." }]}
          className="sm:col-span-2"
        >
          <FloatingInput
            id="managed-user_password"
            name="password"
            label="Mật khẩu"
            type="password"
            autoComplete="new-password"
            disabled={disabled}
          />
        </Form.Item>
      )}
    </div>
  );
}
