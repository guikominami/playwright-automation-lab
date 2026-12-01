import { Page, expect } from "@playwright/test";
import { LoginData } from "../data/login.data";
import { navigateTo } from "./flow";

export async function login(page: Page, loginData: LoginData): Promise<void> {
  await navigateTo(page, "login");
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
