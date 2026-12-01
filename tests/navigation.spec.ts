import { expect } from "@playwright/test";
import { navigationScenarios } from "./data/navigation.data";
import { test } from "./fixtures/base.fixtures";
import { navigateTo } from "./support/flow";

for (const scenario of navigationScenarios) {
  test(scenario.testDescription, async ({ page }) => {
    await page.route("**/login", async (route) => {
      await route.fulfill({
        status: scenario.status,
        contentType: "text/plain",
        body: scenario.body,
      });
    });

    if (scenario.expectedMessage !== undefined) {
      await expect(navigateTo(page, "login")).rejects.toThrow(
        scenario.expectedMessage,
      );
    } else {
      await navigateTo(page, "login");
    }
  });
}
