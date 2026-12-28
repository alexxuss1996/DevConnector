import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { routing, type Locale } from "@/i18n/routing";

/** Login URL preserving where the user was headed. */
export function loginHref(next: string) {
  return `/login?next=${encodeURIComponent(next)}`;
}

/** Only same-site paths are safe redirect targets after login. */
export function safeNextPath(next: string | null): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/";
  if (
    [...next].some((char) => {
      const code = char.charCodeAt(0);
      return char === "\\" || code < 0x20 || code === 0x7f;
    })
  ) {
    return "/";
  }
  return next;
}

/**
 * Localizes an unprefixed path for `locale`: the default locale keeps
 * unprefixed paths; other locales get the `/{locale}` segment prepended,
 * matching the `[locale]` route group.
 */
export function localizedNextPath(path: string, locale: Locale): string {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** True when the session is dead rather than the request being wrong. */
export function isUnauthorizedError(err: unknown) {
  return err instanceof ApiError && err.status === 401;
}

/**
 * Returns a handler that sends expired sessions to login (preserving `next`)
 * and reports whether it redirected. Call it first in mutation catch paths;
 * anything it declines still needs the usual error toast.
 */
export function useUnauthorizedRedirect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (err: unknown) => {
    if (!isUnauthorizedError(err)) return false;
    const search = searchParams.toString();
    router.replace(loginHref(pathname + (search ? `?${search}` : "")));
    return true;
  };
}
