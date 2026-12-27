import { describe, expect, it, vi } from "vitest";

vi.mock("next-intl/middleware", () => ({ default: () => () => undefined }));

import { config } from "@/proxy";

const matcher = new RegExp(`^${config.matcher}$`);

describe("locale proxy matcher", () => {
  it.each(["/", "/es/posts", "/uk/login"])("routes %s through the proxy", (path) => {
    expect(matcher.test(path)).toBe(true);
  });

  it.each(["/api/foo", "/_next/static/app.js", "/favicon.ico", "/fonts/inter.woff2"])(
    "skips %s",
    (path) => {
      expect(matcher.test(path)).toBe(false);
    },
  );
});
