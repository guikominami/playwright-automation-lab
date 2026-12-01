import { expect, type Page } from "@playwright/test";

export async function navigateTo(page: Page, url: string) {
  const response = await page.goto(url);

  if (response === null) {
    throw new Error(`No HTTP response received for ${url}`);
  }

  expect(
    response.status(),
    `[NAVIGATION_ERROR] HTTP ${response.status()} - ${response.statusText()} - ${response.url()} - Expected status: 200`,
  ).toBe(200);
}
