// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { Hero } from "@/components/landing/LandingSections";
import { renderWithIntl } from "@/test/render";

describe("LandingSections", () => {
  it("renders the hero in Spanish", async () => {
    const { container, root } = await renderWithIntl(
      <Hero signedIn={false} isLoading={false} />,
      "es",
    );

    expect(container.querySelector("h1")?.textContent).toBe(
      "Conecta con desarrolladores de todo el mundo",
    );
    const register = [...container.querySelectorAll("a")].find(
      (link) => link.textContent === "Registrarse",
    );
    expect(register?.getAttribute("href")).toBe("/register");

    await act(async () => root.unmount());
    container.remove();
  });

  it("renders the hero in Ukrainian", async () => {
    const { container, root } = await renderWithIntl(
      <Hero signedIn={false} isLoading={false} />,
      "uk",
    );

    expect(container.querySelector("h1")?.textContent).toBe(
      "Спілкуйтеся з розробниками з усього світу",
    );

    await act(async () => root.unmount());
    container.remove();
  });
});
