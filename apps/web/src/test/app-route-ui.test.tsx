// @vitest-environment jsdom
import { act } from "react";
import { expect, test, vi } from "vitest";

import RouteError from "@/app/[locale]/error";
import Loading from "@/app/[locale]/loading";
import { ApiError } from "@/lib/api/client";
import { renderWithIntl as render } from "@/test/render";

test("loading renders a status region, not an error", async () => {
  const { container, root } = await render(<Loading />);

  expect(container.querySelector('[role="status"]')).not.toBeNull();
  expect(container.textContent ?? "").not.toMatch(/error|failed/i);

  await act(async () => root.unmount());
  container.remove();
});

test("loading translates its accessible label", async () => {
  const { container, root } = await render(<Loading />, "es");

  expect(container.querySelector('[role="status"]')?.getAttribute("aria-label")).toBe(
    "Cargando",
  );

  await act(async () => root.unmount());
  container.remove();
});

test("error boundary surfaces an ApiError request id and retries on click", async () => {
  // The boundary logs the error itself; keep that out of the test output.
  vi.spyOn(console, "error").mockImplementation(() => {});
  const retry = vi.fn();

  const { container, root } = await render(
    <RouteError
      error={new ApiError(500, "INTERNAL_ERROR", "Request failed: 500", "req_abc123")}
      retry={retry}
    />,
  );

  expect(container.textContent).toContain("Request failed: 500");
  expect(container.textContent).toContain("req_abc123");
  // A stack trace is for the console, not the user.
  expect(container.textContent ?? "").not.toContain("at ");

  const button = container.querySelector("button");
  expect(button?.textContent).toBe("Try again");

  await act(async () => button?.click());
  expect(retry).toHaveBeenCalledTimes(1);

  await act(async () => root.unmount());
  container.remove();
});

test("error boundary translates title and action in Spanish", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { container, root } = await render(
    <RouteError error={new Error("boom")} retry={vi.fn()} />,
    "es",
  );

  expect(container.textContent).toContain("Algo salió mal");
  expect(container.querySelector("button")?.textContent).toBe("Reintentar");

  await act(async () => root.unmount());
  container.remove();
});

test("error boundary translates title and action in Ukrainian", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const { container, root } = await render(
    <RouteError error={new Error("boom")} retry={vi.fn()} />,
    "uk",
  );

  expect(container.textContent).toContain("Щось пішло не так");
  expect(container.querySelector("button")?.textContent).toBe("Спробувати ще раз");

  await act(async () => root.unmount());
  container.remove();
});

test("error boundary falls back to the digest for a non-API error", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});

  const { container, root } = await render(
    <RouteError error={Object.assign(new Error("boom"), { digest: "d1g" })} retry={vi.fn()} />,
  );

  expect(container.textContent).toContain("d1g");
  expect(container.textContent).not.toContain("undefined");

  await act(async () => root.unmount());
  container.remove();
});
