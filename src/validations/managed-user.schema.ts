import { z } from "zod";

export const updateManagedUserSchema = z.object({
  name: z.string().trim().min(1, "Vui lòng nhập họ tên."),
  email: z.string().trim().pipe(z.email("Email không hợp lệ.")),
  phone: z.string().trim().nullish(),
  birthday: z.string().trim().nullish(),
  gender: z.boolean().nullish(),
  role: z.enum(["ADMIN", "USER"]),
});

export const createManagedUserSchema = updateManagedUserSchema.extend({
  password: z.string().min(1, "Vui lòng nhập mật khẩu."),
});