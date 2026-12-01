import { expect } from "@playwright/test";
import { networkScenarios } from "./data/network.data";
import { test } from "./fixtures/base.fixtures";

for (const scenario of networkScenarios) {
  test(scenario.description, async ({ page, networkIssues }) => {
    await page.route("**/login", async (route) => {
      await route.fulfill({
        status: scenario.simulatedStatus,
        contentType: "text/plain",
        body: scenario.body,
      });
    });

    await page.goto("/login");

    expect(networkIssues).toHaveLength(scenario.expectedQuantity);

    if (scenario.expectedQuantity === 0) return;

    expect(networkIssues[0]).toMatchObject({
      severity: scenario.expectedSeverity,
      status: scenario.simulatedStatus,
      method: "GET",
      resourceType: "document",
      url: expect.stringMatching(/\/login$/),
    });
  });
}
