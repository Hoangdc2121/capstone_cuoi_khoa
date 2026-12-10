import { ApiFetchError } from "@/lib/api-fetch";
import { Fail, Ok } from "@/lib/api-response";
import { handleApiRoute } from "@/lib/handle-api-route";

import { DestinationService } from "../../../../features/destinations/service/destination.service";

export async function GET() {
  return handleApiRoute(
    async () => {
      const response = await DestinationService.getAll().catch(
        (error: unknown) => {
          const cause = error instanceof Error ? error.cause : undefined;

          console.error("[destinations] Lỗi gọi Cybersoft", {
            hasBaseUrl: Boolean(process.env.NEXT_PUBLIC_API),
            hasToken: Boolean(process.env.TOKEN_CYBERSOFT),
            upstreamStatus:
              error instanceof ApiFetchError ? error.status : undefined,
            message:
              error instanceof ApiFetchError
                ? "Lỗi phản hồi từ Cybersoft"
                : error instanceof Error
                  ? error.message
                  : "Lỗi không xác định",
            causeCode:
              cause instanceof Error && "code" in cause
                ? cause.code
                : undefined,
          });

          throw error;
        },
      );

      if (!Array.isArray(response.content)) {
        return Fail(
          "INVALID_DATA",
          "Dữ liệu danh sách địa điểm không hợp lệ.",
          502,
        );
      }

      return Ok(response.content);
    },
    {
      errorCode: "DESTINATIONS_FETCH_FAILED",
      errorMessage: "Không thể tải danh sách địa điểm.",
    },
  );
}