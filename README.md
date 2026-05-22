# Playwright Boilerplate E2E Framework

[![Playwright Tests](https://github.com/Karthick-1501/playwright-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Karthick-1501/playwright-framework/actions/workflows/playwright.yml)

A plug-and-play, 4-layer Playwright JavaScript test automation framework designed for scalability and ease of maintenance.

## Architecture

This framework employs a strict separation of concerns through a 4-layer architecture:

```
e2e-tests/
├── base/             # Layer 1 — Core utilities, base page classes, and annotations
├── elements/         # Layer 2 — Element locators separated by page (Single Source of Truth)
├── pages/            # Layer 3 — Page Objects wrapping action methods
└── tests/            # Layer 4 — Test specifications
```

| Layer    | Responsibility                                         |
|----------|--------------------------------------------------------|
| Base     | Shared helpers, network wait utilities, annotations    |
| Elements | All DOM locators grouped by screen                     |
| Pages    | High-level action methods encapsulating interactions   |
| Tests    | Test cases using page objects to validate behavior     |

## Getting Started

### Prerequisites
- Node.js (v18+)

### Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Install Playwright Browsers**:
   ```bash
   npx playwright install
   ```

## Running Tests

From the framework directory, you can run the following commands:

```bash
# Run all tests (headless)
npm test

# Run tests in UI mode (Interactive Playwright UI)
npx playwright test --ui

# Run tests with a visible browser (Headed mode)
npx playwright test --headed

# Run tests and open the HTML report automatically
npx playwright show-report
```

## Configuration

The primary configurations are located in:
- `playwright.config.js`: Global Playwright settings, base URLs, retry logic, browser configurations, and **local dev server auto start/stop** configurations (via the `webServer` block).
- `config.json`: Framework-specific configuration, environment variables, mock user data, and test strings.

## Local Dev Server Auto-Start (Frontend & Backend)

Playwright is configured to automatically manage the lifecycle of your local development servers. When you run `npm test`, it can automatically spin up **both** your Frontend and Backend servers, wait for them to be ready, run the tests, and then tear them down.

To enable this, uncomment and adjust the `webServer` array at the bottom of `playwright.config.js`:

```javascript
  webServer: [
    {
      command: 'npm run start --prefix ../frontend',
      url: 'http://127.0.0.1:3000',
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    },
    {
      command: 'npm run start --prefix ../backend',
      url: 'http://127.0.0.1:8080',
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    }
  ],
```

## CI/CD Integration

This boilerplate includes a built-in GitHub Actions workflow (`.github/workflows/playwright.yml`) which automatically runs the E2E tests in a headless Chromium environment on:
- Pushes to `main` or `master` branches
- Pull Requests targeting `main` or `master` branches

If any tests fail in CI, the full Playwright HTML report is automatically uploaded as a workflow artifact, allowing you to easily debug traces, videos, and screenshots.
