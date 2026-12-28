// @vitest-environment jsdom
import { act } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  profiles: vi.fn(),
}));

vi.mock("@/lib/queries", () => ({
  useProfiles: (...args: unknown[]) => mocks.profiles(...args),
  useProfileById: () => ({ data: undefined, isLoading: false, error: null }),
}));

import { DevelopersDirectory } from "@/components/developers/DevelopersDirectory";
import { renderWithIntl } from "@/test/render";

const profile = {
  _id: "p1",
  userId: { _id: "u1", name: "Ada Lovelace" },
  status: "Senior Developer",
  company: "Acme",
  location: "London",
  skills: ["TypeScript", "React"],
};

describe("DevelopersDirectory", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.profiles.mockReturnValue({
      data: { profiles: [profile], total: 1, page: 1, limit: 12 },
      error: null,
      isLoading: false,
      refetch: vi.fn(),
    });
  });

  it("renders the public profiles list in Spanish", async () => {
    const { container, root } = await renderWithIntl(
      <DevelopersDirectory />,
      "es",
    );

    expect(container.querySelector("h1")?.textContent).toBe("Desarrolladores");
    expect(container.textContent).toContain("Ada Lovelace");
    expect(container.textContent).toContain("TypeScript");
    expect(container.textContent).toContain("Mostrando 1 de 1 perfiles");

    await act(async () => root.unmount());
    container.remove();
  });

  it("renders the empty state when there are no profiles", async () => {
    mocks.profiles.mockReturnValue({
      data: { profiles: [], total: 0, page: 1, limit: 12 },
      error: null,
      isLoading: false,
      refetch: vi.fn(),
    });

    const { container, root } = await renderWithIntl(<DevelopersDirectory />);

    expect(container.textContent).toMatch(/No developers found/i);

    await act(async () => root.unmount());
    container.remove();
  });

  it("renders an error state with retry", async () => {
    const refetch = vi.fn();
    mocks.profiles.mockReturnValue({
      data: undefined,
      error: new Error("Boom"),
      isLoading: false,
      refetch,
    });

    const { container, root } = await renderWithIntl(<DevelopersDirectory />);

    expect(container.textContent).toMatch(/Could not load developer profiles/i);

    await act(async () => root.unmount());
    container.remove();
  });
});
