// @vitest-environment jsdom
import { act } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

const mocks = vi.hoisted(() => ({
  myProfile: {
    data: undefined as unknown,
    error: null as unknown,
    isLoading: false,
  },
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
  usePathname: () => "/create-profile",
  useRouter: () => ({ replace: mocks.replace }),
}));

vi.mock("@/lib/queries", () => ({
  useMyProfile: () => mocks.myProfile,
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
  useCreateProfileMutation: () => ({
    mutateAsync: vi.fn(),
    isPending: false,
    error: null,
  }),
}));

import CreateProfilePage from "@/app/[locale]/create-profile/page";
import { renderWithIntl } from "@/test/render";

describe("CreateProfilePage", () => {
  beforeEach(() => {
    mocks.myProfile = { data: undefined, error: null, isLoading: false };
  });

  it("shows the localized session-check error on a server error", async () => {
    mocks.myProfile = {
      data: undefined,
      error: new ApiError(500, "INTERNAL_SERVER_ERROR", "Boom"),
      isLoading: false,
    };

    const { container, root } = await renderWithIntl(<CreateProfilePage />, "es");

    expect(container.textContent).toContain(
      "No se pudo comprobar tu sesión. Inténtalo de nuevo.",
    );

    await act(async () => root.unmount());
    container.remove();
  });

  it("shows the Spanish form when the user has no profile yet", async () => {
    mocks.myProfile = {
      data: undefined,
      error: new ApiError(404, "PROFILE_NOT_FOUND", "Not found"),
      isLoading: false,
    };

    const { container, root } = await renderWithIntl(<CreateProfilePage />, "es");

    expect(container.querySelector("h1")?.textContent).toBe("Crear tu perfil");

    await act(async () => root.unmount());
    container.remove();
  });
});
