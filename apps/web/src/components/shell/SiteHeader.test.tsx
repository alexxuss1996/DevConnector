// @vitest-environment jsdom
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

import { ApiError } from "@/lib/api/client";

const mocks = vi.hoisted(() => ({
  pathname: "/",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
}));

vi.mock("@/lib/queries", () => ({
  useMyProfile: () => ({
    isLoading: false,
    error: new ApiError(401, "UNAUTHORIZED", "Unauthorized"),
  }),
  useLogoutMutation: () => ({ mutate: vi.fn(), isPending: false }),
}));

import { SiteHeader } from "@/components/shell/SiteHeader";

async function render(node: React.ReactNode) {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
    true;

  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(<ChakraProvider value={defaultSystem}>{node}</ChakraProvider>);
  });

  return { container, root };
}

describe("SiteHeader", () => {
  it.each(["/", "/login", "/register"])(
    "shows Developers, Sign in, and Sign up actions on %s",
    async (pathname) => {
      mocks.pathname = pathname;
      const { container, root } = await render(<SiteHeader />);

      const links = [...container.querySelectorAll("a")];
      expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
        ["</>DevConnector", "/"],
        ["Developers", "#"],
        ["Sign in", "/login?next=%2F"],
        ["Sign up", "/register"],
      ]);

      await act(async () => root.unmount());
      container.remove();
    },
  );
});
