import { ApiError } from "@/lib/api/client";

/** User-facing error text, including the API request id when present. */
export function apiErrorDescription(error: unknown, fallback: string): string {
  if (error instanceof ApiError && error.requestId) {
    return `${error.message} (request ${error.requestId})`;
  }
  return error instanceof Error ? error.message : fallback;
}
