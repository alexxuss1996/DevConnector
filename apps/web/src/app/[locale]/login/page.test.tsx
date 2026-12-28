// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { API_URL, ApiError } from "@/lib/api/client";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("next=/posts"),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  usePathname: () => "/login",
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/lib/queries", () => ({
  useLoginMutation: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
  useMyProfile: () => ({
    isLoading: false,
    error: new ApiError(401, "UNAUTHORIZED", "Unauthorized"),
  }),
}));

import LoginPage from "@/app/[locale]/login/page";
import { renderWithIntl } from "@/test/render";

describe("LoginPage", () => {
  it("renders Spanish copy", async () => {
    const { container, root } = await renderWithIntl(<LoginPage />, "es");

    expect(container.querySelector("h1")?.textContent).toBe("Iniciar sesión");
    expect(container.textContent).toContain("Iniciar sesión con Google");
    expect(container.textContent).toContain("Correo electrónico");
    expect(
      container
        .querySelector('a[href*="/auth/google"]')
        ?.getAttribute("href"),
    ).toBe(
      `${API_URL}/auth/google?next=${encodeURIComponent("/es/posts")}`,
    );

    await act(async () => root.unmount());
    container.remove();
  });
});
