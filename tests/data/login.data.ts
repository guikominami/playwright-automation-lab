export type LoginData = {
  userName: string;
  password: string;
  message: string;
};

export type TestTag = "@smoke" | "@regression";

export type PositiveScenarioData = {
  scenarioInfo: "validUser";
  loginData: LoginData;
  tags: TestTag[];
};

export type NegativeScenariosData = {
  scenarioInfo: "invalidPassword" | "invalidUser" | "emptyCredentials";
  loginData: LoginData;
  tags: TestTag[];
};

export const loginPositiveScenariosData: PositiveScenarioData = {
  scenarioInfo: "validUser",
  loginData: {
    userName: "tomsmith",
    password: "SuperSecretPassword!",
    message: "You logged into a secure area!",
  },
  tags: ["@smoke", "@regression"],
};

export const loginNegativeScenariosData: NegativeScenariosData[] = [
  {
    scenarioInfo: "invalidPassword",
    loginData: {
      userName: "tomsmith",
      password: "wrongPassword",
      message: "Your password is invalid!",
    },
    tags: ["@smoke", "@regression"],
  },
  {
    scenarioInfo: "invalidUser",
    loginData: {
      userName: "wrongUser",
      password: "SuperSecretPassword!",
      message: "Your username is invalid!",
    },
    tags: ["@smoke", "@regression"],
  },
  {
    scenarioInfo: "emptyCredentials",
    loginData: {
      userName: "",
      password: "",
      message: "Your username is invalid!",
    },
    tags: ["@regression"],
  },
];
