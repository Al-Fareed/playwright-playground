# Playwright SDET Test Boilerplate

Welcome to the Playwright SDET Test Boilerplate! This repository contains a boilerplate code setup specifically designed for candidates applying for a Software Development Engineer in Test (SDET) position. It provides a solid foundation to get you started with writing and running automated tests using Playwright.

## Setup

Install the project dependencies and the Chromium browser used by Playwright:

```sh
npm ci
npx playwright install chromium
```

Set `BASE_URL` in a local `.env` file to the application under test. Start with
`.env.example` as a template; the default target is `https://app.playonereal.com`.

## Scripts

### `npm test` (or `yarn test`)

Runs all the test cases using Playwright.

### `npm run lint` (or `yarn lint`)

Checks the code for any linting errors using ESLint.

### `npm run lint:fix` (or `yarn lint:fix`)

Automatically fixes the linting errors in the code.

### `npm run ci` (or `yarn ci`)

Runs the linting and test scripts in a continuous integration environment.
