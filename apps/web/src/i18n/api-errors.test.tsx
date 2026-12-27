// @vitest-environment jsdom
import { act } from "react";
import { describe, expect, it } from "vitest";

import { useApiErrorMessage } from "@/i18n/api-errors";
import { ApiError } from "@/lib/api/client";
import { renderWithIntl } from "@/test/render";

function Probe({ error, fallback }: { error: unknown; fallback?: string }) {
  const message = useApiErrorMessage();
  return <p>{message(error, fallback)}</p>;
}

describe("useApiErrorMessage", () => {
  it("translates known API error codes", async () => {
    const { container, root } = await renderWithIntl(
      <Probe error={new ApiError(401, "INVALID_CREDENTIALS", "Invalid Credentials")} />,
      "es",
    );

    expect(container.textContent).toBe("Credenciales no válidas");

    await act(async () => root.unmount());
    container.remove();
  });

  it("falls back to the server message for unknown codes", async () => {
    const { container, root } = await renderWithIntl(
      <Probe error={new ApiError(400, "UNKNOWN_CODE", "Server detail")} />,
      "es",
    );

    expect(container.textContent).toBe("Server detail");

    await act(async () => root.unmount());
    container.remove();
  });

  it("translates non-API errors with the provided fallback key", async () => {
    const { container, root } = await renderWithIntl(
      <Probe error={new Error("boom")} fallback="profile.createFailed" />,
      "es",
    );

    expect(container.textContent).toBe("No se pudo crear tu perfil.");

    await act(async () => root.unmount());
    container.remove();
  });

  it("uses the generic error when no fallback key is given", async () => {
    const { container, root } = await renderWithIntl(
      <Probe error={new Error("boom")} />,
      "uk",
    );

    expect(container.textContent).toBe("Щось пішло не так");

    await act(async () => root.unmount());
    container.remove();
  });
});
