import { DEFAULT_CIPHERS } from "node:tls";
import { Agent } from "undici";

import { API_CONFIG } from "@/config/api.config";

const cybersoftAgent = new Agent({
  connect: {
    // Loại cipher DHE để tránh tham số DH yếu từ máy chủ.
    ciphers: `${DEFAULT_CIPHERS}:!kDHE`,
  },
});

export type ApiResponse<T> = {
  content: T;
  message: string;
  statusCode: number;
};

export class ApiFetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public details?: unknown,
  ) {
    super(message);
    this.name = "ApiFetchError";
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const baseURL = API_CONFIG.BASE_URL;

  if (!baseURL) {
    throw new Error("Chưa cấu hình NEXT_PUBLIC_API trong biến môi trường.");
  }

  const url = `${baseURL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`;

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  const tokenCybersoft = process.env.TOKEN_CYBERSOFT;

  if (!tokenCybersoft) {
    throw new Error("Chưa cấu hình TOKEN_CYBERSOFT trong biến môi trường.");
  }

  headers.set("tokenCybersoft", tokenCybersoft);

  // Để fetch tự đặt Content-Type và boundary khi gửi FormData.
  if (typeof options.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const fetchOptions: RequestInit & { dispatcher: Agent } = {
    ...options,
    cache: options.cache ?? "no-store",
    headers,
    dispatcher: cybersoftAgent,
  };

  const response = await fetch(url, fetchOptions);
  const text = await response.text();

  let data: unknown = undefined;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new ApiFetchError(
        "Backend trả về dữ liệu không đúng định dạng JSON.",
        response.status,
      );
    }
  }

  if (!response.ok) {
    let message = `Yêu cầu thất bại (${response.status}).`;

    if (typeof data === "object" && data !== null) {
      if (
        "content" in data &&
        typeof data.content === "string" &&
        data.content.trim()
      ) {
        message = data.content;
      } else if (
        "message" in data &&
        typeof data.message === "string" &&
        data.message.trim()
      ) {
        message = data.message;
      }
    }

    throw new ApiFetchError(message, response.status, data);
  }

  return data as T;
}