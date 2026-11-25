import { expect, type Page } from "@playwright/test";

type LoginData = {
  userName: string;
  password: string;
};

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

export async function login(page: Page, loginData: LoginData): Promise<void> {
  await navigateTo(page, "login2");
  await expect(page).toHaveTitle("The Internet");

  await page.getByLabel("Username").fill(loginData.userName);
  await page.getByLabel("Password").fill(loginData.password);
  await page.getByRole("button", { name: /Login/i }).click();
}

export async function verifyLogin(page: Page): Promise<void> {
  try {
    await expect(page).toHaveURL(/\/secure$/);
    console.log("login successful");
  } catch (error) {
    console.log("login failed");
    throw error;
  }
}
