// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  replace: vi.fn(),
}));

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/posts",
  useRouter: () => ({ replace: mocks.replace }),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("page=2"),
}));

import { LocaleSwitcher } from "@/components/shell/LocaleSwitcher";
import { renderWithIntl } from "@/test/render";

describe("LocaleSwitcher", () => {
  it("shows flags and switches locale while keeping the query", async () => {
    const { container, root } = await renderWithIntl(<LocaleSwitcher />, "en");

    const trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Language"]');
    expect(trigger).not.toBeNull();
    expect(trigger?.querySelector('img[src="/flags/gb.svg"]')).not.toBeNull();

    await act(async () => {
      trigger?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
      trigger?.click();
    });

    const items = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
    expect(items.map((item) => item.textContent)).toEqual(["English", "Español", "Українська"]);
    for (const item of items) {
      expect(item.querySelector("img")).not.toBeNull();
    }

    const ukItem = items.find((item) => item.textContent === "Українська");
    await act(async () => {
      ukItem?.click();
    });

    expect(mocks.replace).toHaveBeenCalledWith(
      { pathname: "/posts", query: "page=2" },
      { locale: "uk" },
    );

    await act(async () => root.unmount());
    container.remove();
  });
});
