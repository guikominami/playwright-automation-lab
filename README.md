# Playwright Automation Lab

## Overview

This project is a hands-on laboratory focused on modern test automation and Quality Engineering practices.

Its purpose is to explore, implement and evaluate strategies for building reliable, maintainable and cost-efficient automated testing processes.

The project uses [The Internet](https://the-internet.herokuapp.com/) as a target application.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- GitHub Actions
- Git
- dotenv

## Implemented Features

- End-to-end test automation
- Data-driven testing
- Reusable test helpers
- Smoke and regression test categorization
- Environment variable management
- Continuous integration with GitHub Actions
- HTML test reports
- Test retries and trace collection
- HTTP navigation validation
- Fail-fast error handling

## Getting Started

Install project dependencies:

`npm ci`

Install Chromium:

`npx playwright install chromium`

Create a `.env` file based on `.env.example` and configure:

`BASE_URL=https://the-internet.herokuapp.com`

## Running Tests

| Command                   | Description              |
| ------------------------- | ------------------------ |
| `npm test`                | Run all tests            |
| `npm run test:smoke`      | Run smoke tests          |
| `npm run test:regression` | Run regression tests     |
| `npm run test:ui`         | Open Playwright UI       |
| `npm run test:headed`     | Run tests in headed mode |
| `npm run test:report`     | Open the HTML report     |

## Continuous Integration

Automated tests are executed through GitHub Actions, with test reports available as workflow artifacts.

## Roadmap

- [x] Playwright automation framework
- [x] Data-driven testing
- [x] Smoke and regression tags
- [x] GitHub Actions integration
- [x] HTTP navigation validation
- [ ] Optimized CI/CD execution strategy
- [ ] Structured test reporting
- [ ] Test observability
- [ ] Infrastructure resource monitoring
- [ ] CI/CD cost optimization
- [ ] AI-assisted failure analysis
- [ ] Intelligent regression test selection
- [ ] AI Evaluation (Evals)

## Project Philosophy

Test automation is not only about executing tests. It is about building reliable feedback mechanisms that support engineering decisions, reduce risk and optimize resource consumption.

This project is continuously evolving through practical experiments, technical investigations and incremental improvements.

![Playwright Tests](https://github.com/guikominami/playwright-automation-lab/actions/workflows/playwright.yml/badge.svg)

## Network Monitoring & Structured Reporting

The framework includes an automated network monitoring mechanism integrated into Playwright's custom fixtures.

### Features

- HTTP status validation during page navigation.
- Automatic monitoring of HTTP responses.
- Classification of HTTP 4xx responses as warnings and 5xx responses as errors.
- Structured network issue collection using TypeScript.
- Test-level data isolation through custom fixtures.
- JSON attachments integrated into Playwright HTML reports.
- Diagnostic evidence collection for both passed and failed tests.
- Fault injection using Playwright's request interception.
- Data-driven tests to validate the monitoring mechanism itself.

### Purpose

This implementation improves failure investigation by providing structured network evidence, reducing the effort required to analyze test failures in CI/CD environments.

It also establishes a foundation for future AI-assisted failure analysis.

### Current limitations

The monitoring mechanism captures HTTP error responses but does not yet cover transport-level failures, such as DNS errors or connection failures. Network evidence supports failure investigation but does not automatically determine the root cause.
