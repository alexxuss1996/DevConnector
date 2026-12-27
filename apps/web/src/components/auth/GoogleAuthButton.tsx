import { FcGoogle } from "react-icons/fc";

import { Button } from "@/components/ui/button";
import { API_URL } from "@/lib/api/client";

/**
 * Starts the API's Google OAuth flow (`GET /auth/google`).
 *
 * A plain anchor rather than a fetch: the flow is a full-page round trip
 * through Google and back to the API callback, which sets the session cookies
 * and redirects to the frontend. Nothing here can observe that redirect, so
 * only a real navigation works.
 *
 * `next` is an optional same-site destination to preserve through the flow
 * (the API stores it in the signed `oauth_next` cookie and redirects there
 * after the callback).
 */
export function GoogleAuthButton({
  label,
  next,
}: {
  label: string;
  next?: string;
}) {
  const href = next
    ? `${API_URL}/auth/google?next=${encodeURIComponent(next)}`
    : `${API_URL}/auth/google`;
  return (
    <Button variant="outline" w="full" asChild>
      <a href={href}>
        <FcGoogle size={18} />
        {label}
      </a>
    </Button>
  );
}
