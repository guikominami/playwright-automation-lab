import { expect } from "@playwright/test";
import {
  loginNegativeScenariosData,
  loginPositiveScenariosData,
} from "./data/login.data";
import { test } from "./fixtures/base.fixtures";
import { login, verifyLogin } from "./support/login";

test(
  "login successful",
  { tag: loginPositiveScenariosData.tags },
  async ({ page }) => {
    await login(page, loginPositiveScenariosData.loginData);

    await verifyLogin(page);

    await expect(
      page.getByText(loginPositiveScenariosData.loginData.message),
    ).toBeVisible();
  },
);

for (const scenario of loginNegativeScenariosData) {
  test(
    `login unsuccessful ${scenario.scenarioInfo}`,
    { tag: scenario.tags },
    async ({ page }) => {
      await login(page, scenario.loginData);

      await expect(page.getByText(scenario.loginData.message)).toBeVisible();
    },
  );
}
