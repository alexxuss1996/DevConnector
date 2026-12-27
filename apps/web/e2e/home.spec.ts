import { expect, test } from "@playwright/test";

test("renders the landing page", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("DevConnector");

  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", {
      name: "Connect with fellow developers worldwide",
      level: 1,
    }),
  ).toBeVisible();
  await expect(main.getByRole("link", { name: "Sign up" }).first()).toHaveAttribute(
    "href",
    "/register",
  );
  await expect(main.getByRole("link", { name: "Connect with devs" }).first()).toHaveAttribute(
    "href",
    "#",
  );
});
