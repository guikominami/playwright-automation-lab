import { test as base } from "@playwright/test";
import { monitorNetwork, type NetworkIssue } from "../support/network";

type CustomFixtures = {
  networkIssues: NetworkIssue[];
};

export const test = base.extend<CustomFixtures>({
  networkIssues: [
    async ({ page }, use, testInfo) => {
      const issues = monitorNetwork(page);

      await use(issues);

      if (issues.length > 0) {
        const result = JSON.stringify(issues, null, 2);

        await testInfo.attach("network-issues", {
          body: result,
          contentType: "application/json",
        });
      }
    },
    { auto: true },
  ],
});
