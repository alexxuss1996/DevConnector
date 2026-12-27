// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  usePathname: () => "/register",
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/lib/queries", () => ({
  useRegisterMutation: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
  useMyProfile: () => ({
    isLoading: false,
    error: new ApiError(401, "UNAUTHORIZED", "Unauthorized"),
  }),
}));

import RegisterPage from "@/app/[locale]/register/page";
import { renderWithIntl } from "@/test/render";

describe("RegisterPage", () => {
  it("renders Ukrainian copy", async () => {
    const { container, root } = await renderWithIntl(<RegisterPage />, "uk");

    expect(container.querySelector("h1")?.textContent).toBe("Реєстрація");
    expect(container.textContent).toContain("Пароль");

    await act(async () => root.unmount());
    container.remove();
  });
});
