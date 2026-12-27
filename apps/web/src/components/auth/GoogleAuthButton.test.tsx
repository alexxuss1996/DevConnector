// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it } from "vitest";

import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { API_URL } from "@/lib/api/client";
import { renderWithIntl } from "@/test/render";

describe("GoogleAuthButton", () => {
  it("links to the API OAuth start route without next", async () => {
    const { container, root } = await renderWithIntl(
      <GoogleAuthButton label="Sign in with Google" />,
    );

    expect(container.querySelector("a")?.getAttribute("href")).toBe(
      `${API_URL}/auth/google`,
    );

    await act(async () => root.unmount());
    container.remove();
  });

  it("encodes the destination as next", async () => {
    const { container, root } = await renderWithIntl(
      <GoogleAuthButton label="Sign in with Google" next="/es/posts" />,
    );

    expect(container.querySelector("a")?.getAttribute("href")).toBe(
      `${API_URL}/auth/google?next=${encodeURIComponent("/es/posts")}`,
    );

    await act(async () => root.unmount());
    container.remove();
  });
});
