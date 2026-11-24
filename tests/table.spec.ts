import { expect, test } from "@playwright/test";

test("validate table", { tag: "@regression" }, async ({ page }) => {
  await page.goto("/challenging_dom");
  const tabela = page.getByRole("table");

  await expect(tabela).toBeVisible();

  await expect(page.getByRole("columnheader")).toHaveCount(7);

  await expect(page.getByText("row")).toHaveCount(11);
});
