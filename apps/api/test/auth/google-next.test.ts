import { describe, test, before, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import User from "#modules/users/user.model";
import Session from "#modules/auth/session.model";
import { safeOAuthNext } from "#helpers/oauth-next";
import {
  mkUser,
  mkQuery,
  stubMethod,
  restoreAllStubs,
} from "../helpers/stubs.ts";
import { oauthStub, noDb } from "../helpers/plugin-overrides.ts";
import { createRateLimitedTestApp } from "../helpers/test-app.ts";
import type { FastifyInstance } from "fastify";

let app: FastifyInstance;

before(async () => {
  app = await createRateLimitedTestApp({ oauth: oauthStub, db: noDb });
});

after(async () => {
  restoreAllStubs();
  await app.close();
});

afterEach(() => {
  restoreAllStubs();
});

function setCookieHeader(reply: any): string {
  const header = reply.headers["set-cookie"] ?? "";
  return Array.isArray(header) ? header.join("\n") : String(header);
}

function stubGoogleSuccess(email = "g.user@example.com") {
  stubMethod(globalThis, "fetch", async () => ({
    ok: true,
    json: async () => ({
      sub: "google-sub-789",
      email,
      email_verified: true,
      name: "G User",
      picture: "https://example.com/g.png",
    }),
  }));
  stubMethod(User, "findOne", () => mkQuery(null));
  stubMethod(User, "create", (data: any) => mkUser(data));
  stubMethod(Session.prototype, "save", async function (this: any) {
    return this;
  });
}

describe("safeOAuthNext", () => {
  test("rejects unsafe or malformed destinations", () => {
    for (const value of [
      "//evil.example",
      "https://evil.example",
      "\\evil",
      "/\\evil.example",
      "",
      `/${"a".repeat(2049)}`,
      "/posts\nSet-Cookie: x=1",
      "/posts\tfoo",
      "/redirect?to=https://evil.example",
      "/redirect?to=http:evil",
      undefined,
      42,
    ]) {
      assert.equal(
        safeOAuthNext(value),
        null,
        `should reject ${String(value)}`,
      );
    }
  });

  test("accepts local paths with queries and the root", () => {
    assert.equal(safeOAuthNext("/es/posts?x=1"), "/es/posts?x=1");
    assert.equal(safeOAuthNext("/"), "/");
  });
});

describe("GET /auth/google", () => {
  test("redirects to Google and sets a signed oauth_next cookie", async () => {
    const reply = await app.inject({
      method: "GET",
      url: "/auth/google?next=%2Fes%2Fposts",
    });

    assert.equal(reply.statusCode, 302);
    assert.match(reply.headers.location as string, /accounts\.google\.com/);

    const cookie = reply.cookies.find((c: any) => c.name === "oauth_next");
    assert.ok(cookie);
    assert.equal(cookie.httpOnly, true);
    assert.equal(cookie.sameSite, "Lax");
    assert.equal(cookie.path, "/auth/google/callback");
    assert.match(setCookieHeader(reply), /Max-Age=600/);
    const unsigned = app.unsignCookie(cookie.value);
    assert.equal(unsigned.valid, true);
    assert.equal(unsigned.value, "/es/posts");
  });

  test("still starts OAuth without a cookie when next is absent or unsafe", async () => {
    for (const url of [
      "/auth/google",
      "/auth/google?next=%2F%2Fevil.example",
    ]) {
      const reply = await app.inject({ method: "GET", url });

      assert.equal(reply.statusCode, 302);
      assert.match(reply.headers.location as string, /accounts\.google\.com/);
      assert.equal(
        reply.cookies.find((c: any) => c.name === "oauth_next"),
        undefined,
      );
    }
  });
});

describe("GET /auth/google/callback — preserved destination", () => {
  test("redirects to the signed locale path and clears the cookie", async () => {
    stubGoogleSuccess();

    const reply = await app.inject({
      method: "GET",
      url: "/auth/google/callback?code=some-code",
      headers: { cookie: `oauth_next=${app.signCookie("/es/posts")}` },
    });

    assert.equal(reply.statusCode, 302);
    assert.equal(
      reply.headers.location,
      `${process.env.FRONTEND_URL}/es/posts`,
    );
    assert.match(setCookieHeader(reply), /oauth_next=;/);
  });

  test("falls back to FRONTEND_URL for an unsafe signed value", async () => {
    stubGoogleSuccess();

    const reply = await app.inject({
      method: "GET",
      url: "/auth/google/callback?code=some-code",
      headers: {
        cookie: `oauth_next=${app.signCookie("https://evil.example")}`,
      },
    });

    assert.equal(reply.statusCode, 302);
    assert.equal(reply.headers.location, process.env.FRONTEND_URL);
    assert.match(setCookieHeader(reply), /oauth_next=;/);
  });

  test("appends the error param to the preserved destination", async () => {
    stubMethod(globalThis, "fetch", async () => ({
      ok: false,
      json: async () => ({}),
    }));

    const reply = await app.inject({
      method: "GET",
      url: "/auth/google/callback?code=bad-code",
      headers: { cookie: `oauth_next=${app.signCookie("/uk/login")}` },
    });

    assert.equal(reply.statusCode, 302);
    assert.equal(
      reply.headers.location,
      `${process.env.FRONTEND_URL}/uk/login?error=google_auth_failed`,
    );
    assert.match(setCookieHeader(reply), /oauth_next=;/);
  });
});
