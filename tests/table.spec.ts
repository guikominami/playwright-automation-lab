import { expect } from "@playwright/test";
import { test } from "./fixtures/base.fixtures";
import { navigateTo } from "./support/flow";

test("validate table", { tag: "@regression" }, async ({ page }) => {
  await navigateTo(page, "/challenging_dom");
  const tabela = page.getByRole("table");

  await expect(tabela).toBeVisible();

  await expect(page.getByRole("columnheader")).toHaveCount(7);

  await expect(page.getByRole("row")).toHaveCount(11);
});
