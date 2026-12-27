// @vitest-environment jsdom
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, test } from "vitest";

import { SiteFooter } from "@/components/shell/SiteFooter";

test("shows Developers, Sign in, and Sign up links", async () => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
    true;

  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(
      <ChakraProvider value={defaultSystem}>
        <SiteFooter />
      </ChakraProvider>,
    );
  });

  const links = [...container.querySelectorAll("a")];
  expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
    ["Developers", "#"],
    ["Sign in", "/login?next=%2F"],
    ["Sign up", "/register"],
  ]);

  await act(async () => root.unmount());
  container.remove();
});
