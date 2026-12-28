// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

const mocks = vi.hoisted(() => ({
  pathname: "/",
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  usePathname: () => mocks.pathname,
  useRouter: () => ({ replace: mocks.replace }),
}));

vi.mock("@/lib/queries", () => ({
  useMyProfile: () => ({
    isLoading: false,
    error: new ApiError(401, "UNAUTHORIZED", "Unauthorized"),
  }),
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
}));

import { SiteHeader } from "@/components/shell/SiteHeader";
import { renderWithIntl } from "@/test/render";

describe("SiteHeader", () => {
  it.each(["/", "/login", "/register"])(
    "shows Developers, Sign in, and Sign up actions on %s",
    async (pathname) => {
      mocks.pathname = pathname;
      const { container, root } = await renderWithIntl(<SiteHeader />);

      const links = [...container.querySelectorAll("a")];
      expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
        ["</>DevConnector", "/"],
        ["Developers", "/developers"],
        ["Sign in", "/login?next=%2F"],
        ["Sign up", "/register"],
      ]);

      await act(async () => root.unmount());
      container.remove();
    },
  );

  it("shows Spanish navigation labels", async () => {
    mocks.pathname = "/";
    const { container, root } = await renderWithIntl(<SiteHeader />, "es");

    expect(container.textContent).toContain("Iniciar sesión");
    expect(container.textContent).toContain("Registrarse");

    await act(async () => root.unmount());
    container.remove();
  });
});
