import { NetworkIssue } from "../support/network";

export type NetworkScenario = {
  description: string;
  simulatedStatus: number;
  body: string;
  expectedQuantity: number;
  expectedSeverity?: NetworkIssue["severity"];
};

export const networkScenarios: NetworkScenario[] = [
  {
    description: "should ignore HTTP 200",
    simulatedStatus: 200,
    body: "OK",
    expectedQuantity: 0,
  },
  {
    description: "should ignore HTTP 303",
    simulatedStatus: 303,
    body: "See Other",
    expectedQuantity: 0,
  },
  {
    description: "should capture HTTP 404 as warning",
    simulatedStatus: 404,
    body: "Not Found",
    expectedQuantity: 1,
    expectedSeverity: "warning",
  },
  {
    description: "should capture HTTP 500 as error",
    simulatedStatus: 500,
    body: "Internal Server Error",
    expectedQuantity: 1,
    expectedSeverity: "error",
  },
  {
    description: "should capture HTTP 503 as error",
    simulatedStatus: 503,
    body: "Service Unavailable",
    expectedQuantity: 1,
    expectedSeverity: "error",
  },
];
