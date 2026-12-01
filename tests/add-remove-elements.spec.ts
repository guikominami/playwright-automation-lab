import { expect } from "@playwright/test";
import { test } from "./fixtures/base.fixtures";

import { navigateTo } from "./support/flow";

test.beforeEach(async ({ page }) => {
  await navigateTo(page, "add_remove_elements/");
});

test(
  "add element and check that delete button appears",
  { tag: "@smoke" },
  async ({ page }) => {
    await page.getByRole("button", { name: "Add Element" }).click();

    await expect(page.getByRole("button", { name: "Delete" })).toBeVisible();
  },
);

test("add 3 elements", { tag: "@regression" }, async ({ page }) => {
  for (let index = 0; index < 3; index++) {
    await page.getByRole("button", { name: "Add Element" }).click();
  }

  const deleteButtons = page.getByRole("button", { name: "Delete" });
  await expect(deleteButtons).toHaveCount(3);

  for (let index = 0; index < 3; index++) {
    await expect(deleteButtons.nth(index)).toBeVisible();
  }
});

test(
  "add 2 elements and delete 1",
  { tag: "@regression" },
  async ({ page }) => {
    for (let index = 0; index < 2; index++) {
      await page.getByRole("button", { name: "Add Element" }).click();
    }

    await page.getByRole("button", { name: "Delete" }).first().click();

    await expect(page.getByRole("button", { name: "Delete" })).toHaveCount(1);
  },
);

test(
  "Add and remove all elements",
  { tag: "@regression" },
  async ({ page }) => {
    await page.getByRole("button", { name: "Add Element" }).click();

    const buttonDelete = page.getByRole("button", { name: "Delete" });

    await expect(buttonDelete).toBeVisible();
    await expect(buttonDelete).toBeEnabled();

    await buttonDelete.click();

    await expect(buttonDelete).toHaveCount(0);
  },
);
