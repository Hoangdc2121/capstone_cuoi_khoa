import { z } from "zod";

import requireAdminSession from "@/app/(admin)/server/requireAdminSession";
import { UserService } from "@/features/users/services/user.service";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";
import { createManagedUserSchema } from "@/validations/managed-user.schema";

const querySchema = z.object({
  pageIndex: z.coerce.number().int().positive(),
  pageSize: z.coerce.number().int().positive(),
  keyword: z.string().trim(),
  role: z.enum(["ADMIN", "USER"]).optional(),
});

const userSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  email: z.string(),
  phone: z.string().nullish(),
  birthday: z.string().nullish(),
  avatar: z.string().nullish(),
  gender: z.boolean().nullish(),
  role: z.enum(["ADMIN", "USER"]).nullish().catch(null),
});

const userListSchema = z.array(userSchema);

const upstreamPageSchema = z.object({
  data: userListSchema,
  totalRow: z.number().int().nonnegative(),
});

const listResponseOptions = {
  headers: { "Cache-Control": "private, no-store" },
};

const listErrorOptions = {
  errorCode: "MANAGED_USERS_FETCH_FAILED",
  errorMessage: "Không thể tải danh sách người dùng. Vui lòng thử lại.",
};

export async function GET(request: Request) {
  return handleApiRoute(async () => {
    const auth = await requireAdminSession();

    if (!auth.ok) {
      return Fail(auth.code, auth.message, auth.status);
    }

    const { searchParams } = new URL(request.url);
    const query = querySchema.safeParse({
      pageIndex: searchParams.get("pageIndex") ?? "1",
      pageSize: searchParams.get("pageSize") ?? "10",
      keyword: searchParams.get("keyword") ?? "",
      role: searchParams.get("role") ?? undefined,
    });

    if (!query.success) {
      return Fail(
        "INVALID_QUERY",
        "Tham số phân trang hoặc vai trò không hợp lệ.",
        400,
      );
    }

    const { pageIndex, pageSize, keyword, role } = query.data;

    if (role) {
      const response = await UserService.getAll().catch(() => null);

      if (response?.statusCode !== 200) {
        return Fail(
          listErrorOptions.errorCode,
          listErrorOptions.errorMessage,
          502,
        );
      }

      const users = userListSchema.safeParse(response.content);

      if (!users.success) {
        return Fail(
          "INVALID_RESPONSE",
          "Dữ liệu danh sách người dùng không hợp lệ.",
          502,
        );
      }

      const searchTerm = keyword.toLocaleLowerCase("vi");

      const matchingUsers = users.data.filter(
        (user) =>
          user.role === role &&
          (!searchTerm ||
            [user.name, user.email, user.phone ?? ""].some((value) =>
              value.toLocaleLowerCase("vi").includes(searchTerm),
            )),
      );

      const start = (pageIndex - 1) * pageSize;

      return Ok(
        {
          items: matchingUsers.slice(start, start + pageSize),
          total: matchingUsers.length,
        },
        listResponseOptions,
      );
    }

    const response = await UserService.getPaginatedUsers({
      pageIndex,
      pageSize,
      keyword,
    }).catch(() => null);

    if (response?.statusCode !== 200) {
      return Fail(
        listErrorOptions.errorCode,
        listErrorOptions.errorMessage,
        502,
      );
    }

    const page = upstreamPageSchema.safeParse(response.content);

    if (!page.success) {
      return Fail(
        "INVALID_RESPONSE",
        "Dữ liệu phân trang người dùng không hợp lệ.",
        502,
      );
    }

    return Ok(
      {
        items: page.data.data,
        total: page.data.totalRow,
      },
      listResponseOptions,
    );
  }, listErrorOptions);
}

export async function POST(request: Request) {
  return handleApiRoute(
    async () => {
      const auth = await requireAdminSession();

      if (!auth.ok) {
        return Fail(auth.code, auth.message, auth.status);
      }

      let payload: unknown;

      try {
        payload = await request.json();
      } catch (error) {
        if (error instanceof SyntaxError) {
          return Fail("INVALID_JSON", "Dữ liệu JSON không hợp lệ.", 400);
        }

        throw error;
      }

      const result = createManagedUserSchema.safeParse(payload);

      if (!result.success) {
        return Fail(
          "INVALID_INPUT",
          result.error.issues[0]?.message ?? "Dữ liệu người dùng không hợp lệ.",
          400,
        );
      }

      const response = await UserService.createUser(result.data);

      if (response?.statusCode !== 200 && response?.statusCode !== 201) {
        return Fail("USER_CREATE_FAILED", "Không thể tạo người dùng.", 502);
      }

      return Ok(null, { status: 201 }, "Đã tạo người dùng.");
    },
    {
      errorCode: "USER_CREATE_FAILED",
      errorMessage: "Không thể tạo người dùng.",
    },
  );
}