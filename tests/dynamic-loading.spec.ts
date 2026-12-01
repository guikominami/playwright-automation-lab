import { expect } from "@playwright/test";
import { test } from "./fixtures/base.fixtures";
import { navigateTo } from "./support/flow";

test.describe("Dynamic loading testes", { tag: "@regression" }, () => {
  test("wait for dynamic loading elements", async ({ page }) => {
    await navigateTo(page, "/dynamic_loading/2");

    const helloMessage = page.getByText("Hello World!");
    await expect(helloMessage).toHaveCount(0);

    const buttonStart = page.getByRole("button", { name: "Start" });
    await expect(buttonStart).toBeVisible();
    await buttonStart.click();

    await expect(helloMessage).toBeVisible({ timeout: 20000 });
  });

  test("await loading elements with hidden object", async ({ page }) => {
    await navigateTo(page, "/dynamic_loading/1");

    const helloMessage = page.getByText("Hello World");

    await expect(helloMessage).toBeHidden();
    await expect(helloMessage).toHaveCount(1);

    const buttonStart = page.getByRole("button", { name: "Start" });
    await expect(buttonStart).toBeVisible();

    await buttonStart.click();

    const loadingBar = page.getByText("Loading... ");
    await expect(loadingBar).toBeVisible();

    await expect(loadingBar).toBeHidden({ timeout: 20000 });

    await expect(helloMessage).toBeVisible({ timeout: 20000 });
  });
});
