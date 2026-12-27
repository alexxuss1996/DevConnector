"use client";

import { useTranslations } from "next-intl";

import { ApiError } from "@/lib/api/client";

export const KNOWN_API_ERROR_CODES = [
  "FAILED_AUTHENTICATION",
  "INVALID_CREDENTIALS",
  "REGISTRATION_FAILED",
  "VALIDATION_ERROR",
  "FORBIDDEN",
  "INTERNAL_SERVER_ERROR",
  "RATE_LIMIT_EXCEEDED",
  "USER_NOT_FOUND",
  "PROFILE_NOT_FOUND",
  "GOOGLE_AUTH_FAILED",
  "GOOGLE_NOT_LINKED",
  "POST_NOT_FOUND",
  "COMMENT_NOT_FOUND",
  "ALREADY_LIKED",
  "NOT_LIKED",
  "GITHUB_REPOS_NOT_FOUND",
  "GITHUB_UPSTREAM_ERROR",
] as const;

type KnownCode = (typeof KNOWN_API_ERROR_CODES)[number];

function isKnownCode(code: string): code is KnownCode {
  return (KNOWN_API_ERROR_CODES as readonly string[]).includes(code);
}

/** Maps API error codes to the active locale, falling back to server copy. */
export function useApiErrorMessage(): (error: unknown, fallbackKey?: string) => string {
  const t = useTranslations();

  return (error, fallbackKey) => {
    if (error instanceof ApiError) {
      return isKnownCode(error.code) ? t(`errors.${error.code}`) : error.message;
    }
    return t(fallbackKey ?? "errors.genericError");
  };
}
