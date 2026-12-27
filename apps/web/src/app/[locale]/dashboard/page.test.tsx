// @vitest-environment jsdom
import { act } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

const mocks = vi.hoisted(() => ({
  myProfile: {
    data: undefined as
      | { profile: { userId: { name?: string } } }
      | undefined,
    error: null as unknown,
    isLoading: false,
  },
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
  usePathname: () => "/dashboard",
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("@/lib/queries", () => ({
  useMyProfile: () => mocks.myProfile,
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
}));

import DashboardPage from "@/app/[locale]/dashboard/page";
import { renderWithIntl } from "@/test/render";

describe("DashboardPage", () => {
  beforeEach(() => {
    mocks.myProfile = {
      data: undefined,
      error: new ApiError(401, "UNAUTHORIZED", "Unauthorized"),
      isLoading: false,
    };
  });

  it("renders the signed-out state in Spanish", async () => {
    const { container, root } = await renderWithIntl(<DashboardPage />, "es");

    expect(container.querySelector("h1")?.textContent).toBe("Acceso denegado");

    await act(async () => root.unmount());
    container.remove();
  });

  it("renders the dashboard heading in Spanish when signed in", async () => {
    mocks.myProfile = {
      data: { profile: { userId: { name: "Ada" } } },
      error: null,
      isLoading: false,
    };

    const { container, root } = await renderWithIntl(<DashboardPage />, "es");

    expect(container.querySelector("h1")?.textContent).toBe("Panel");
    expect(container.textContent).toContain("Ada");

    await act(async () => root.unmount());
    container.remove();
  });
});
