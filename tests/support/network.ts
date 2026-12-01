import { Page } from "@playwright/test";

export type NetworkIssue = {
  severity: "warning" | "error";
  status: number;
  method: string;
  resourceType: string;
  url: string;
};

export function monitorNetwork(page: Page): NetworkIssue[] {
  const issues: NetworkIssue[] = [];

  page.on("response", (response) => {
    const status = response.status();

    if (status < 400) return;

    const issue: NetworkIssue = {
      severity: status >= 500 ? "error" : "warning",
      status,
      method: response.request().method(),
      resourceType: response.request().resourceType(),
      url: response.url(),
    };

    issues.push(issue);

    const details = `${issue.method} - ${issue.status} - ${issue.resourceType} - ${issue.url}`;

    if (issue.severity === "error") {
      console.error(`[NETWORK_ERROR] - ${details}`);
    } else {
      console.warn(`[NETWORK_WARNING] - ${details}`);
    }
  });

  return issues;
}
