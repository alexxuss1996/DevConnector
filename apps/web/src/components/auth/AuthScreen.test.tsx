// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
  usePathname: () => "/login",
  useRouter: () => ({ replace: vi.fn() }),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

import { AuthTrustLine } from "@/components/auth/AuthScreen";
import { renderWithIntl } from "@/test/render";

describe("AuthTrustLine", () => {
  it("renders Spanish trust copy", async () => {
    const { container, root } = await renderWithIntl(<AuthTrustLine />, "es");

    expect(container.textContent).toContain("Credenciales cifradas");
    expect(container.textContent).toContain("Sesión segura");

    await act(async () => root.unmount());
    container.remove();
  });

  it("renders Ukrainian trust copy", async () => {
    const { container, root } = await renderWithIntl(<AuthTrustLine />, "uk");

    expect(container.textContent).toContain("Зашифровані облікові дані");
    expect(container.textContent).toContain("Безпечна сесія");

    await act(async () => root.unmount());
    container.remove();
  });
});
