import { FastifyPluginAsyncTypebox } from "@fastify/type-provider-typebox";
import { authService } from "#modules/auth/auth.service";
import AppError from "#helpers/app-error";
import { setAuthCookies } from "#helpers/auth.cookies";
import { safeOAuthNext } from "#helpers/oauth-next";
import env from "#config/env";

/** Adds `error=...` to the target query without disturbing its hash. */
function withErrorParam(target: string, code: string): string {
  const hashIndex = target.indexOf("#");
  const base = hashIndex === -1 ? target : target.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : target.slice(hashIndex);
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}error=${encodeURIComponent(code)}${hash}`;
}

const googleCallback: FastifyPluginAsyncTypebox = async (fastify) => {
  // GET /auth/google — the OAuth start. A safe `next` query param is
  // preserved in the signed oauth_next cookie for the callback; the
  // redirect to Google itself comes from the oauth2 namespace.
  fastify.get("/google", async (request, reply) => {
    const next = safeOAuthNext((request.query as Record<string, unknown>).next);
    if (next !== null) {
      reply.cookie("oauth_next", next, {
        signed: true,
        path: "/auth/google/callback",
        httpOnly: true,
        sameSite: "lax",
        maxAge: 600,
      });
    }
    const url = await fastify.googleOAuth2.generateAuthorizationUri(
      request,
      reply,
    );
    return reply.redirect(url);
  });

  fastify.get(
    "/google/callback",
    { config: { rateLimit: { max: 20, timeWindow: "1 minute" } } },
    async (request, reply) => {
      // The preserved destination arrives in the signed oauth_next cookie.
      let next: string | null = null;
      const signed = request.cookies.oauth_next;
      if (signed !== undefined) {
        const unsigned = request.unsignCookie(signed);
        if (unsigned.valid) {
          next = safeOAuthNext(unsigned.value);
        }
        // The cookie is one-shot: clear it on the callback response.
        reply.clearCookie("oauth_next", { path: "/auth/google/callback" });
      }

      const target = next ? `${env.FRONTEND_URL}${next}` : env.FRONTEND_URL;

      try {
        const { token } =
          await fastify.googleOAuth2.getAccessTokenFromAuthorizationCodeFlow(
            request,
          );

        const result = await authService.authenticateGoogle(
          fastify,
          token.access_token,
        );

        return setAuthCookies(
          reply,
          result.accessToken,
          result.refreshToken,
        ).redirect(target);
      } catch (err) {
        fastify.log.error(err);

        // Browser OAuth flow: signal failure via redirect so the frontend
        // can display it instead of a raw API error page. 409 (email taken)
        // is the expected path for existing password users — they log in
        // normally and link Google from account settings.
        if (err instanceof AppError) {
          if (err.statusCode === 409) {
            return reply.redirect(
              withErrorParam(target, "google_account_conflict"),
            );
          }
          if (err.statusCode === 401) {
            return reply.redirect(withErrorParam(target, "google_auth_failed"));
          }
        }

        return reply.redirect(withErrorParam(target, "google_failed"));
      }
    },
  );
};

export default googleCallback;
