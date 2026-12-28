// @vitest-environment jsdom
import { act } from "react";
import { expect, test, vi } from "vitest";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { SiteFooter } from "@/components/shell/SiteFooter";
import { renderWithIntl } from "@/test/render";

test("shows Developers, Sign in, and Sign up links", async () => {
  const { container, root } = await renderWithIntl(<SiteFooter />);

  const links = [...container.querySelectorAll("a")];
  expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
    ["Developers", "/developers"],
    ["Sign in", "/login?next=%2F"],
    ["Sign up", "/register"],
  ]);

  await act(async () => root.unmount());
  container.remove();
});

test("shows Ukrainian footer labels", async () => {
  const { container, root } = await renderWithIntl(<SiteFooter />, "uk");

  expect(container.textContent).toContain("Розробники");
  expect(container.textContent).toContain("Увійти");

  await act(async () => root.unmount());
  container.remove();
});
