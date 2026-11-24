import { expect, test } from "@playwright/test";

test(
  "two factor login successful",
  { tag: "@regression" },
  async ({ page }) => {
    await page.goto("two_factor");
    await expect(page).toHaveTitle("The Internet");
    await page.getByRole("textbox", { name: "Username" }).fill("tomsmith");
    await page
      .getByRole("textbox", { name: "Password" })
      .fill("SuperSecretPassword!");
    await page.getByRole("button", { name: "Next" }).click();

    await expect(page).toHaveURL(/\/two_factor\/code$/);

    const code = await page.locator("#otp-code").textContent();
    expect(code).not.toBeNull();
    await page.getByRole("textbox", { name: "code" }).fill(code!.trim());

    await page.getByRole("textbox", { name: "code" }).fill(code || "");
    await page.getByRole("button", { name: "Verify" }).click();
    await expect(page).toHaveURL(/\/two_factor\/secure$/);
  },
);
