// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

const navMocks = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(""),
}));

vi.mock("@/i18n/navigation", () => ({
  useRouter: () => ({ replace: navMocks.replace }),
  usePathname: () => "/posts",
}));

import {
  isUnauthorizedError,
  localizedNextPath,
  loginHref,
  safeNextPath,
  useUnauthorizedRedirect,
} from "@/lib/auth-redirect";
import { renderWithIntl } from "@/test/render";

describe("loginHref", () => {
  it("builds a login URL preserving next", () => {
    expect(loginHref("/posts")).toBe("/login?next=%2Fposts");
    expect(loginHref("/posts?postId=6712abcd1234abcd1234abcd")).toBe(
      "/login?next=%2Fposts%3FpostId%3D6712abcd1234abcd1234abcd",
    );
  });
});

describe("safeNextPath", () => {
  it("keeps local paths and rejects external or protocol-relative ones", () => {
    expect(safeNextPath("/posts?page=2")).toBe("/posts?page=2");
    expect(safeNextPath("https://evil.example")).toBe("/");
    expect(safeNextPath("//evil.example")).toBe("/");
    expect(safeNextPath("/\\evil.example")).toBe("/");
    expect(safeNextPath("/posts\nfoo")).toBe("/");
    expect(safeNextPath(null)).toBe("/");
  });
});

describe("localizedNextPath", () => {
  it("keeps default-locale paths unprefixed", () => {
    expect(localizedNextPath("/dashboard", "en")).toBe("/dashboard");
    expect(localizedNextPath("/", "en")).toBe("/");
  });

  it("prefixes non-default locales", () => {
    expect(localizedNextPath("/dashboard", "es")).toBe("/es/dashboard");
    expect(localizedNextPath("/", "es")).toBe("/es");
    expect(localizedNextPath("/posts?x=1", "uk")).toBe("/uk/posts?x=1");
  });
});

describe("isUnauthorizedError", () => {
  it("matches only 401 ApiErrors", () => {
    expect(isUnauthorizedError(new ApiError(401, "UNAUTHORIZED", "Unauthorized"))).toBe(true);
    expect(isUnauthorizedError(new ApiError(500, "INTERNAL_ERROR", "Boom"))).toBe(false);
    expect(isUnauthorizedError(new Error("network down"))).toBe(false);
  });
});

describe("useUnauthorizedRedirect", () => {
  function Probe({ err, onResult }: { err: unknown; onResult: (v: boolean) => void }) {
    const redirect = useUnauthorizedRedirect();
    return <button type="button" onClick={() => onResult(redirect(err))} />;
  }

  async function render(node: React.ReactNode) {
    return renderWithIntl(node);
  }

  it("redirects to login preserving next on 401", async () => {
    const onResult = vi.fn();
    const { container, root } = await render(
      <Probe err={new ApiError(401, "UNAUTHORIZED", "Unauthorized")} onResult={onResult} />,
    );

    await act(async () => {
      container.querySelector("button")?.click();
    });

    expect(onResult).toHaveBeenCalledWith(true);
    expect(navMocks.replace).toHaveBeenCalledWith("/login?next=%2Fposts");

    await act(async () => root.unmount());
    container.remove();
  });

  it("declines non-401 errors without redirecting", async () => {
    const onResult = vi.fn();
    const { container, root } = await render(
      <Probe err={new ApiError(500, "INTERNAL_ERROR", "Boom")} onResult={onResult} />,
    );

    await act(async () => {
      container.querySelector("button")?.click();
    });

    expect(onResult).toHaveBeenCalledWith(false);
    expect(navMocks.replace).not.toHaveBeenCalled();

    await act(async () => root.unmount());
    container.remove();
  });
});
