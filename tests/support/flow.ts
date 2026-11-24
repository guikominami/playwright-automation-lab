import { expect, type Page } from "@playwright/test";

type LoginData = {
  userName: string;
  password: string;
};

export async function login(page: Page, loginData: LoginData): Promise<void> {
  await page.goto("login");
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
