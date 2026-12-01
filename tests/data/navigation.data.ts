type NavigationScenario = {
  testDescription: string;
  status: number;
  body: string;
  expectedMessage?: string;
};

export const navigationScenarios: NavigationScenario[] = [
  {
    testDescription: "should accept HTTP 200",
    status: 200,
    body: "OK",
  },
  {
    testDescription: "should reject HTTP 404",
    status: 404,
    body: "Not found",
    expectedMessage: "[NAVIGATION_ERROR] HTTP 404",
  },
  {
    testDescription: "should reject HTTP 500",
    status: 500,
    body: "Internal Server Error",
    expectedMessage: "[NAVIGATION_ERROR] HTTP 500",
  },
  {
    testDescription: "should reject HTTP 503",
    status: 503,
    body: "Service Unavailable",
    expectedMessage: "[NAVIGATION_ERROR] HTTP 503",
  },
];
