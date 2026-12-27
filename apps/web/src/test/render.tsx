import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { NextIntlClientProvider } from "next-intl";

import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";

export async function renderWithIntl(
  node: ReactNode,
  locale: Locale = "en",
): Promise<{ container: HTMLDivElement; root: Root }> {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
    true;
  if (!("ResizeObserver" in globalThis)) {
    (globalThis as { ResizeObserver?: unknown }).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }

  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);

  await act(async () => {
    root.render(
      <ChakraProvider value={defaultSystem}>
        <NextIntlClientProvider locale={locale} messages={getMessages(locale)}>
          {node}
        </NextIntlClientProvider>
      </ChakraProvider>,
    );
  });

  return { container, root };
}
