import { expect, test } from "@playwright/test";

test.describe("Tests for form", { tag: "@regression" }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("form");
  });

  test("fill form correct", async ({ page }) => {
    await page.getByLabel("Name").fill("Guilherme");
    await page.getByLabel("Email").fill("gui@gmail.com");
    await page.getByLabel("Terms").check();
    await page.getByRole("button", { name: "Submit" }).click();

    await expect(page.getByText("Registration successful")).toBeVisible();
  });

  test("fill form incorrect", async ({ page }) => {
    await page.getByLabel("Name").fill("Guilherme");
    await page.getByLabel("Email").fill("gui@gmail.com");
    await page.getByRole("button", { name: "Submit" }).click();

    await expect(page.getByText("You must accept the terms.")).toBeVisible();
  });
});
