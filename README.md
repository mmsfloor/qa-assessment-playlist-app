# Playlist App QA Assessment

This project is an automated test suite for the Playlist Application, built with **Playwright** and **TypeScript**. It follows the **Page Object Model (POM)** architecture to ensure maintainable and scalable end-to-end testing.

---

## Project Structure

The codebase is organized into the following directories:

- **tests/**: Contains the test specifications (`.spec.ts` files).
- **pages/**: Implements the Page Object Model (POM) to encapsulate page-specific logic and locators.
- **utils/**: Helper functions and utility modules used across tests and pages.
- **.github/**: CI/CD configuration for GitHub Actions.

---

## Environment Setup

### 1. Install Dependencies

Ensure you have [Node.js](https://nodejs.org/) installed, then run:

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory. This ensures secure environment-specific configuration.

Add the following variable:

```env
BASE_URL=https://vite-react-alpha-lemon.vercel.app/
```

_Note: `BASE_URL` is used in the `playwright.config.ts` to define the target application URL for all tests._

---

## Test Execution

### Headless Mode

Run all tests in the background (standard headless mode):

```bash
npm test
```

### Headed Mode

Run tests with a visible browser window:

```bash
npm test -- --headed
```

### UI Mode

Launch Playwright's interactive UI mode for test exploration and debugging:

```bash
npx playwright test --ui
```

---

## CI/CD Integration

The project uses **GitHub Actions** for automated testing on every push and pull request. Test reports and artifacts, including videos and traces, are accessible via the **Actions** tab on GitHub for every workflow run.

---

## Code Quality

We use **ESLint 10** for linting and **Prettier** for code formatting to maintain high code standards.

### Run Linting

Check for code style and potential errors:

```bash
npm run lint
```

### Run Formatting

Automatically format the codebase:

```bash
npm run format
```

---

## Reports & Artifacts

### HTML Report

After test execution, you can view a detailed HTML report:

```bash
npx playwright show-report
```

### Failure Artifacts

The project is configured to retain valuable debugging information on failure:

- **Videos**: Retained on failure.
- **Traces**: Retained on failure.
- **Screenshots**: Captured on failure.

_These can be found in the `test-results/` directory after a failed run._

---

## Technical Stack

- **Framework**: [Playwright](https://playwright.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Linter**: [ESLint 10](https://eslint.org/)
- **Formatter**: [Prettier](https://prettier.io/)
- **Design Pattern**: Page Object Model (POM)
